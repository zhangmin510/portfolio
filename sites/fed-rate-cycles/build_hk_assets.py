#!/usr/bin/env python3
"""Build monthly mean closing prices for Hong Kong stocks and HKD bonds.

python3 build_hk_assets.py --start 1994-01 --end 2026-11 --output hong-kong.json
Python 3.9+ with curl. Only the derived monthly observations are saved.
"""
import argparse
import calendar
import json
import math
import re
import subprocess
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from statistics import mean
from urllib.parse import urlencode

HKMA_URL = ('https://apidocs.hkma.gov.hk/documentation/market-data-and-statistics/'
            'monthly-statistical-bulletin/financial/capital-market-statistics/')
INDEX_URL = 'https://www.hsi.com.hk/en-hk/indexes/all-indexes/index-details/?seriesCode=hsi'
BOND_URL = 'https://markets.ft.com/data/etfs/tearsheet/historical?s=2819:HKG:HKD'
HSBC_URL = 'https://www.assetmanagement.hsbc.com.hk/zh/individual-investor/abf-hongkong-dollar-bond'
BOND_FIRST_MONTH = '2005-07'  # HKEX listing on 21 June, so June was a partial month.


def month_start(month):
    return date.fromisoformat(month + '-01')


def next_month(day):
    return (day.replace(day=28) + timedelta(days=4)).replace(day=1)


def months_between(start, end):
    day = start
    while day <= end:
        yield day.strftime('%Y-%m')
        day = next_month(day)


def fetch_json(url):
    result = subprocess.run(['curl','--fail','--silent','--show-error','--location',
                             '--retry','2','--max-time','45','--user-agent','Mozilla/5.0',url],
                            capture_output=True, check=True)
    return json.loads(result.stdout)


def stock_history_url(start, end):
    epoch = date(1970, 1, 1)
    params = {'period1': (start - epoch).days * 86400, 'period2': (end + timedelta(days=1) - epoch).days * 86400,
              'interval': '1d', 'events': 'history'}
    return 'https://query1.finance.yahoo.com/v8/finance/chart/%5EHSI?' + urlencode(params)


def stock_closes(start, end):
    data = fetch_json(stock_history_url(start, end))
    series = data['chart']['result'][0]
    if (series['meta']['symbol'], series['meta']['currency']) != ('^HSI', 'HKD'):
        raise ValueError('Unexpected stock series')
    times, quotes = series['timestamp'], series['indicators']['quote'][0]['close']
    if len(times) != len(quotes):
        raise ValueError('Misaligned stock observations')
    out = {}
    for timestamp, price in zip(times, quotes):
        day = datetime.fromtimestamp(timestamp, timezone(timedelta(hours=8))).date().isoformat()
        if price is None:  # Closed market dates in Yahoo's historical calendar.
            continue
        if day in out or not math.isfinite(price) or price <= 0:
            raise ValueError(f'Invalid stock close {day}')
        out[day] = round(price, 2)
    return out


def bond_year(dates):
    start, end = dates
    # The public historical-prices view uses FT's security ID 2317316 for 2819:HKG:HKD.
    params = {'startDate': start.strftime('%Y/%m/%d'), 'endDate': end.strftime('%Y/%m/%d'), 'symbol': '2317316'}
    data = fetch_json('https://markets.ft.com/data/equities/ajax/get-historical-prices?' + urlencode(params))
    out = {}
    for row in re.findall(r'<tr>(.*?)</tr>', data['html'], re.S):
        cells = re.findall(r'<td\b[^>]*>(.*?)</td>', row, re.S)
        if len(cells) != 6:
            raise ValueError('Unexpected FT table structure')
        text = re.search(r'<span[^>]*>([^<]+)</span>', cells[0]).group(1)
        day = datetime.strptime(text, '%A, %B %d, %Y').date()
        close = float(cells[4].replace(',', ''))
        if not start <= day <= end or not math.isfinite(close) or close <= 0 or day.isoformat() in out:
            raise ValueError(f'Invalid bond ETF quotation {day}')
        out[day.isoformat()] = close
    return out


def aggregate(closes):
    grouped = defaultdict(list)
    for day, price in sorted(closes.items()):
        grouped[day[:7]].append(price)
    return {month:round(mean(series), 6) for month, series in grouped.items()}


def make_snapshot(start, last):
    end = last.replace(day=calendar.monthrange(last.year, last.month)[1])
    if end >= date.today() or start > end:
        raise ValueError('Select a closed monthly observation window')
    stocks = aggregate(stock_closes(start, end))
    bond_start = max(start, date(2005, 6, 21))
    pairs = [(max(bond_start, date(year, 1, 1)), min(end, date(year, 12, 31)))
             for year in range(bond_start.year, end.year + 1) if bond_start <= end]
    with ThreadPoolExecutor(max_workers=3) as pool:
        daily = {}
        for section in pool.map(bond_year, pairs):
            if section.keys() & daily.keys():
                raise ValueError('Overlapping bond quote dates')
            daily.update(section)
    bonds = aggregate(daily)
    month_rows = []
    for month in months_between(start, end):
        if month not in stocks:
            raise ValueError(f'Missing Hong Kong equity observations for {month}')
        if month >= BOND_FIRST_MONTH and month not in bonds:
            raise ValueError(f'Missing Hong Kong bond observations for {month}')
        month_rows.append({'month': month, 'hkStocks': stocks[month],
                           'hkBonds': bonds[month] if month >= BOND_FIRST_MONTH else None})
    sources = {
        'hkStocks': {
            'instrument': '恒生指数（HSI）', 'name': 'Hang Seng Index',
            'source': '恒生指数有限公司 · 恒生指数', 'url': INDEX_URL, 'dataUrl': stock_history_url(start, end),
            'checkUrl': HKMA_URL, 'currency': 'HKD', 'unit': 'index points',
            'method': '使用 Yahoo Finance 的恒生价格指数日收盘点位，按香港交易日求月均，不含成份股股息。',
            'basis': '港元计价的价格指数，日收盘点位月均，不含股息。'
        },
        'hkBonds': {
            'instrument': 'ABF香港债券ETF（02819）', 'name': 'ABF Hong Kong Bond Index Fund',
            'source': 'Financial Times Markets · 2819:HKG:HKD', 'url': BOND_URL,
            'officialUrl': HSBC_URL, 'currency': 'HKD', 'unit': 'HKD/unit',
            'method': '汇丰旗下港元债券ETF，追踪港元主权及准主权债指数。取FT Markets公布的场内日收盘价算术月均，未将派息加回。早期成交稀疏，部分月份仅有6–9个报价日，仅使用有报价日期。上市首月不完整，2005年7月起可比。',
            'basis': '港元场内价格，有报价日收盘价月均，未计派息。薄成交月份仅用实际报价日；从上市后首个完整月2005年7月开始。'
        },
    }
    return {'rows':month_rows, 'sources':sources}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--start', default='1994-01')
    parser.add_argument('--end', default='2026-11')
    parser.add_argument('--output', type=Path, default=Path('hong-kong.json'))
    args = parser.parse_args()
    result = make_snapshot(month_start(args.start), month_start(args.end))
    args.output.write_text(json.dumps(result, ensure_ascii=False, allow_nan=False, separators=(',',':'))+'\n')
    print(f"{len(result['rows'])} monthly rows written to {args.output}")
