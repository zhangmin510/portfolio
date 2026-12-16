#!/usr/bin/env python3
"""Check file-level claims against pinned public sources without running models.

Requires Python 3.9+ and curl. Only reads named files and the IllusionBench ZIP
directory. The optional usage check reads public citations discovered with Node.
No evaluation examples or credentials are written into the repo.
"""
import argparse
import csv
import hashlib
import io
import json
import re
import subprocess
import tempfile
import zipfile
from collections import Counter
from pathlib import Path

RAW = "https://raw.githubusercontent.com/"
HF = "https://huggingface.co/datasets/"


def require(condition, message):
    if not condition:
        raise ValueError(message)


class Files:
    def __init__(self, cache):
        self.cache = cache
        self.sources = {}

    def read(self, url, tail=None):
        key = url + ("#bytes=" + tail if tail else "")
        dst = self.cache / hashlib.sha256(key.encode()).hexdigest()
        if not dst.is_file():
            args = ["curl", "--fail", "--silent", "--show-error", "--location",
                    "--proto", "=https", "--retry", "2", "--max-time", "1500", "--connect-timeout", "15",
                    "--max-filesize", "1000000" if tail else "115000000"]
            if tail:
                args.extend(["--http1.1", "--range", tail])
            else:
                args.append("--compressed")
            with tempfile.TemporaryDirectory(dir=self.cache) as tmp:
                path = Path(tmp) / "response"
                code = subprocess.check_output([*args, "--output", str(path), "--write-out", "%{http_code}", url])
                require(code == (b"206" if tail else b"200"), f"Unexpected response {code!r} from {url}")
                path.replace(dst)
        data = dst.read_bytes()
        self.sources[key] = {"bytes": len(data), "sha256": hashlib.sha256(data).hexdigest()}
        return data


def followbench(read):
    gh = RAW + "YJiangcm/FollowBench/6278f4c1377b4eafab737267b8b21acd52ea0e52/"
    hf = HF + "YuxinJiang/FollowBench/resolve/03a0578946afb379ee8c0fa8061c9c65daa0f93a/"
    changes, counts = {}, Counter()
    for lang in ("en", "zh"):
        for category in ("content", "example", "format", "mixed", "situation", "style"):
            filename = f"{category}_constraints.json"
            local = json.loads(read(gh + ("data/" if lang == "en" else "data_zh/") + filename))
            mirror = json.loads(read(hf + f"data_{lang}/" + filename))
            require(len(local) == len(mirror), filename)
            counts[lang] += len(local)
            for i, (a, b) in enumerate(zip(local, mirror), 1):
                if (lang, category) == ("en", "example"):
                    require("answer" in a and "answer" not in b, "Expected missing answer key on HF")
                    a = {k: v for k, v in a.items() if k != "answer"}
                if a != b:
                    fields = sorted(k for k in a.keys() | b.keys() if a.get(k) != b.get(k))
                    changes[f"{lang}/{category}/{i}"] = fields
    require(counts == {"zh": 908, "en": 944}, counts)
    require(changes == {"zh/content/53": ["instruction"], "zh/mixed/75": ["instruction"]}, changes)
    return {"rows": counts, "different_fields": changes, "missing_example_answers": 200}


def wemath(read):
    root = RAW + "We-Math/We-Math/"
    old, new = [json.loads(read(root + ref + "/data/testmini.json")) for ref in (
        "86b0964a789a1d79c70ee08547db838a377b1ea5", "89a15bd19e47a75221eda6b389be2eed77530854")]
    require(len(old) == len(new) == 1740, "Unexpected testmini split size")
    changes = 0
    for i, (a, b) in enumerate(zip(old, new), 1):
        if a != b:
            require(a["ID"].startswith("3stpes"), i)
            require({**a, "ID": a["ID"].replace("3stpes", "3steps", 1)} == b, i)
            changes += 1
    require(changes == 660, changes)
    return {"rows": len(new), "id_prefix_revisions": changes}


