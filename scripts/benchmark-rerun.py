#!/usr/bin/env python3
"""Run the two local fetch modes against the same 40 synthetic test sites.

Use a separate Python 3.12 environment and a clean checkout of web-extraction-eval.
Only the handwritten system is enabled. No API keys or external pages are needed.
See docs/benchmark-protocols.md for the commands and interpretation.
"""
import argparse
import csv
import hashlib
import io
import json
import math
import os
import platform
import subprocess
import sys
import tempfile
from datetime import date
from importlib.metadata import version
from pathlib import Path
from statistics import mean
from unittest.mock import patch

REV = 'd41b5c4d873d17a5328442a421162e969590ac77'
PUBLISHED = f'https://github.com/rabiayrk/web-extraction-eval/blob/{REV}/results/runs.csv'
KINDS = ['jobs', 'shop']
VARIANTS = ['csr', 'infinite', 'load_more', 'next_only']
SEEDS = [1, 2, 3, 4, 5]
METRICS = 'n_gold n_pred matched coverage field_f1 duplicate_rate merge_rate'.split()
MODES = ('browser', 'http')


def validate_repo(repo):
    def git(*args):
        return subprocess.check_output(['git', '-C', str(repo), *args], text=True).strip()

    if git('rev-parse', 'HEAD') != REV or git('status', '--porcelain', '--', 'wxeval', 'results/runs.csv'):
        raise ValueError(f'Use a clean checkout of {REV} for wxeval and results/runs.csv')
    sys.path.insert(0, str(repo))


def local_connections(event, args):
    if event == 'socket.connect' and args[1][0] not in ('127.0.0.1', '::1', 'localhost'):
        raise RuntimeError('This experiment only uses loopback sites')


def rerun(root, chrome):
    from playwright.sync_api import BrowserType
    from wxeval.runner import run
    from wxeval.systems.handwritten import Handwritten

    launcher = BrowserType.launch
    versions = set()

    def launch(engine, *args, **kw):
        if chrome:
            kw['executable_path'] = str(chrome)
        browser = launcher(engine, *args, **kw)
        versions.add(browser.version)
        return browser

    with patch.object(BrowserType, 'launch', launch):
        for mode in MODES:
            run([Handwritten()], KINDS, VARIANTS, SEEDS, root / 'build',
                root / 'results', root / 'cache', budget=0, port=0,
                fetch_mode=mode, skip_build=(mode == 'http'))
    if len(versions) != 1:
        raise ValueError('Expected one browser version')
    return ' / '.join([
        f'{platform.system()} {platform.machine()}',
        f'Python {platform.python_version()}',
        f'Playwright {version("playwright")}',
        f'Chromium {versions.pop()}',
    ])


def collect(root, kind, variant, seed):
    from wxeval.eval.metrics import evaluate
    from wxeval.schemas import SCHEMAS

    key = Path(kind) / variant / f's{seed}.json'
    gold = (root / 'build' / 'truth' / key).read_bytes()
    digest = hashlib.sha256(gold).hexdigest()
    truth = json.loads(gold)
    stats = {}
    for mode in MODES:
        raw = root / 'results' / 'raw' / mode / 'handwritten' / key
        result = json.loads(raw.read_bytes())
        if (result['error'] or result['page_errors'] or result['llm']['calls'] or
                result['system'] != 'handwritten' or result['fetch_mode'] != mode or
                result['truth_sha256'] != digest):
            raise ValueError(f'Unexpected run output for {key} in {mode}')
        stats[mode] = evaluate(result['records'], truth['records'], SCHEMAS[kind],
                               truth['key'], truth['twins'], truth['page_of']).summary()
    return digest, stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('repo', type=Path, help='Clean upstream checkout')
    parser.add_argument('--chrome', type=Path, help='Optional local Chromium or Chrome executable')
    parser.add_argument('--out', type=Path, required=True, help='New CSV file to write')
    args = parser.parse_args()
    if args.out.exists():
        parser.error('Choose a new --out file')
    repo = args.repo.resolve()
    validate_repo(repo)
    for key in list(os.environ):
        if key.endswith('_API_KEY') or key.lower().endswith('_proxy'):
            os.environ.pop(key)
    os.environ['NO_PROXY'] = 'localhost,127.0.0.1'
    sys.addaudithook(local_connections)
    with (repo / 'results/runs.csv').open(encoding='utf-8', newline='') as handle:
        table = {(r['kind'], r['variant'], int(r['seed'])): (n, r)
                 for n, r in enumerate(csv.DictReader(handle), 2) if r['system'] == 'handwritten'}
    day = date.today().isoformat()
    output = io.StringIO()
    writer = csv.writer(output, quoting=csv.QUOTE_ALL, lineterminator='\n')
    writer.writerow(['date', 'system', 'kind', 'variant', 'seed',
                     *[f'{k}_{m}' for k in (*MODES, 'published_browser') for m in METRICS],
                     'max_abs_delta_browser', 'llm_calls', 'page_errors',
                     'truth_sha256', 'published_browser_row', 'runtime'])
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        runtime = rerun(root, args.chrome)
        for variant in VARIANTS:
            samples = []
            for kind in KINDS:
                for seed in SEEDS:
                    n, row = table[kind, variant, seed]
                    digest, stats = collect(root, kind, variant, seed)
                    delta = max(abs(float(row[m]) - stats['browser'][m]) for m in METRICS)
                    if not math.isfinite(delta) or delta > 1e-7:
                        raise ValueError(f'Check browser discrepancy at source line {n}')
                    samples.append(stats)
                    writer.writerow([day, 'handwritten', kind, variant, seed,
                                     *[stats[k][m] for k in MODES for m in METRICS],
                                     *[row[m] for m in METRICS], delta, 0, 0, digest,
                                     f'{PUBLISHED}#L{n}', runtime])
            for metric in ('coverage', 'field_f1'):
                print(variant, metric, {k: mean(s[k][metric] for s in samples) for k in MODES})
    with args.out.open('x', encoding='utf-8-sig', newline='') as handle:
        handle.write(output.getvalue())


if __name__ == '__main__':
    main()
