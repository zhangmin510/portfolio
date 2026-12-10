"""Build monthly price observations from World Bank and Vanguard public data.

Python 3.9+, standard library only. Example:
python3 build_assets.py --start 1994-01 --end 2026-11 --output assets.json
"""

import argparse
import calendar
import io
import json
import math
import re
import statistics
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from pathlib import Path


WORLD_BANK = "https://www.worldbank.org/en/research/commodity-markets"
FUND_SITE = "https://workplace.vanguard.com/investments/product-details/fund/"
NAV_API = FUND_SITE + "api/price-distribution/fundPrice/"
DEFAULT_WORKBOOK = "https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx"


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; historical monthly price research)"})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(request, timeout=35) as response:
                return response.read()
        except (urllib.error.URLError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def monthly_gold(workbook):
    with zipfile.ZipFile(io.BytesIO(fetch(workbook))) as book:
        sheets = ET.fromstring(book.read("xl/workbook.xml"))
        relationships = ET.fromstring(book.read("xl/_rels/workbook.xml.rels"))
        sheet = sheets.find(".//{*}sheet[@name='Monthly Prices']")
        rel_id = sheet.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
        target = relationships.find(f"{{*}}Relationship[@Id='{rel_id}']").attrib["Target"]
        sheet_path = target.lstrip("/") if target.startswith("/") else "xl/" + target
        strings = ["".join(node.itertext()) for node in ET.fromstring(book.read("xl/sharedStrings.xml"))]
        rows = ET.fromstring(book.read(sheet_path)).find("{*}sheetData")
    prices = {}
    gold_column = None
    version = None
    for row in rows:
        cells = {}
        for cell in row.findall("{*}c"):
            value = cell.findtext("{*}v")
            if value is not None:
                column = cell.attrib["r"].rstrip("0123456789")
                cells[column] = strings[int(value)] if cell.get("t") == "s" else value
        label = cells.get("A", "")
        if label.startswith("Updated on"):
            version = label
        if "Gold" in cells.values():
            gold_column = next(key for key, value in cells.items() if value == "Gold")
        if re.fullmatch(r"\d{4}M\d{2}", label) and gold_column:
            month = label.replace("M", "-")
            if month in prices:
                raise ValueError(f"Repeated gold month {month}")
            prices[month] = float(cells[gold_column])
    if len(prices) < 600:
        raise ValueError("Incomplete World Bank gold series")
    return prices, version


def fund_prices(chunk):
    fund, start, end = chunk
    url = f"{NAV_API}{fund}?startDate={start}&endDate={end}"
    payload = json.loads(fetch(url))
    if payload.get("statusCode") != 200:
        raise ValueError(f"Vanguard did not return NAV observations for {url}")
    records = payload["body"]["fundPrice"]["content"]
    by_date = {}
    for record in records:
        if (record["portId"], record["currencyCode"], record["priceTypeCode"], record["timePeriodCode"]) != (fund, "USD", "NAV", "D"):
            raise ValueError(f"Unexpected Vanguard record in {url}")
        day = date.fromisoformat(record["effectiveDate"])
        price = float(record["price"])
        if not start <= day <= end or day in by_date or not math.isfinite(price) or price <= 0:
            raise ValueError(f"Invalid or duplicate NAV for {fund} at {day}")
        by_date[day] = price
    return fund, by_date


def month_range(start, end):
    day = start
    while day <= end:
        yield day.strftime("%Y-%m")
        day = (day.replace(day=28) + timedelta(days=4)).replace(day=1)


def build(start_month, end_month, workbook):
    gold, version = monthly_gold(workbook)
    last_complete = (date.today().replace(day=1) - timedelta(days=1)).strftime("%Y-%m")
    end_month = end_month or min(max(gold), last_complete)
    if start_month < "1986-06" or end_month > last_complete or start_month > end_month:
        raise ValueError("Choose complete months starting June 1986 or later")
    start = date.fromisoformat(start_month + "-01")
    end = date.fromisoformat(end_month + "-01")
    end = end.replace(day=calendar.monthrange(end.year, end.month)[1])
    months = list(month_range(start, end))
    funds = {"stock": "0040", "bond": "0083"}
    chunks = [(fund, max(start, date(year, 1, 1)), min(end, date(year + 1, 12, 31)))
              for fund in funds.values() for year in range(start.year, end.year + 1, 2)]
    daily = {fund: {} for fund in funds.values()}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for fund, observed in pool.map(fund_prices, chunks):
            if daily[fund].keys() & observed.keys():
                raise ValueError(f"Overlapping requests for {fund}")
            daily[fund].update(observed)
    monthly = {}
    for key, fund in funds.items():
        groups = defaultdict(list)
        for day, value in daily[fund].items():
            groups[day.strftime("%Y-%m")].append((day, value))
        monthly[key] = {}
        for month in months:
            observations = sorted(groups[month])
            if not 15 <= len(observations) <= 23:
                raise ValueError(f"Unexpected observation count for {fund} in {month}: {len(observations)}")
            first, last = observations[0][0], observations[-1][0]
            if first.day > 5 or calendar.monthrange(last.year, last.month)[1] - last.day > 4:
                raise ValueError(f"Incomplete NAV month for {fund} in {month}")
            monthly[key][month] = round(statistics.mean(v for _, v in observations), 6)
    if daily["0040"].keys() != daily["0083"].keys():
        raise ValueError("The fund calendars differ; check the source before rebuilding")
    rows = []
    for month in months:
        if month not in gold or not math.isfinite(gold[month]) or gold[month] <= 0:
            raise ValueError(f"Missing or invalid World Bank gold observation for {month}")
        rows.append({"month": month, "gold": round(gold[month], 6), "stock": monthly["stock"][month], "bond": monthly["bond"][month]})
    return {
        "rows": rows,
        "sources": {
            "gold": {"name": "World Bank Commodity Price Data (The Pink Sheet)", "url": WORLD_BANK,
                     "workbook": workbook, "vintage": version, "unit": "USD/troy oz",
                     "method": "美元/金衡盎司。2025年6月起采用黄金现货日价的月均值，此前采用伦敦下午定盘价的月均值。"},
            "stock": {"name": "Vanguard 500 Index Fund Investor Shares", "ticker": "VFINX", "url": FUND_SITE + "0040",
                      "api": NAV_API + "0040", "unit": "USD/share",
                      "method": "跟踪标普500的美国大盘股票基金。按基金公司公布的美元日净值取当月算术平均，分红和资本利得分配均未加回。"},
            "bond": {"name": "Vanguard Long-Term Treasury Fund Investor Shares", "ticker": "VUSTX", "url": FUND_SITE + "0083",
                     "api": NAV_API + "0083", "unit": "USD/share",
                     "method": "主要投资美国长期国债，投资组合平均到期15–30年。按基金公司公布的美元日净值取当月算术平均，派息和资本利得分配均未加回。"}
        },
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--start", default="1994-01")
    parser.add_argument("--end", help="Latest complete month, e.g. 2026-11; defaults to latest published complete gold month")
    parser.add_argument("--workbook", default=DEFAULT_WORKBOOK, help="Current monthly Pink Sheet workbook URL from worldbank.org/en/research/commodity-markets")
    parser.add_argument("--output", type=Path, default=Path("assets.json"))
    args = parser.parse_args()
    dataset = build(args.start, args.end, args.workbook)
    data = json.dumps(dataset, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n"
    args.output.write_text(data, encoding="utf-8")
    print(f"{args.output}: {len(dataset['rows'])} months, {dataset['rows'][0]['month']} through {dataset['rows'][-1]['month']}")