def illu(read):
    root = HF + "MingZhangSJTU/IllusionBench/resolve/8ee046d8acfb968c1a6a564f231396bc0c4039ae/"
    rows = json.loads(read(root + "Image_properties.json"))
    tail = read(root + "IllusionDataset.zip", "923468359-923868358")
    require(len(tail) == 400000, "Unexpected ZIP tail size")
    with zipfile.ZipFile(io.BytesIO(tail)) as archive:
        files = [Path(x.filename).name for x in archive.infolist()
                 if x.file_size and x.filename.lower().endswith(".png")
                 and not x.filename.startswith("__MACOSX/") and not Path(x.filename).name.startswith(".")]
    labels = {x["image_property"]["image_name"]: x["qa_data"] for x in rows}
    require(len(rows) == len(labels) and len(files) == len(set(files)), "Duplicate file names")
    require(all(q.get("Correct Answer") for qa in labels.values() for q in qa), "Missing answer")
    images = set(files)
    missing = labels.keys() - images
    result = [len(labels), len(images), len(labels.keys() & images), len(missing),
              sum(len(labels[x]) for x in missing), sum(len(labels[x]) for x in labels.keys() & images),
              len(images - labels.keys())]
    require(result == [1041, 1008, 997, 44, 220, 5357, 11], result)
    return dict(zip(("annotations", "images", "matching_names", "missing", "missing_qa", "matched_qa", "extra"), result))


def mathqa(read):
    root = RAW + "math-QA/math-qa.github.io/"
    def load(revision):
        with zipfile.ZipFile(io.BytesIO(read(root + revision))) as archive:
            rows = json.loads(archive.read("test.json"))
            tasks = {(x["Problem"], x["options"]): x for x in rows}
            require(len(tasks) == len(rows), "Non-unique problem and options")
            other = "challenge_test.json"
            return tasks, len(json.loads(archive.read(other))) if other in archive.namelist() else 0
    old, before = load("a77c765e6cad2f320b228e23313914e05b2e786b/MathQA.zip")
    new, after = load("11edac12c0f27cf176400732a0b6cfed2f9e2d69/data/MathQA.zip")
    require((len(old), len(new), before, after) == (2983, 2985, 0, 604) and old.keys() <= new.keys(),
            "Unexpected MathQA file contents")
    changes = Counter(k for key, a in old.items() for k in a.keys() | new[key].keys()
                      if a.get(k) != new[key].get(k))
    require(changes == {"annotated_formula": 129, "linear_formula": 128}, changes)
    return {"old_test": len(old), "new_test": len(new), "challenge": after, "changed": changes}


def entailmentbank(read):
    root = (RAW + "allenai/entailment_bank/daac2fdb7ab52ec3ef8f2953f59288c1edd7c2f0/"
            "data/public_dataset/entailment_trees_emnlp2021_data_v2/dataset/")
    for i in (1, 2, 3):
        rows = [json.loads(s) for s in read(root + f"task_{i}/test.jsonl").splitlines()]
        require(len(rows) == 340 and len({r["id"] for r in rows}) == 339, i)
        a, b = rows[297:299]
        require(a["id"] == b["id"] == "Mercury_SC_405304" and a["context"] != b["context"], i)
    return {"files": 3, "rows_per_file": 340, "ids_per_file": 339, "duplicate_rows": [298, 299]}


def locomo(read):
    root = RAW + "snap-research/locomo/3eb6f2c585f5e1699204e3c3bdf7adc5c28cb376/data/locomo10.json"
    total = problems = missing = 0
    for session in json.loads(read(root)):
        ids = {r["dia_id"] for items in session["conversation"].values() if isinstance(items, list) for r in items}
        for q in session["qa"]:
            total += 1
            if any(t not in ids for t in q["evidence"]):
                problems += 1
                parts = re.split(r"[\s;]+", " ".join(q["evidence"]).strip())
                keys = [re.sub(r"^D:?(\d+):(\d+)$", lambda m: f"D{int(m[1])}:{int(m[2])}", t) for t in parts]
                if not set(keys) <= ids:
                    missing += 1
    require((total, problems, missing) == (1986, 9, 3), (total, problems, missing))
    return {"questions": total, "raw_mismatches": problems, "after_normalization": missing}


