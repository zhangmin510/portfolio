#!/usr/bin/env python3
"""Rebuild the federal funds target snapshot from Board of Governors action tables."""
import argparse
import html
import json
import re
import subprocess
from datetime import date, datetime, timedelta
from itertools import groupby
from pathlib import Path

FED = 'https://www.federalreserve.gov'
ARCHIVE = FED + '/monetarypolicy/openmarket_archive.htm'
RECENT = FED + '/monetarypolicy/openmarket.htm'
REVIEW = '/newsevents/speech/jefferson20240222a.htm'

# Titles and background use the cited decision or the Federal Reserve's retrospective.
# Each key is the first effective date of the sequence; subsequent moves are data-driven.
STORIES = {
    '1994-02-04': ('扩张中的紧缩', '美联储在经济扩张期间收紧政策。1994年2月，联邦公开市场委员会开始在会后立即向公众说明这类调整。', '/fomc/19940204default.htm'),
    '1995-07-06': ('通胀压力缓解', '经过前一轮加息，美联储判断通胀压力已经减轻，先小幅降息，随后观察经济数据，再继续调低利率。', REVIEW),
    '1997-03-25': ('一次预防性加息', '美国国内需求持续强劲，委员会担心通胀失衡威胁经济扩张，决定加息25个基点。这是本轮唯一一次调整。', '/boarddocs/press/general/1997/19970325/'),
    '1998-09-29': ('海外经济走弱', '海外经济走弱，美国国内融资环境也在收紧。美联储担心这些变化拖累美国经济增长，于是开始降息。', '/boarddocs/press/general/1998/19980929/'),
    '1999-06-30': ('金融市场企稳', '海外经济企稳，美国经济活动增长较快。上年促使美联储降息的市场压力已有所缓解，委员会开始加息。', '/boarddocs/press/general/1999/19990630/'),
    '2001-01-03': ('销售与生产走弱', '销售和生产转弱、消费者信心下降。2001年1月，委员会先降息50个基点，至2003年6月目标利率降至1%。', '/boarddocs/press/general/2001/20010103/'),
    '2004-06-30': ('逐步退出宽松', '产出和就业改善，美联储从1%的低位开始逐步收紧政策。此后两年，连续17次各上调25个基点。', '/boarddocs/press/monetary/2004/20040630/'),
    '2007-09-18': ('住房下行与金融危机', '降息初期，短期融资市场已承压。随后住房市场下行向其他行业蔓延，至2008年12月，联储把目标改为0%至0.25%的区间。', REVIEW),
    '2015-12-17': ('走出近零利率', '就业市场改善，委员会预期通胀将逐步回到2%，由此启动金融危机后的首次加息。第二次加息相隔近一年。', '/newsevents/pressreleases/monetary20151216a.htm'),
    '2019-08-01': ('贸易不确定性与疫情', '2019年前三次降息应对全球增长放缓和贸易不确定性。2020年3月，疫情冲击又促使联储两次紧急降息。', REVIEW),
    '2022-03-17': ('高通胀下的快速加息', '疫情造成的供需失衡、能源涨价及更广泛的价格压力推高通胀。美联储启动加息，2022年6月至11月连续四次各上调75个基点。', '/newsevents/pressreleases/monetary20220316a.htm'),
    '2024-09-19': ('通胀回落后转向', '通胀向2%目标回落，就业增长放缓。美联储认为两项目标所面临的风险趋于平衡，首次降息50个基点。', '/newsevents/pressreleases/monetary20240918a.htm'),
    '2026-09-17': ('通胀偏高，再度收紧', '9月启动加息。12月9日的声明指出美国国内支出稳健、通胀仍高，委员会再次加息25个基点，次日生效。', '/newsevents/pressreleases/monetary20261209a.htm'),
}


def fetch(url):
    command = ['curl', '--fail', '--silent', '--show-error', '--location',
               '--retry', '2', '--max-time', '60', url]
    return subprocess.run(command, check=True, capture_output=True).stdout.decode('utf-8', errors='replace')


