#!/usr/bin/env python3
"""Check file-level claims against pinned public sources without running models.

Requires Python 3.9+ and curl. Only reads named files and the IllusionBench ZIP
directory. The optional usage check reads public citations discovered with Node.
Further checks of large files use locally supplied data and optional pyarrow.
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
from urllib.parse import quote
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
                cmd = [*args, "--output", str(path), "--write-out", "%{http_code}", url]
                try:
                    code = subprocess.check_output(cmd)
                except subprocess.CalledProcessError as exc:
                    # Some large public archives reset HTTP/2 streams during redirects.
                    if tail or exc.returncode not in (16, 18, 92):
                        raise
                    code = subprocess.check_output([cmd[0], "--http1.1", *cmd[1:]])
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


def jsonlines(data):
    return [json.loads(line) for line in data.decode("utf-8-sig").splitlines() if line.strip()]


def halueval(read):
    url = RAW + "RUCAIBox/HaluEval/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json"
    rows = jsonlines(read(url))
    ids = Counter(r["ID"] for r in rows)
    cases = [(n, row["hallucination"]) for n, row in enumerate(rows, 1) if ids[row["ID"]] > 1]
    require((len(rows), len(ids), cases) == (4507, 4506, [(2059, "yes"), (2159, "no")]), "HaluEval duplicate changed")
    return {"rows": len(rows), "different_ids": len(ids), "same_id_rows_and_labels": cases}


def seedbench(read):
    url = HF + "AILab-CVC/SEED-Bench/resolve/81cb1571b8a3a30af2e62073b8d2054418350f0a/SEED-Bench.json"
    rows = json.loads(read(url))["questions"]
    ids = Counter(row["question_id"] for row in rows)
    pairs = {(row["question_id"], row["question_type_id"]) for row in rows}
    require(len(rows) == len(pairs) == 17990 and len(ids) == 17989, "Check SEED record keys")
    types = sorted(t for i, t in pairs if i == "49914")
    require(types == [3, 9], "Check the two entries for question 49914")
    return {"rows": len(rows), "question_ids": len(ids), "id_type_pairs": len(pairs), "types_for_49914": types}


def webwalker(read):
    url = HF + "callanwu/WebWalkerQA/resolve/c7ab3329a2a4a35ca569fdca369b61a3d1787e5b/data/main-00000-of-00001.jsonl"
    rows = jsonlines(read(url))
    languages = Counter(r["info"]["lang"] or "unspecified" for r in rows)
    require(len(rows) == len({r["question"] for r in rows}) == 680, "Check WebWalkerQA questions")
    require(languages == {"zh": 375, "en": 247, "unspecified": 58}, "Check WebWalkerQA language fields")
    roots = len({r["root_url"] for r in rows})
    require(roots == 138 and all(r["answer"] for r in rows), "Check WebWalkerQA roots and answers")
    return {"main": len(rows), "languages": languages, "root_urls": roots}


def financebench(read):
    gh = RAW + "patronus-ai/financebench/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl"
    hf = HF + "PatronusAI/financebench/resolve/e04404e3a97f69f79c14d42f24981a1c9c3bcd18/financebench_merged.jsonl"
    left, right = [jsonlines(read(u)) for u in (gh, hf)]
    rows = lambda items: {(r["financebench_id"], r["answer"]) for r in items}
    require(len(left) == len(right) == len({r["financebench_id"] for r in left}) == 150, "FinanceBench counts")
    require(rows(left) == rows(right), "FinanceBench answer mismatch")
    count = len({r["doc_name"] for r in left})
    require(count == 84, "Check FinanceBench references")
    return {"matching_ids_and_answers": len(left), "referenced_documents": count}


def piaf(read):
    base = "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/"
    stats = {}
    for revision, prefix, n, a in (("1.1", "20200617-171245", 7569, 9572), ("1.2", "20210323-174441", 9224, 11532)):
        raw = json.loads(read(base + prefix + "/piaf-v" + revision + ".json"))
        rows = [q for doc in raw["data"] for p in doc["paragraphs"] for q in p["qas"]]
        ids = len({r["id"] for r in rows})
        answers = sum(len(r["answers"]) for r in rows)
        require(len(rows) == ids == n and answers == a, "Check PIAF " + revision)
        stats[revision] = {"distinct_questions": ids, "references": answers}
    return stats


def hellobench(read):
    gh = RAW + "Quehry/HelloBench/d403282968b0a61a4963a73c631d3fc1318f17d7/data/main_data/"
    hf = HF + "quehry/HelloBench/resolve/38eddc569bd77f339d9f46bc0fc58b229a3c7f9e/test.jsonl"
    groups = ("chat", "heuristic_text_generation", "open_ended_qa", "summarization", "text_completion")
    tasks = [row for group in groups for row in jsonlines(read(gh + group + ".jsonl"))]
    mirror = jsonlines(read(hf))

    def align(items):
        return {r["id"]: (r["instruction"], r["checklists"], r["num_checklist"]) for r in items}

    require(len(tasks) == len(mirror) == len(align(tasks)) == 647, "Check HelloBench IDs")
    require(align(tasks) == align(mirror), "HelloBench checklists differ")
    count = sum(r["num_checklist"] for r in tasks)
    require(count == 3902, "Check HelloBench checklist denominators")
    return {"matching_tasks": len(tasks), "checklist_items": count, "category_fields_excluded": True}


def airbench(read):
    base = HF + "qyang1021/AIR-Bench-Dataset/resolve/8fa643aefd1d7248fd55fcf3e7ad22c81bbac1fa/"
    stats = {}
    for split, n, clips in [("Foundation", 24683, 20935), ("Chat", 2200, 1450)]:
        rows = json.loads(read(base + split + "/" + split + "_meta.json"))
        require(len(rows) == len({r["uniq_id"] for r in rows}) == n, "AIR-Bench item count")
        paths = len({r["path"] for r in rows})
        require(paths == clips and all(r["answer_gt"] for r in rows), "AIR-Bench audio paths or labels")
        stats[split] = {"questions": len(rows), "audio_paths": paths}
    return stats


def mmbench_video(read):
    data = read("https://huggingface.co/datasets/opencompass/MMBench-Video/raw/ef35e21df54488715a906c7e47146f5d9f4abbed/MMBench-Video.tsv")
    rows = list(csv.DictReader(io.StringIO(data.decode("utf-8-sig"), newline=""), delimiter="\t"))
    require(len(rows) == len({r["index"] for r in rows}) == 1998, "MMBench-Video question IDs")
    videos = len({r["video"] for r in rows})
    require(videos == 609, "MMBench-Video unique videos")
    return {"videos": videos, "questions": len(rows)}


def swe_costs(read):
    url = RAW + "SWE-bench/swe-bench.github.io/193160a463a435d05cf44a1fa9dc5eac832113c3/data/leaderboards.json"
    boards = {b["name"]: b["results"] for b in json.loads(read(url))["leaderboards"]}
    out = {}
    for edition, folder, n, mean in (
        ("Multilingual", "20260213_mini-v2.0.0a0_gemini-3-flash", 300, 0.351836),
        ("Verified", "20260217_mini-v2.0.0_claude-4-5-opus-high", 500, 0.753908),
    ):
        [row] = [r for r in boards[edition] if r["folder"] == folder]
        details = row["per_instance_details"]
        total = sum(record["cost"] for record in details.values())
        require(len(details) == n and abs(total - row["cost"]) < 1e-7, "SWE instance costs")
        require(abs(row["instance_cost"] - total / n) < 1e-9 and round(total / n, 6) == mean, "SWE mean")
        out[edition] = {"run": folder, "instances": n, "total_usd": round(total, 9), "mean_usd": mean}
    return out


def averitec(read):
    base = RAW + "Raldir/FEVER-8-Shared-Task/5bf344fc725ea0f32cd5e48504d5ae34af953bcf/leaderboard_submission/"
    counts = {}
    for f, expected in [("solution_dev.csv", "gold"), ("submission.csv", "pred")]:
        rows = list(csv.DictReader(io.StringIO(read(base + f).decode("utf-8-sig"), newline="")))
        require(len(rows) == len({r["id"] for r in rows}) == 500, "Check AVeriTeC CSV records")
        require(all(r["split"] == expected for r in rows), "Wrong AVeriTeC split")
        counts[expected] = len(rows)
    return counts


CHECKS = {"deepresearch-bench-ii": deepresearch_licenses, "followbench": followbench, "we-math": wemath, "illusionbench": illu, "cold": cold,
          "mathqa": mathqa, "locomo": locomo, "entailmentbank": entailmentbank, "hans": hans,
          "norquad": norquad, "casehold": casehold,
          "halueval": halueval, "seed-bench": seedbench, "webwalkerqa": webwalker,
          "financebench": financebench, "piaf": piaf, "hellobench": hellobench,
          "air-bench": airbench, "mmbench-video": mmbench_video, "swe-costs": swe_costs, "averitec": averitec}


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
            for field in ("license", "runtime", "price", "volume", "repository"):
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
        raw = (RAW + repo + "/" if host == "github.com" else HF + repo + "/raw/") + sha + "/" + quote(path, safe="/%:@+,-._~")
        pinned.setdefault(raw, []).append((url, first, last, sorted(labels)))
    require(pinned, "Expected fixed file references in the public usage records")
    excerpts = {}
    pointers = []
    for raw, targets in pinned.items():
        data = read(raw)
        require(data.strip() and not data.lstrip().lower().startswith(
            (b"<!doctype html", b"<html", b"404:", b"bad gateway")), f"Bad source file: {raw}")
        if data.startswith(b"version https://git-lfs.github.com/spec/"):
            require(b"oid sha256:" in data and b"size " in data, f"Bad LFS pointer: {raw}")
            pointers.append(raw)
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
        "other_links": len(external), "lfs_pointers_only": pointers, "anchors": excerpts, "review_separately": external,
    }


def repobench(read):
    # Files are large. Read only the Parquet footer, never unpack the code examples.
    try:
        import pyarrow.parquet as pq
    except ImportError as error:
        raise RuntimeError("The optional --parquet check requires pyarrow") from error
    sources = {
        "python": (HF + "tianyang/repobench_python_v1.1/resolve/8a7cf0c8942cc1aa066bf261839650ac55a2ff79/data/", [
            ("cross_file_first-00000-of-00002-baebda7f3a6e980a.parquet", 4017),
            ("cross_file_first-00001-of-00002-5780ed62c5162a3e.parquet", 4016),
            ("cross_file_random-00000-of-00001-523c739d72005569.parquet", 7618),
            ("in_file-00000-of-00001-9721c68f6224a587.parquet", 7910),
        ]),
        "java": (HF + "tianyang/repobench_java_v1.1/resolve/0c2b0db49ea372525f5db37b6b6ef438aa20f35d/data/", [
            ("cross_file_first-00000-of-00002-dff72983dd5b8697.parquet", 4361),
            ("cross_file_first-00001-of-00002-3dd7fb93505dea96.parquet", 4361),
            ("cross_file_random-00000-of-00002-646d3a97fc4c4438.parquet", 4353),
            ("cross_file_random-00001-of-00002-fe9e6724cee36f1d.parquet", 4352),
            ("in_file-00000-of-00002-175726bcd94b12f9.parquet", 4348),
            ("in_file-00001-of-00002-c3b636f4dac4ab76.parquet", 4348),
        ]),
    }
    totals = {}
    for language, (base, files) in sources.items():
        counts = Counter()
        for name, expected in files:
            data = read(base + name, "-131072")
            require(len(data) == 131072 and data[-4:] == b"PAR1", "Check footer for " + name)
            size = int.from_bytes(data[-8:-4], "little") + 8
            require(8 < size <= len(data), "Read more of the footer for " + name)
            count = pq.read_metadata(io.BytesIO(b"PAR1" + data[-size:])).num_rows
            require(count == expected, "Check row count for " + name)
            counts[name.split("-")[0]] += count
        totals[language] = {"splits": counts, "rows": sum(counts.values())}
    return totals


def mmt(directory, sources):
    # Fields can contain embedded line breaks and large inline images. Count logical rows.
    base = HF + "OpenGVLab/MMT-Bench/resolve/2255d3a7b250ae6d87383dbb9ab0d6416432ece7/"
    expected = {
        "MMT-Bench_VAL.tsv": "efc24b54fdfea3e50486e30afc64bd744b7528c7d765beb073fcd859fce153bf",
        "MMT-Bench_VAL_MI.tsv": "d924b5e1dfb7051286923a4f50f2ac42e0ca712571dbaf483f9a54269cd72f72",
    }

    def read_rows(name):
        file = directory / name
        digest = hashlib.sha256()
        with file.open("rb") as src:
            for block in iter(lambda: src.read(1024 * 1024), b""):
                digest.update(block)
        require(digest.hexdigest() == expected[name], "Unexpected file, check " + base + name)
        sources[base + name] = {"bytes": file.stat().st_size, "sha256": digest.hexdigest()}
        values = {}
        with file.open(encoding="utf-8-sig", newline="") as src:
            for row in csv.DictReader(src, delimiter="\t"):
                key = row["index"]
                require(key and key not in values and None not in row and None not in row.values(),
                        "Check TSV parsing in " + name)
                values[key] = (row["question"], row["answer"])
        return values

    old_limit = csv.field_size_limit(1024 ** 3)
    try:
        left, right = [read_rows(name) for name in expected]
    finally:
        csv.field_size_limit(old_limit)
    require(left.keys() == right.keys() and len(left) == 3127, "Check MMT-Bench validation IDs")
    require(all(left[k][1] == right[k][1] for k in left), "Check MMT-Bench answers")
    different = sum(left[k][0] != right[k][0] for k in left)
    require(different == 460, "Check MMT-Bench question text")
    return {"matching_ids_and_answers": len(left), "different_question_strings": different}


def routerbench(path, sources):
    """Read two known columns at a fixed hash. No unpickling or execution."""
    import math
    import pickletools
    import struct
    from collections import defaultdict
    from decimal import Decimal
    url = HF + "withmartian/routerbench/resolve/784021482c3f320c6619ed4b3bb3b41a21424fcb/routerbench_0shot.pkl"
    expected = "ba4f77f19517610a707c374e99322d7750c30fc4ae7ff5527888595a1e65d36d"
    require(path.stat().st_size == 99567659, "Unexpected RouterBench size")
    raw = path.read_bytes()
    require(hashlib.sha256(raw).hexdigest() == expected, "Check the RouterBench revision at " + url)
    sources[url] = {"bytes": len(raw), "sha256": expected}
    # This particular file stores columns 0..23 as a flat list in column-major order.
    # Position 2 is eval_name. 25..35 are separate little-endian float64 arrays.
    n = 36497
    memo = {}
    refs = 0
    previous = None
    arrays, titles, groups = [], [], []
    block = -1
    index = 0
    integers = []
    for op, value, _ in pickletools.genops(raw):
        code = op.name
        if code == "MEMOIZE":
            if isinstance(previous, str) and len(previous) < 128:
                memo[refs] = previous
            refs += 1
        if code.startswith("BININT") and len(arrays) < 2:
            integers.append(value)
        if code == "EMPTY_LIST":
            block += 1
            index = 0
        if code == "APPENDS" and block == 0:
            require(index <= n * 24, "Unexpected RouterBench column length")
        if code == "BUILD" and block == 0:
            require(index == n * 24, "Missing cells in RouterBench")
        if code == "BYTEARRAY8":
            require(len(value) == n * 8, "Unexpected RouterBench cost column size")
            arrays.append(value)
        if code in ("SHORT_BINUNICODE", "BINUNICODE", "BINFLOAT", "BINGET", "LONG_BINGET"):
            v = memo.get(value) if code.endswith("GET") else value
            if block == 0 and 2 * n <= index < 3 * n:
                require(isinstance(v, str) and 0 < len(v) < 100, "Unknown RouterBench task name")
                groups.append(v)
            if block == 4 and len(titles) < 37:
                titles.append(v)
            index += 1
        previous = value
    require(len(groups) == n and len(arrays) == 11, "Missing RouterBench rows or prices")
    require(titles[2] == "eval_name" and titles[25] == "gpt-3.5-turbo-1106|total_cost",
            "Unexpected RouterBench columns")
    require(any(integers[i:i+3] == [25, 26, 1] for i in range(len(integers))), "Check price column offset")
    totals = defaultdict(list)
    for name, (price,) in zip(groups, struct.iter_unpack("<d", arrays[0])):
        require(math.isfinite(price) and price >= 0, "Invalid price")
        totals[name].append(Decimal(str(price)))
    return {k: {"rows": len(v), "positive": sum(x > 0 for x in v),
                "mean": str(round(sum(v) / len(v), 8)), "sum": str(round(sum(v), 8))}
            for k, v in sorted(totals.items())}


def chinese_costs(path, sources):
    """Only the named, unmodified test requests. Read no prompts or model outputs."""
    from decimal import Decimal
    try:
        import pyarrow.parquet as pq
    except ImportError as error:
        raise RuntimeError("The optional --chinese-costs check requires pyarrow") from error
    url = (HF + "SinapisAI/RobustRouteBench/resolve/dfcbd4a7959d8b6d2b244cd991af958f2d5c7d9a/"
           "data/chinese/test-00000-of-00001.parquet")
    digest = "22761d0acfeb54e557dcd3db18fafe5d034e117ee1728bcd7696857e1942ab6f"
    require(path.stat().st_size == 84862750 and hashlib.sha256(path.read_bytes()).hexdigest() == digest,
            "Check the original Parquet file at " + url)
    sources[url] = {"bytes": path.stat().st_size, "sha256": digest}
    fields = ["published_split", "source_split", "is_validation", "evaluation_type", "variant_type",
              "query_id", "source_dataset", "source_sample_id", "model_ids", "cost_cny", "latency_ms"]
    rows = pq.ParquetFile(path).read(columns=fields).to_pylist()
    require(Counter(r["evaluation_type"] for r in rows) == {"standard": 3900, "robust": 2000},
            "Check standard/robust populations")
    grouped = {}
    seen = set()
    for row in rows:
        if row["evaluation_type"] != "standard":
            continue
        require(row["published_split"] == row["source_split"] == "test"
                and not row["is_validation"] and row["variant_type"] == "original", "Check eligibility")
        names = row["model_ids"]
        require(len(set(names)) == len(names) == len(row["cost_cny"]) == len(row["latency_ms"]), "Check order")
        pos = names.index("deepseek/deepseek-v4-flash")
        cost = Decimal(str(row["cost_cny"][pos]))
        require(cost.is_finite() and cost > 0 and row["latency_ms"][pos] > 0, "Check this request")
        current = grouped.setdefault(row["source_dataset"], {})
        require(row["query_id"] not in seen and row["source_sample_id"] not in current, "Repeated identifier")
        current[row["source_sample_id"]] = cost
        seen.add(row["query_id"])
    return {k: {"rows": len(v), "sum": str(round(sum(v.values()), 8)),
                "mean": str(round(sum(v.values()) / len(v), 8))} for k, v in sorted(grouped.items())}


def verify_costs(report):
    """Compare computed amounts to the public records for the same source and unit."""
    app = Path(__file__).resolve().parents[1] / 'public' / 'benchmark-explorer'
    script = """
        import paths from './paths.js'
        console.log(JSON.stringify(Object.values(paths).flat().filter(p => p.price)))
    """
    published = json.loads(subprocess.check_output(
        ["node", "--input-type=module", "-e", script], cwd=app))
    for key, label, currency, expected in (
        ("chinese-costs", "RobustRouteBench 2.0", "CNY", 16),
        ("routerbench", "RouterBench 0shot", "USD", 6),
    ):
        if key not in report:
            continue
        rows = [p for p in published if p["scope"][0].startswith(label + " · ")]
        require(len(rows) == expected, "Check published price count: " + label)
        require(len({p["scope"][0] for p in rows}) == expected, "Repeated cost sample")
        for row in rows:
            source = row["scope"][0].split(" · ")[1]
            computed, price = report[key][source], row["price"]
            require(price["historical"] and price["unit"] == "request" and price["currency"] == currency,
                    "Check units " + source)
            require(price["amount"] == float(computed["mean"]), "Check mean " + source)
            require(computed.get("positive", computed["rows"]) == computed["rows"], "Missing price " + source)
            require(all(f"{computed['rows']:,}" in s for s in price["note"]), "Check sample size " + source)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Optional local cache, keep outside public site")
    parser.add_argument("--usage", action="store_true",
                        help="Check pinned usage evidence (including workloads and repository terms) (requires Node.js)")
    parser.add_argument("--parquet", action="store_true", help="Read RepoBench footers (requires pyarrow)")
    parser.add_argument("--routerbench", type=Path, help="Verify RouterBench costs without unpickling")
    parser.add_argument("--chinese-costs", type=Path, help="Audit RobustRouteBench Chinese test costs (pyarrow)")
    parser.add_argument("--mmt-dir", type=Path, help="Check both local MMT-Bench validation TSVs")
    parser.add_argument("checks", nargs="*", help="Choose IDs or run all. " + ", ".join(CHECKS))
    args = parser.parse_args()
    extra = args.parquet or args.mmt_dir or args.chinese_costs or args.routerbench
    if args.usage and (args.checks or extra):
        parser.error("Run --usage separately from dataset checks")
    names = args.checks or ([] if args.usage or extra else list(CHECKS))
    if not set(names).issubset(CHECKS):
        parser.error("Unknown check. Available IDs: " + ", ".join(CHECKS))
    with tempfile.TemporaryDirectory() as tmp:
        cache = args.cache or Path(tmp)
        cache.mkdir(exist_ok=True, parents=True)
        files = Files(cache)
        report = {'usage': usage_files(files.read)} if args.usage else {}
        if args.routerbench:
            report["routerbench"] = routerbench(args.routerbench, files.sources)
        if args.chinese_costs:
            report["chinese-costs"] = chinese_costs(args.chinese_costs, files.sources)
        if args.routerbench or args.chinese_costs:
            verify_costs(report)
        if args.parquet:
            report["repobench"] = repobench(files.read)
        if args.mmt_dir:
            report["mmt-bench"] = mmt(args.mmt_dir, files.sources)
        for name in names:
            report[name] = CHECKS[name](files.read)
        print(json.dumps({"checks": report, "sources": files.sources}, indent=2))


if __name__ == "__main__":
    main()