def norquad(read):
    url = (RAW + "ltgoslo/NorQuAD/701f7db6a51f0264a282ce1ff8e59580251b391e/"
           "data/evaluation/all/test_dataset_flattened.json")
    rows = [q for r in json.loads(read(url))["data"] for p in r["paragraphs"] for q in p["qas"]]
    counts = Counter(str(q["id"]) for q in rows)
    dup = sorted(k for k, n in counts.items() if n > 1)
    require(len(rows) == len({q["question"] for q in rows}) == 472 and len(counts) == 469, len(counts))
    require(set(dup) == {"326", "737", "2847"}, dup)
    return {"questions": len(rows), "unique_ids": len(counts), "duplicate_ids": dup}


def cold(read):
    root = RAW + "thu-coai/COLDataset/"
    new, old = [read(root + ref + "/COLDataset/test.csv").splitlines() for ref in (
        "13ac460939e7569956a4f95b900f0bc088c6e5b7", "0dfbf0884aaf105cd806ff5fa127087f09b21cb6")]
    require(old[2].startswith(b"1750,") and old[2] == new[333] and Counter(new) == Counter(old),
            "Contents or multiplicities differ")
    return {"identical_line_counts": True, "id_1750_position": [2, 333]}


def hans(read):
    root = RAW + "tommccoy1/hans/7299f6f657089ce06a0f98e7e81f8d0f5b7741ce/heuristics_evaluation_set."
    base = [json.loads(s) for s in read(root + "jsonl").splitlines()]
    tsv = list(csv.DictReader(io.StringIO(read(root + "txt").decode()), delimiter="\t", quoting=csv.QUOTE_NONE))
    require(len(base) == 30000 and base == tsv, "HANS fields differ")
    return {"identical_rows": len(tsv)}


def casehold(read):
    root = HF + "casehold/casehold/resolve/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all/"
    def ids(file):
        source = io.TextIOWrapper(io.BytesIO(read(root + file + ".csv")), encoding="utf8", newline="")
        rows = csv.reader(source)
        next(rows)
        return [hashlib.sha256(json.dumps(row).encode()).digest() for row in rows]
    train, val, test = map(ids, ("train", "val", "test"))
    require(train[-1] == val[0] and val[-1] == test[0], "Edges no longer repeated")
    require(not set(train).intersection(test), "Train and test overlap")
    return {"sizes": list(map(len, (train, val, test))), "adjacent_edges_equal": True, "train_test_overlap": 0}


def deepresearch_licenses(read):
    root = RAW + "imlrz/DeepResearch-Bench-II/ca2d511449646318535fd88c00790f4e85f18a7f/"
    tasks = [json.loads(line) for line in read(root + "tasks_and_rubrics.jsonl").splitlines() if line]
    metadata = {x["idx"]: (x["language"], x["license"]) for x in tasks}
    require(len(tasks) == len(metadata) == 132, "Task count or IDs changed")
    counts = Counter(metadata.values())
    require(counts == {("zh", "CC BY 4.0"): 65, ("en", "CC BY 4.0"): 64,
                       ("zh", "CC0"): 1, ("en", "CC BY-NC 4.0"): 2}, "License distribution changed")
    require({k for k, v in metadata.items() if v[1] == "CC BY-NC 4.0"} == {26, 110}, "NC IDs changed")
    require(metadata[119] == ("zh", "CC0"), "CC0 task changed")
    require(b"Tasks 112 and 114 are temporarily excluded" in read(root + "README.md"),
            "Review current leaderboard exclusions")
    require(all(metadata[k] == ("en", "CC BY 4.0") for k in (112, 114)), "Check scoring exclusions")
    subset = Counter(lang for k, (lang, license_name) in metadata.items()
                     if license_name in {"CC BY 4.0", "CC0"} and k not in {112, 114})
    require(subset == {"zh": 66, "en": 62}, "Check language and license subset")
    return {"languages_and_licenses": {" / ".join(k): v for k, v in sorted(counts.items())},
            "by_or_cc0_after_leaderboard_exclusions": dict(subset),
            "nc_ids": [26, 110], "cc0_ids": [119], "excluded_from_scoring": [112, 114]}