def parse_table(document):
    """Read the year sections and their action rows, skipping headers and table footnotes."""
    for year, table in re.findall(r'<h4>(\d{4})</h4>(.*?)</table>', document, re.S | re.I):
        if int(year) < 1992:
            continue
        for row in re.findall(r'<tr\b[^>]*>(.*?)</tr>', table, re.S | re.I):
            cells = [html.unescape(re.sub(r'<[^>]*>', '', cell)).strip()
                     for cell in re.findall(r'<td\b[^>]*>(.*?)</td>', row, re.S | re.I)]
            if not cells:
                continue
            day, up, down, level = cells
            effective = datetime.strptime(year + ' ' + day.rstrip('*').strip(), '%Y %B %d').date()
            limits = [float(part) for part in re.split(r'\s*[-–]\s*', level)]
            # The December 2008 point-to-range decision lowered the upper end by 75 bp
            # and the lower end by 100 bp. The comparison line uses the upper end.
            increases = up.isdecimal() and int(up) > 0
            announced = up if increases else down
            bps = int(announced.split('-')[0]) * (1 if increases else -1)
            yield effective.isoformat(), limits[0], limits[-1], bps


def previous_month(day):
    start = date.fromisoformat(day).replace(day=1)
    return (start - timedelta(days=1)).strftime('%Y-%m')


def make_snapshot(as_of):
    rows = sorted(record for url in (ARCHIVE, RECENT)
                  for record in parse_table(fetch(url)) if record[0] <= as_of)
    selector = '1994-01-31'
    prior = [row for row in rows if row[0] <= selector][-1]
    baseline = {'date': selector, 'lower': prior[1], 'upper': prior[2]}
    lower, upper = prior[1:3]
    items = []
    for day, floor, ceiling, bps in (row for row in rows if row[0] > selector):
        if round((ceiling - upper) * 100) != bps or floor > ceiling:
            raise ValueError(f'Inconsistent Board action for {day}')
        if items and day <= items[-1]['date']:
            raise ValueError(f'Duplicate action date {day}')
        items.append({'date': day, 'lower': floor, 'upper': ceiling, 'deltaBp': bps,
                      'priorLower': lower, 'priorUpper': upper})
        lower, upper = floor, ceiling
    cycles = []
    for rising, group in groupby(items, lambda item: item['deltaBp'] > 0):
        actions = list(group)
        first, last = actions[0], actions[-1]
        first_day, last_day = first['date'], last['date']
        title, story, source = STORIES.get(first_day, (
            '新一轮加息' if rising else '新一轮降息', '', '/monetarypolicy/openmarket.htm'))
        cycles.append({'id': first_day, 'direction': 'hike' if rising else 'cut',
                       'start': first_day, 'end': last_day, 'count': len(actions),
                       'fromLower': first['priorLower'], 'fromUpper': first['priorUpper'],
                       'toLower': last['lower'], 'toUpper': last['upper'],
                       'deltaBp': sum(a['deltaBp'] for a in actions),
                       'assetBaseMonth': previous_month(first_day), 'assetEndMonth': last_day[:7],
                       'title': title, 'context': story, 'source': FED + source,
                       'ongoing': last is items[-1]})
    return {
        'asOf': as_of, 'baseline': baseline, 'latest': items[-1],
        'sources': [
            {'name': '美联储公开市场操作历史档案', 'url': ARCHIVE},
            {'name': '美联储公开市场操作变动表', 'url': RECENT},
            {'name': '美联储政策周期回顾', 'url': FED + REVIEW},
            {'name': 'FOMC政策公告沿革', 'url': FED + '/faqs/federal-open-market-committee-fomc-not-public.htm'},
        ],
        'method': '从1994年2月会后公开宣布调整开始，按美联储变动表的生效日期记录。2008年12月16日前采用单一目标，此后用目标区间上限作跨期比较。每轮从首次同向调整至最后一次同向调整，中间暂停仍在轮内，末次动作后至反向动作前的等待期单列。单次调整亦成一轮。最后一轮的终点随新动作更新。',
        'cycles': cycles, 'events': items
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--as-of', type=date.fromisoformat, default=date.today())
    parser.add_argument('--output', type=Path, default=Path('policy.json'))
    options = parser.parse_args()
    if options.as_of < date(1994, 2, 4) or options.as_of > date.today():
        parser.error('as-of must be between 1994-02-04 and today')
    snapshot = make_snapshot(options.as_of.isoformat())
    options.output.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"{len(snapshot['cycles'])} cycles, {len(snapshot['events'])} moves. Latest action {snapshot['latest']['date']}.")


if __name__ == '__main__':
    main()
