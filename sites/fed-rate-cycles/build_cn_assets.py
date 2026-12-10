"""Rebuild mainland China monthly observations from published daily index values.

Python 3.9+, standard library only.
python3 build_cn_assets.py --end 2026-11 --output mainland.json
"""

import argparse
import json
import math
import statistics
import time
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path
from urllib.error import URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


SSE = "https://yunhq.sse.com.cn:32042/v1/sh1/dayk/"
CSI = "https://www.csindex.com.cn/csindex-home/perf/index-perf"
FACTSHEET = "https://oss-ch.csindex.com.cn/static/html/csindex/public/uploads/indices/detail/files/zh_CN/"
TENCENT_1994 = "https://web.ifzq.gtimg.cn/appstock/app/fqkline/get?param=sh000002,day,1994-01-01,1994-12-31,640,qfq"
FIRST_BOND_MONTH = "2003-01"
ARCHIVE_GAPS = {"19940928", "19941020"}


def fetch(url, referrer):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0", "Referer": referrer})
    for attempt in range(3):
        try:
            with urlopen(request, timeout=35) as response:
                return json.load(response)
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def daily_map(rows):
    result = {}
    for raw_day, raw_value in rows:
        day = str(raw_day)
        date.fromisoformat(f"{day[:4]}-{day[4:6]}-{day[6:]}")
        value = float(raw_value)
        if day in result or not (math.isfinite(value) and value > 0):
            raise ValueError(f"Invalid or repeated daily observation for {day}")
        result[day] = value
    return result


def shanghai_daily(code):
    query = urlencode({"select": "date,close", "begin": -20000, "end": -1})
    response = fetch(SSE + code + "?" + query, "https://www.sse.com.cn/")
    if response["code"] != code or len(response["kline"]) != response["total"]:
        raise ValueError("Incomplete Shanghai Stock Exchange response")
    return daily_map(response["kline"])


def stock_history(calendar_days):
    prices = shanghai_daily("000002")
    missing = calendar_days.difference(prices)
    if missing.difference(ARCHIVE_GAPS):
        raise ValueError(f"Unexpected missing Shanghai A-share dates: {sorted(missing)}")
    if missing:
        quotes = fetch(TENCENT_1994, "https://gu.qq.com/")
        if quotes["code"] != 0:
            raise ValueError("Tencent Finance did not return the 1994 Shanghai A-share history")
        backup = daily_map((r[0].replace("-", ""), r[2]) for r in quotes["data"]["sh000002"]["day"])
        official = {d: v for d, v in prices.items() if d.startswith("1994")}
        if len(official) < 245 or any(backup.get(d) != v for d, v in official.items()):
            raise ValueError("Tencent 1994 archive differs from overlapping Shanghai closing observations")
        prices.update({day: backup[day] for day in missing})
    return prices


def treasury_history(end_date, trading_days):
    # Use actual trading dates for both endpoints. CSI fills non-trading endpoints with adjacent observations.
    eligible = {day for day in trading_days if "20030101" <= day <= end_date}
    query = urlencode({"indexCode": "H01006", "startDate": "20030102", "endDate": max(eligible)})
    data = fetch(CSI + "?" + query, "https://www.csindex.com.cn/")
    rows = data["data"]
    if data["code"] != "200" or any(r["indexCode"] != "H01006" or r["indexNameCnAll"] != "中证国债指数（净价）" for r in rows):
        raise ValueError("Unexpected CSI index or unsuccessful response")
    history = daily_map((r["tradeDate"], r["close"]) for r in rows)
    if history.keys() != eligible:
        raise ValueError("CSI government bond dates differ from the Shanghai trading calendar")
    return history


def means(prices, days):
    groups = defaultdict(list)
    for day, value in prices.items():
        if day in days:
            groups[f"{day[:4]}-{day[4:6]}"].append(value)
    return {m: round(statistics.mean(v), 6) for m, v in groups.items()}


def build(end_month):
    end = date.fromisoformat(end_month + "-01")
    end_last = (end.replace(day=28) + timedelta(days=4)).replace(day=1) - timedelta(days=1)
    if end_last >= date.today() or end_month < FIRST_BOND_MONTH:
        raise ValueError("Choose a completed calendar month from January 2003 onwards")
    end_date = end_last.strftime("%Y%m%d")
    calendar = shanghai_daily("000001")
    if max(calendar) < end_date and max(calendar) < (end_last - timedelta(days=4)).strftime("%Y%m%d"):
        raise ValueError("Exchange calendar does not reach the requested end month")
    days = {day for day in calendar if "19940101" <= day <= end_date}
    stock = means(stock_history(days), days)
    bond = means(treasury_history(end_date, days), days)
    months = sorted(stock)
    expected = (end.year - 1994) * 12 + end.month
    if len(months) != expected or months[0] != "1994-01" or months[-1] != end_month:
        raise ValueError("Incomplete monthly A-share history")
    if set(bond) != {m for m in months if m >= FIRST_BOND_MONTH}:
        raise ValueError("Incomplete monthly mainland government bond history")
    return {
        "rows": [{"month": m, "cnStocks": stock[m], "cnBonds": bond.get(m)} for m in months],
        "sources": {
            "cnStocks": {
                "instrument": "上证A股指数", "name": "上证A股指数", "code": "000002", "currency": "CNY",
                "basis": "价格指数，不含现金股息再投资", "unit": "指数点",
                "url": FACTSHEET + "000002factsheet.pdf", "dataUrl": SSE + "000002?select=date,close&begin=-20000&end=-1",
                "method": "取上交所每日收盘指数的月均值。上海证券交易所上市的合资格人民币A股构成样本，未覆盖深圳及北京证券交易所。",
                "limitations": "1994年9月28日、10月20日上交所日线档案缺值，补用腾讯财经同指数收盘；1994年其余250个重叠交易日的两源收盘值完全相同。",
                "archiveUrl": TENCENT_1994, "firstMonth": months[0], "lastMonth": end_month,
            },
            "cnBonds": {
                "instrument": "中证国债（净价）", "name": "中证国债指数（净价）", "code": "H01006", "currency": "CNY",
                "basis": "净价指数，不含应计利息与票息再投资", "unit": "指数点",
                "url": FACTSHEET + "H11006factsheet.pdf", "dataUrl": CSI + "?indexCode=H01006&startDate=20030102&endDate=" + max(days),
                "method": "取中证指数公司每日收盘净价指数的月均值。样本为银行间与沪深交易所市场剩余期限一年以上的人民币国债。",
                "limitations": "样本自2003年1月起。指数于2008年1月28日发布，此前为编制机构回溯序列。",
                "firstMonth": FIRST_BOND_MONTH, "lastMonth": end_month,
            },
        },
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--end", default="2026-11", help="Final complete calendar month, YYYY-MM")
    parser.add_argument("--output", type=Path, default=Path("mainland.json"))
    args = parser.parse_args()
    result = build(args.end)
    args.output.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n", encoding="utf-8")
    print(f"{len(result['rows'])} months, {result['rows'][0]['month']} through {result['rows'][-1]['month']}")