CHECKS = {"deepresearch-bench-ii": deepresearch_licenses, "followbench": followbench, "we-math": wemath, "illusionbench": illu, "cold": cold,
          "mathqa": mathqa, "locomo": locomo, "entailmentbank": entailmentbank, "hans": hans,
          "norquad": norquad, "casehold": casehold}


def usage_files(read):
    """Check the target files and line anchors. Interpretation stays with the reviewer."""
    app = Path(__file__).resolve().parents[1] / 'public' / 'benchmark-explorer'
    source = """
        import { records } from './catalog.js'
        console.log(JSON.stringify(records.filter(r => r.paths.length).map(r=>[r.id,r.paths])))
    """
    entries = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", source], cwd=app))
    refs = {}
    for key, paths in entries:
        for path in paths:
            for field in ("license", "runtime", "price"):
                claim = path.get(field, {})
                for link in ("url", "extra", "terms"):
                    url = claim.get(link)
                    if url:
                        refs.setdefault(url, set()).add(key + "." + field)
    pinned = {}
    external = {}
    for url, labels in sorted(refs.items()):
        match = re.fullmatch(
            r"https://(github\.com|huggingface\.co/datasets)/([^/?#]+/[^/?#]+)/blob/"
            r"([0-9a-f]{40})/([^?#]+)(?:#L([1-9][0-9]*)(?:-L([1-9][0-9]*))?)?", url)
        if not match:
            external[url] = sorted(labels)
            continue
        host, repo, sha, path, first, last = match.groups()
        require(".." not in path.split("/"), f"Invalid pinned path in {url}")
        raw = (RAW + repo + "/" if host == "github.com" else HF + repo + "/raw/") + sha + "/" + path
        pinned.setdefault(raw, []).append((url, first, last, sorted(labels)))
    require(pinned, "Expected fixed file references in the public usage records")
    excerpts = {}
    for raw, targets in pinned.items():
        data = read(raw)
        require(data.strip() and not data.lstrip().lower().startswith(
            (b"<!doctype html", b"<html", b"404:", b"bad gateway")), f"Bad source file: {raw}")
        lines = data.splitlines()
        for url, first, last, labels in targets:
            if not first:
                continue
            a, b = int(first), int(last or first)
            require(1 <= a <= b <= len(lines), f"Range out of bounds {labels}: {url}")
            block = b"\n".join(lines[a - 1:b])
            require(block.strip(), f"Blank range {labels}: {url}")
            excerpts[url] = {"fields": labels, "sha256": hashlib.sha256(block).hexdigest()}
    return {
        "entries": len(entries), "profiles": sum(len(p) for _, p in entries),
        "links": len(refs), "pinned_files": len(pinned), "line_ranges": len(excerpts),
        "other_links": len(external), "anchors": excerpts, "review_separately": external,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Optional local cache, keep outside public site")
    parser.add_argument("--usage", action="store_true",
                        help="Check only pinned license, runtime and price citations (requires Node.js)")
    parser.add_argument("checks", nargs="*", help="Choose IDs or run all. " + ", ".join(CHECKS))
    args = parser.parse_args()
    if args.usage and args.checks:
        parser.error("Run --usage separately from named dataset checks")
    names = [] if args.usage else (args.checks or list(CHECKS))
    if not set(names).issubset(CHECKS):
        parser.error("Unknown check. Available IDs: " + ", ".join(CHECKS))
    with tempfile.TemporaryDirectory() as tmp:
        cache = args.cache or Path(tmp)
        cache.mkdir(exist_ok=True, parents=True)
        files = Files(cache)
        report = {'usage': usage_files(files.read)} if args.usage else {}
        for name in names:
            report[name] = CHECKS[name](files.read)
        print(json.dumps({"checks": report, "sources": files.sources}, indent=2))


if __name__ == "__main__":
    main()
