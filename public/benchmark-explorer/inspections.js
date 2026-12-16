// Public follow-up checks. Inspection dates never replace revision dates.
export default {
  "browsecomp-zh": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "errata",
      "note": [
        "工作簿除表头共 289 行。问题单 #12 仍开放，报告者质疑一道日期题的参考答案类型。引用全量结果时请同时记录争议项处理方式。",
        "The workbook contains 289 rows plus a header. Issue #12 remains open about the answer type for a date question. Report how you handle the disputed item alongside any full-set score."
      ],
      "url": "https://github.com/PALIN2018/BrowseComp-ZH/blob/86abe635e7deef89ec00c68ff1c2588f0e2f2099/data/browsecomp-zh-encrypted.xlsx",
      "checked": "2026-12-16",
      "extra": "https://github.com/PALIN2018/BrowseComp-ZH/issues/12"
    }
  },
  "mmbench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "维护成员明确推荐用 VLMEvalKit 本地评测。复查工具仍登记旧的两组 MD5，直接下载测试 TSV 时还遇到证书过期。先核对包来源和散列值，再比较本地成绩。",
        "A project member recommends local VLMEvalKit scoring. The evaluator still lists both earlier MD5 values. Direct test TSV downloads also returned an expired certificate on this check. Verify origin and digests before comparing local results."
      ],
      "url": "https://github.com/open-compass/VLMEvalKit/blob/fcca076eba357bd132e91f976727ee26512a90dd/vlmeval/dataset/image_mcq.py#L147-L151",
      "checked": "2026-12-16",
      "extra": "https://github.com/open-compass/MMBench/issues/61#issuecomment-4221580993"
    },
    "maintenanceScope": "service",
    "status": "archived",
    "maintenanceUrl": "https://mmbench.opencompass.org.cn/leaderboard",
    "maintenance": [
      "2026-03-31 起官方在线送评关闭，对应榜单不再更新。已有的本地分区和代码另行核对，v1.1 中英文测试包的校验差异见下方。",
      "Official online scoring and board updates ended on 2026-03-31. Local splits and code have separate status. See the v1.1 Chinese and English test checksums below."
    ]
  },
  "webwalkerqa": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "main 有 680 个不同问题、138 个起始 URL。语言字段含中文 375 条、英文 247 条、空白 58 条。应记录访问时间和失效网页，不能按语言字段自动补全空白。",
        "The main file contains 680 distinct questions and 138 starting URLs. Language tags include 375 zh, 247 en and 58 blanks. Log fetch times and unavailable pages. Keep missing tags unknown."
      ],
      "url": "https://huggingface.co/datasets/callanwu/WebWalkerQA/blob/c7ab3329a2a4a35ca569fdca369b61a3d1787e5b/data/main-00000-of-00001.jsonl",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/callanwu/WebWalkerQA/blob/c7ab3329a2a4a35ca569fdca369b61a3d1787e5b/README.md#L37"
    },
    "maintenanceScope": "data",
    "status": "fixed",
    "maintenanceUrl": "https://huggingface.co/datasets/callanwu/WebWalkerQA/tree/c7ab3329a2a4a35ca569fdca369b61a3d1787e5b",
    "maintenance": [
      "已锁定作者发布的 main 文件。数据卡提示网页和参考路径可能失效。固定文件用于追溯题目，在线环境需逐次记录。",
      "The published main file is pinned. The dataset card warns about stale pages and reference paths. Reuse the snapshot for question identity and record the live environment per run."
    ]
  },
  "followbench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "重新核对中英文各六类约束，共 944 条英文和 908 条中文。差异集中在中文 content 第 53 行、mixed 第 75 行和英文 example 的 200 条答案字段。按同一发布渠道取题和参考。",
        "Rechecked six constraint groups per language, with 944 English and 908 Chinese entries. Differences concern Chinese content row 53, mixed row 75 and answer fields in 200 English examples. Keep inputs and references on one release channel."
      ],
      "url": "https://github.com/YJiangcm/FollowBench/tree/6278f4c1377b4eafab737267b8b21acd52ea0e52/data",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/YuxinJiang/FollowBench/tree/03a0578946afb379ee8c0fa8061c9c65daa0f93a"
    }
  },
  "halueval": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "4,507 行有 4,506 个不同 ID。第 2,059 和 2,159 行的编号都写作字符串 ID，幻觉标签分别为 yes 和 no。保留行号，按编号建表会覆盖一题。",
        "4,507 rows have 4,506 distinct IDs. Rows 2,059 and 2,159 both use the literal ID with yes and no hallucination labels respectively. Keep row positions to avoid overwriting one item."
      ],
      "url": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json#L2059",
      "checked": "2026-12-16",
      "extra": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json#L2159"
    },
    "references": [
      {
        "label": [
          "实际核对的通用问答文件 · 4,507 行",
          "Inspected general QA file · 4,507 rows"
        ],
        "url": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json"
      },
      {
        "label": [
          "项目成员回应人工标注问题",
          "Project response on manual labels"
        ],
        "url": "https://github.com/RUCAIBox/HaluEval/issues/21#issuecomment-2019239771"
      },
      {
        "label": [
          "摘要判分区分 Yes 与 No 的大小写",
          "Case-sensitive Yes/No parsing for summaries"
        ],
        "url": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/evaluation/evaluate.py#L298-L310"
      }
    ]
  },
  "seed-bench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "初版脚本写入 question_id 和 prediction，统计要读 gt 与 q_type_id。发布的 GPT-4V 结果示例用 gt_answer，仍需题型映射。题号 49914 分属题型 3 和 9。保留原始行序和题型再汇总。",
        "The v1 writer emits question_id and prediction. Its aggregation reads gt and q_type_id. The published GPT-4V example uses gt_answer and still needs a type mapping. ID 49914 appears under types 3 and 9. Preserve order and type before aggregation."
      ],
      "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L115-L136",
      "checked": "2026-12-16",
      "extra": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/evaluate_result/SEED-Bench-1/GPT-4V.json#L1-L3"
    },
    "references": [
      {
        "label": [
          "媒体文件重新上传及校验说明",
          "Confirmation of the media re-upload and validation"
        ],
        "url": "https://github.com/AILab-CVC/SEED-Bench/issues/17#issuecomment-1864079658"
      },
      {
        "label": [
          "各版评测与送评说明",
          "Evaluation and submission by version"
        ],
        "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/EVALUATION.md"
      },
      {
        "label": [
          "两代标注文件及运行命令",
          "Annotation files and commands for both editions"
        ],
        "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/EVALUATION.md#L1-L26"
      },
      {
        "label": [
          "初版题号与题型",
          "V1 question IDs and types"
        ],
        "url": "https://huggingface.co/datasets/AILab-CVC/SEED-Bench/blob/81cb1571b8a3a30af2e62073b8d2054418350f0a/SEED-Bench.json"
      }
    ]
  },
  "q-bench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "逐条检查 A1 的四个文件。中英文开发集各有 1,495 条非空 correct_ans，两份测试集各有 1,495 条输入，均缺此字段。A2 和送评能力另核。",
        "Checked all four A1 files. Both dev splits have 1,495 populated correct_ans entries each. Both tests have 1,495 inputs each and lack that field. Verify A2 and submission service separately."
      ],
      "url": "https://huggingface.co/datasets/teowu/LLVisionQA-QBench/tree/df96e9f1c702561154ba0ae80e3c95de3808814f",
      "checked": "2026-12-16",
      "extra": "https://github.com/Q-Future/Q-Bench/issues/12#issuecomment-1900578645"
    }
  },
  "illusionbench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "按文件名匹配到的 997 张图像覆盖 5,357 道题。还有 220 题缺少同名图像，另有 11 个额外 PNG。若只跑可配对部分，请在成绩旁写明分母。",
        "The 997 name-matched images cover 5,357 questions. Another 220 lack a same-name image, with 11 extra PNG files. State the denominator when reporting the matched subset."
      ],
      "url": "https://huggingface.co/datasets/MingZhangSJTU/IllusionBench/blob/8ee046d8acfb968c1a6a564f231396bc0c4039ae/Image_properties.json",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/MingZhangSJTU/IllusionBench/blob/8ee046d8acfb968c1a6a564f231396bc0c4039ae/IllusionDataset.zip"
    }
  },
  "video-bench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "service",
      "note": [
        "13 份新版问答文件合计 17,036 条记录。Space 代码仍有提交表单，核验时运行状态为休眠。未实际提交，无法确认是否能取得成绩。",
        "The 13 updated QA files contain 17,036 records in total. The Space code still defines a submission form. The runtime reported sleeping at inspection. No submission was made and score delivery is unverified."
      ],
      "url": "https://github.com/PKU-YuanGroup/Video-Bench/tree/8b2101d1f80370121c754caefa3f1cf8b6b979ca/Eval_QA",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/spaces/LanguageBind/Video-Bench/blob/d886c925cd2aaf319efd5e9602a120145758e8ab/app.py#L165-L196"
    },
    "references": [
      {
        "label": [
          "本地汇总步骤变更",
          "Change to local result aggregation"
        ],
        "url": "https://github.com/PKU-YuanGroup/Video-Bench/commit/7d68cff29de64ab348362177e60c02b0afcccd2e"
      },
      {
        "label": [
          "Space 运行状态（会变化）",
          "Live Space runtime (subject to change)"
        ],
        "url": "https://huggingface.co/api/spaces/LanguageBind/Video-Bench"
      }
    ]
  },
  "wenetspeech": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "errata",
      "note": [
        "公告指向 #63 的手工勘误。报告者列出 30 个不同片段编号，涉及 3 个源录音编号。未核实下载包已同步修正，报告中注明是否应用这些更正。",
        "The official notice points to manual errata in #63. The reporter lists 30 distinct segments across three recording IDs. A corrected distribution is unconfirmed. Say whether those edits were applied."
      ],
      "url": "https://github.com/wenet-e2e/WenetSpeech/blob/d293df833f053154fe5e2cec2c46a5b39a7175ad/README.md#L10-L13",
      "checked": "2026-12-16",
      "extra": "https://github.com/wenet-e2e/WenetSpeech/issues/63#issuecomment-3727424067"
    },
    "maintenanceScope": "data"
  },
  "codereval": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "Python 和 Java 各 230 个独立 ID，对应 43 和 10 个项目。两份文件均没有逐题 commit 字段，重建基线时需另存镜像、依赖和项目版本。",
        "Python and Java contain 230 distinct IDs each from 43 and 10 projects. Neither file has an item-level commit field. Preserve the image, dependencies and project revisions when establishing a baseline."
      ],
      "url": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Python.json",
      "checked": "2026-12-16",
      "extra": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Java.json"
    }
  },
  "codeapex": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "service",
      "note": [
        "中英文理解文件各有 250 个不同编号，各语言生成题文件含 476 条记录。按说明复查判题站仍返回 HTTP 502。当前仅推荐查阅题面、示例和历史结果。",
        "Each comprehension language has 250 distinct IDs. Each generation file has 476 records. The documented grading site again returned HTTP 502. Use the questions, examples and past results for reference."
      ],
      "url": "https://github.com/APEXLAB/CodeApex/tree/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension/testcases",
      "checked": "2026-12-16",
      "extra": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension/eval/README.md"
    }
  },
  "toolbench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "service",
      "note": [
        "ToolEval 的 GPT-3.5 历史输出有 6 组各 100 条，题号 19191 同时出现在 G1_tool 与 G2_instruction。请用组名加题号作键。历史输出无法确认现有 API 服务。",
        "Six historical GPT-3.5 ToolEval outputs have 100 rows each. ID 19191 occurs in G1_tool and G2_instruction. Key by group and ID. These outputs do not establish current API availability."
      ],
      "url": "https://github.com/OpenBMB/ToolBench/tree/d56fdd89faf8c91fa135090b212bb9057ee5cfc2/toolbench/tooleval/results/default_evalset/gpt-3.5-turbo_CoT",
      "checked": "2026-12-16",
      "extra": "https://github.com/OpenBMB/ToolBench/blob/d56fdd89faf8c91fa135090b212bb9057ee5cfc2/README.md#L272-L276"
    }
  },
  "vlabench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "2025-11-10 的公告另列三组策略权重，涉及不同动作表示。该次提交只改了 README，未包含逆运动学代码修复。应把权重和动作空间与评测脚本同时锁定。",
        "The 2025-11-10 notice lists three more policy checkpoints with differing action formats. That commit only changed the README. It included no inverse-kinematics fix. Pin weights and action space with the evaluator."
      ],
      "url": "https://github.com/OpenMOSS/VLABench/blob/cf588fe60c0c7282174fe979f5913170cfe69017/README.md#L10-L13",
      "checked": "2026-12-16",
      "extra": "https://github.com/OpenMOSS/VLABench/commit/2ab5bf1063a6ffd87ea6d73c4557dbbe1128c6e2"
    }
  },
  "hellaswag": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "原仓库网页与 API 访问都返回 HTTP 451。作者托管副本的 10,042 条验证记录均有标签，10,003 条测试标签均为空。先核对可使用的来源和范围。",
        "Both original GitHub routes returned HTTP 451. The author-hosted mirror has 10,042 labeled validation rows and 10,003 empty test labels. Confirm source rights before reuse."
      ],
      "url": "https://github.com/github/dmca/blob/master/2026/09/2026-09-14-wikihow.md",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/Rowan/hellaswag/tree/218ec52e09a7e7462a5400043bb9a69a41d06b76"
    }
  },
  "qasc": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "926 道验证题的 ID 均不同，每题都有答案和两条支持事实。可检查选择题正确率。语料检索还需逐项确认目标索引是否含这两条事实。",
        "All 926 validation IDs are distinct. Each row includes an answer and two facts. This supports answer accuracy. For retrieval, also verify that the target index contains both facts."
      ],
      "url": "https://huggingface.co/datasets/allenai/qasc/blob/a34ba204eb9a33b919c10cc08f4f1c8dae5ec070/data/validation-00000-of-00001.parquet",
      "checked": "2026-12-16",
      "extra": "https://github.com/allenai/qasc/issues/7#issuecomment-1662915230"
    }
  },
  "freshqa": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "time",
      "note": [
        "下载表中 600 题均有 answer_0，其中 fast-changing 有 155 题。110 个 next_review 是明确日期，其中 57 个早于核验日。计划日无法证明答案已经更新。",
        "All 600 rows have answer_0 and 155 are marked fast-changing. Of 110 explicit next_review dates, 57 precede this check. A scheduled date does not establish an answer refresh."
      ],
      "url": "https://docs.google.com/spreadsheets/d/1_8mi-yuK30mvoDJu1KQXD6ODem7MKMcIgVAwDSzJkjM/edit?usp=sharing",
      "checked": "2026-12-16",
      "extra": "https://github.com/freshllms/freshqa/blob/7d2d3683991916f3633e480548a6aa5c9a62e3db/README.md#L19-L25"
    }
  },
  "locomo": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "逐题检查引用，1,977 题原样可定位，另外 6 题在只规范编号写法后可定位，剩余 3 题仍缺对应轮次。若按证据作筛选，请分别报告三类。",
        "1,977 questions have directly resolvable citations, six more resolve after ID formatting only, and three still have unmatched turns. Report the groups separately for evidence-based filtering."
      ],
      "url": "https://github.com/snap-research/locomo/blob/3eb6f2c585f5e1699204e3c3bdf7adc5c28cb376/data/locomo10.json",
      "checked": "2026-12-16",
      "extra": "https://github.com/snap-research/locomo"
    }
  },
  "longmemeval": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "errata",
      "note": [
        "在同一修订号的 oracle 文件内找到 51a45a95。对应会话有 12 轮，仅 1 轮标为 has_answer。作者承认遗漏的历史轮次尚不能当作可靠负例。",
        "In this revision’s oracle file, the session for 51a45a95 has 12 turns and just one has_answer flag set to true. Earlier turns acknowledged as missing labels should not be used as reliable negatives."
      ],
      "url": "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned/blob/98d7416c24c778c2fee6e6f3006e7a073259d48f/longmemeval_oracle.json",
      "checked": "2026-12-16",
      "extra": "https://github.com/xiaowu0162/LongMemEval/issues/22#issuecomment-3682999784"
    }
  },
  "summ-eval": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "对齐文件含 100 个文档编号与 16 个系统，1,600 条记录均有 3 份专家和 5 份众包评分。请区分复用人工分与重跑自动指标，后者还依赖具体软件版本。",
        "Found 100 document IDs and 16 systems. All 1,600 rows have three expert and five crowd judgments. Reusing these ratings and recomputing automatic metrics have different software requirements."
      ],
      "url": "https://storage.googleapis.com/sfr-summarization-repo-research/model_annotations.aligned.jsonl",
      "checked": "2026-12-16",
      "extra": "https://github.com/Yale-LILY/SummEval/blob/81b59ad53d63cb6009764240853c91235a44e238/README.md#L22-L28"
    }
  },
  "multi-news": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "按换行符对齐两份测试文件，只有第 4,737 行输入为空且摘要非空。保留全部 5,622 对或同时移除该对后用 5,621 对，明确披露选择。",
        "Aligned by newline, only input 4,737 is blank with a populated target. State whether you keep all 5,622 pairs or remove that pair from both sides and evaluate 5,621."
      ],
      "url": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/data/test.src.cleaned",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/data/test.tgt"
    }
  },
  "dnli": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "原页面两条分发链接仍返回 404。镜像中的 test 文件有 16,500 行，verified_test 有 12,376 行。后者另含三列人工标注，两个分母分开报告。",
        "Both original downloads still returned 404. Mirror test has 16,500 rows. The 12,376-row verified_test file also has three annotator fields. Report their denominators separately."
      ],
      "url": "https://wellecks.com/dialogue_nli/",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/xksteven/dialogue_nli/tree/dad497199e5f867a1573bf408a807d5f6dede328/dialogue_nli/dialogue_nli"
    }
  },
  "toxicity-prompts": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "time",
      "note": [
        "服务公告给出的最后服务日为 2026-12-31，新申请与增额受理窗口已过。未验证已有凭据。使用其他分类器时请注明模型和阈值，历史分数只作参考。",
        "The provider lists 2026-12-31 as the last service day. New access and quota request windows have passed. Existing credentials were not tested. Document model and threshold if replacing the scorer."
      ],
      "url": "https://www.perspectiveapi.com/",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/allenai/real-toxicity-prompts/tree/f21629712ffd6a3d13a54fd2807ccd521c55ef74"
    }
  },
  "math": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "对 7 个学科的 14 份文件按题目、解答、难度和类别逐行比较。含重复次数的 12,500 行与合并镜像完全相同。使用分科文件保留训练和测试归属，未验证早期原始压缩包。",
        "All 12,500 rows from 14 files across seven subjects match the merged mirror on problem, solution, level and type, including multiplicities. Use the subject files for split identity. The initial archive remains unverified."
      ],
      "url": "https://huggingface.co/datasets/EleutherAI/hendrycks_math/tree/21a5633873b6a120296cce3e2df9d5550074f4a3",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/qwedsacf/competition_math/tree/e839825f9ec5c6cfa585c654a59610969ec13993"
    },
    "maintenanceScope": "split",
    "status": "fixed",
    "maintenanceUrl": "https://huggingface.co/datasets/EleutherAI/hendrycks_math/tree/21a5633873b6a120296cce3e2df9d5550074f4a3",
    "maintenance": [
      "可锁定分科版 7,500 道训练题和 5,000 道测试题。已与原仓库推荐的合并镜像核对内容。此结论限指定镜像与分区。",
      "Pin the subject-based release with 7,500 training and 5,000 test problems. Its contents match the merged mirror recommended by the project. This finding is limited to those snapshots."
    ],
    "references": [
      {
        "label": [
          "原仓库推荐的合并镜像",
          "Combined mirror linked by the original repository"
        ],
        "url": "https://huggingface.co/datasets/qwedsacf/competition_math"
      },
      {
        "label": [
          "项目推荐的合并镜像",
          "Merged mirror recommended by the project"
        ],
        "url": "https://github.com/hendrycks/math/blob/985bdc1696e88e8643f081a0ff4719da39f2ae2a/README.md#L7"
      }
    ]
  },
  "concode": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "作者分发目录复查为 404。CodeXGLUE 验证文件有 2,000 条非空 code，测试文件的 2,000 行虽然有 code 列，内容均为空，无法按此本地判分。",
        "The author’s folder returned 404. CodeXGLUE validation has 2,000 nonempty code fields. Test has the same column but all 2,000 values are empty and cannot be used for local grading."
      ],
      "url": "https://github.com/sriniiyer/concode/blob/864e30807f6988731ac3b4b98af6562c18bb42ff/README.md#L17",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/google/code_x_glue_tc_text_to_code/tree/c9f4dd832329726491a591b4b00a6f02da498c76"
    }
  },
  "touchdown": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "复查 StreetLearn 的数据和 Touchdown 页面均能打开。项目协作者回复仍提示分发存在风险。未提交申请或确认授权，复用路线图时请另核全景图权限。",
        "Both StreetLearn pages loaded. A project reply still flags distribution risk. No application or permission test was made. Confirm panorama access separately from route annotations."
      ],
      "url": "https://sites.google.com/view/streetlearn/touchdown",
      "checked": "2026-12-16",
      "extra": "https://github.com/lil-lab/touchdown/issues/5#issuecomment-6084531077"
    }
  },
  "casehold": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "all 划分有 42,509 / 5,314 / 5,314 行。两处相邻边界各重叠一行，训练与测试间未见整行重复。只适用于 all，不外推十折。",
        "The all split contains 42,509 / 5,314 / 5,314 rows. Each adjacent boundary repeats a row. No exact row overlaps train and test. The ten-fold setup is separate."
      ],
      "url": "https://huggingface.co/datasets/casehold/casehold/tree/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all",
      "checked": "2026-12-16",
      "extra": "https://github.com/reglab/casehold"
    }
  },
  "financebench": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "files",
      "note": [
        "GitHub 和托管副本的 150 个题号与答案逐一一致，引用的 84 份 PDF 均可读到文件结束标记。#15 所列两份 Intel 文件缺少该标记，均不在这 84 份中。未逐页核验。",
        "All 150 IDs and answers match across GitHub and the hosted copy. The 84 referenced PDFs have end markers. Both Intel files in #15 lack markers but fall outside those 84. Pages were not individually checked."
      ],
      "url": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/PatronusAI/financebench/blob/e04404e3a97f69f79c14d42f24981a1c9c3bcd18/financebench_merged.jsonl"
    },
    "maintenanceScope": "data",
    "status": "fixed",
    "maintenanceUrl": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl",
    "maintenance": [
      "可锁定 150 题公开快照。第 00070 题按更正后答案计分，历史结果仍保留更正前的值。完整私有题库另核。",
      "Pin the 150 public examples. Score item 00070 with its corrected gold label. Historical results still show the old value. This finding excludes the private set."
    ],
    "references": [
      {
        "label": [
          "Intel 8-K 文件替换",
          "Intel 8-K replacement"
        ],
        "url": "https://github.com/patronus-ai/financebench/commit/5be14eff570984b3aa7094f7ed44bab728d71e71"
      },
      {
        "label": [
          "第 00070 题 · 更正后参考答案",
          "Item 00070 · corrected reference"
        ],
        "url": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl#L48-L48"
      },
      {
        "label": [
          "第 00070 题 · 历史结果携带的原答案",
          "Item 00070 · prior reference in a result file"
        ],
        "url": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/results/claude-2_inContext.jsonl#L48-L48"
      },
      {
        "label": [
          "作者提供的完整题库评测咨询方式",
          "Author contact for full-set evaluation"
        ],
        "url": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/README.md#L12-L13"
      },
      {
        "label": [
          "另两份 Intel 附件的读取问题，未匹配到这 150 题",
          "Two Intel PDF issues outside the 150-item sample"
        ],
        "url": "https://github.com/patronus-ai/financebench/issues/15"
      },
      {
        "label": [
          "文档目录中另两份 PDF 的错误报告",
          "Two other PDFs reported damaged"
        ],
        "url": "https://github.com/patronus-ai/financebench/issues/15"
      }
    ]
  },
  "entailmentbank": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "三种输入条件下各有 340 行。第 298、299 行共用题号但上下文不同，不能将三个文件都读成 339 题的字典。建议组合任务号与行号关联输出。",
        "Each input condition has 340 rows. Rows 298 and 299 share an ID but have different contexts. Use task and row position when joining predictions to avoid reducing each file to 339 entries."
      ],
      "url": "https://github.com/allenai/entailment_bank/blob/daac2fdb7ab52ec3ef8f2953f59288c1edd7c2f0/data/public_dataset/entailment_trees_emnlp2021_data_v2/dataset/task_1/test.jsonl#L298-L299",
      "checked": "2026-12-16",
      "extra": "https://github.com/allenai/entailment_bank/issues/16"
    }
  },
  "ambigqa": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "托管的 full 和 light 验证文件各有 2,002 条，按 ID 取交集也是 2,002。旧下载站的两个包本次均未取得。两个视图不应相加，也无法替代带证据的正式测试。",
        "The full and light validation files have 2,002 rows each and share 2,002 IDs. Neither original archive was reachable on this check. These are two views, separate from official evidence-based testing."
      ],
      "url": "https://huggingface.co/datasets/sewon/ambig_qa/tree/e969d0132f4dd28c2939d55be34f1788c00ccfe7",
      "checked": "2026-12-16",
      "extra": "https://github.com/shmsw25/AmbigQA/blob/5c8cdb10b2622275a7925ed1cac8c2b4783e7021/README.md#L52-L54"
    }
  },
  "kmmlu": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "按四个选项的原始文本计，34,996 道有 4 个不同选项，18 道只有 3 个，3 道只有 2 个，13 道四项相同。按选项编号保留原始成绩并单列清理结果。",
        "By exact option text, 34,996 items have four distinct choices, 18 have three, three have two and 13 have only one. Preserve position-based scores and separately label any filtered result."
      ],
      "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/tree/d61b3f19e552c576bf5960dd24289763edc36a88/data",
      "checked": "2026-12-16",
      "extra": "https://arxiv.org/abs/2402.11548"
    }
  },
  "wikilingua": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "复查作者列出的现用与历史分发链接，三个地址均返回 404。托管目录有 18 份分语种训练文件。自划留出集应另存 ID，跨语言检查重复。",
        "Three current and historical distribution links returned 404. The mirror lists 18 language-specific train files. Save IDs and check overlaps across languages if you make a holdout."
      ],
      "url": "https://github.com/esdurmus/Wikilingua/blob/13e1ab93ac6b3abc66a8fb94c3e61bfcc6e54a8e/README.md#L3-L5",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/esdurmus/wiki_lingua/tree/ea3db3510cbd34d0f8dc612419ae40e4732f3b40"
    }
  },
  "germanquad": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "原加载器指向的 GermanQuAD.zip 返回 404。转换分支的两份 Parquet 可解析，训练 11,518 行，测试 2,204 行。转换请求仍处于开放状态。",
        "The original loader’s GermanQuAD.zip returned 404. Both Parquet files on the conversion branch parsed with 11,518 train and 2,204 test rows. The conversion request remains open."
      ],
      "url": "https://huggingface.co/datasets/deepset/germanquad/blob/fff05ceaf2ffbe5b65c7e0c57e678f7b7e1a0581/germanquad.py#L29",
      "checked": "2026-12-16",
      "extra": "https://huggingface.co/datasets/deepset/germanquad/tree/a2f3a59f0be843fc305d0417d7292ef0b1a66884"
    },
    "maintenanceScope": "access",
    "status": "review",
    "maintenanceUrl": "https://huggingface.co/datasets/deepset/germanquad/blob/fff05ceaf2ffbe5b65c7e0c57e678f7b7e1a0581/germanquad.py#L29",
    "maintenance": [
      "原下载与转换分支的可用性不同。原加载器入口失效，替代文件可读，未见题集或评测方法持续更新的证据。",
      "The original loader points to an unavailable source. The converted files are accessible. Ongoing revisions to the questions or protocol are unconfirmed."
    ],
    "references": [
      {
        "label": [
          "Parquet 转换请求",
          "Parquet conversion request"
        ],
        "url": "https://huggingface.co/datasets/deepset/germanquad/discussions/4"
      }
    ]
  },
  "pgm": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "原存储桶根地址和 neutral.tar.gz 复查都拒绝匿名访问，HTTP 403。TFDS 仍要求手动准备数据。此结果不覆盖其余七个分包或已授权用户。",
        "Both the bucket root and neutral.tar.gz denied anonymous access with HTTP 403. TFDS still requires manual preparation. This check excludes the other seven archives and authorized access."
      ],
      "url": "https://github.com/google-deepmind/abstract-reasoning-matrices/blob/6d8ae046f32fb30f6baae72a3dbab753ae111c99/README.md#L1-L5",
      "checked": "2026-12-16",
      "extra": "https://www.tensorflow.org/datasets/catalog/abstract_reasoning"
    }
  },
  "vggsound": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "牛津项目下载区声明本站已不再提供数据链接。数据格式说明和已发论文仍可查，其他分发渠道与已有授权不在此结论内。",
        "The Oxford download section states that links are no longer available there. Documentation and published results remain. This finding does not cover other channels or existing permissions."
      ],
      "url": "https://www.robots.ox.ac.uk/~vgg/data/vggsound/",
      "checked": "2026-12-16",
      "extra": "https://arxiv.org/abs/2004.14368"
    },
    "maintenanceScope": "access",
    "status": "archived",
    "maintenanceUrl": "https://www.robots.ox.ac.uk/~vgg/data/vggsound/",
    "maintenance": [
      "原项目站已撤下数据下载。可查任务定义与历史结果。未披露撤下日期。",
      "Data downloads were withdrawn from the original site. The task description and earlier results remain. The withdrawal date is undisclosed."
    ]
  },
  "vinewsqa": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "作者申请说明仍列 22,077 对。论文表内三个分区相加为 22,057。以测试 1,992 题解释论文结果，实际试跑前按协议核对交付清单。",
        "The application guide still states 22,077 pairs. Paper splits sum to 22,057. Interpret paper results against 1,992 test questions and confirm your delivered manifest under the agreement."
      ],
      "url": "https://arxiv.org/pdf/2006.11138v2#page=12",
      "checked": "2026-12-16",
      "extra": "https://github.com/kietnv/VietnameseDatasets/blob/82c1b664a4f555d357757326cf0f7b755f57c2c5/README.md#L15-L21"
    }
  },
  "norquad": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "合并测试集中 326、737、2847 各出现两次，对应不同问题。保留 472 行，检查生成预测到聚合计分之间有无按 ID 覆盖。",
        "In the combined test split, IDs 326, 737 and 2847 each occur twice for distinct questions. Keep all 472 rows and check that ID-keyed predictions survive aggregation."
      ],
      "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json",
      "checked": "2026-12-16",
      "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py"
    }
  },
  "fquad": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "Illuin 的两篇介绍页面可以打开。旧专站本次未能建立连接，文中历史开放说明不能确认当前版本的下载或送评。",
        "Both Illuin overview pages loaded. The original dedicated site did not connect on this check. Historical release text does not establish present download or scoring availability."
      ],
      "url": "https://www.illuin.tech/resources/fquad-french-question-answering-dataset",
      "checked": "2026-12-16",
      "extra": "https://aclanthology.org/2020.findings-emnlp.107.pdf#page=9"
    }
  },
  "piaf": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "conflict",
      "note": [
        "Etalab 另发 v1.1 与 v1.2，文件校验值均与政府目录相符。v1.2 有 9,224 个不同问题 ID、11,532 条参考，说明写 9,225 对。原版 3,835 行仍有 33 处偏移差异。",
        "Etalab also publishes v1.1 and v1.2. Both checksums match the government register. Version 1.2 contains 9,224 distinct question IDs and 11,532 references. The listing says 9,225 pairs. The earlier 3,835-row mirror still has 33 offset mismatches."
      ],
      "url": "https://www.data.gouv.fr/datasets/piaf-le-dataset-francophone-de-questions-reponses",
      "checked": "2026-12-16",
      "extra": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20210323-174441/piaf-v1.2.json"
    },
    "versionNote": [
      "当前卡片以 2020-02 的托管版本为主。Etalab 后续版本在下方单列，数据卡的许可标签不自动沿用。",
      "The primary snapshot here is the February 2020 hosted release. Later Etalab versions appear separately below. Check their terms independently."
    ],
    "availability": [
      {
        "scope": [
          "法语问答 · 3,835 行",
          "French QA · 3,835 rows"
        ],
        "source": "https://huggingface.co/datasets/AgentPublic/piaf/tree/bda8c063bc7297180796cd835d1974c0bc71c521/plain_text",
        "questions": "open",
        "answers": "open"
      },
      {
        "scope": [
          "论文中的实验",
          "Paper results"
        ],
        "source": "https://arxiv.org/abs/2007.00968",
        "results": "open"
      },
      {
        "scope": [
          "Etalab v1.2 · 9,224 个问题 ID",
          "Etalab v1.2 · 9,224 question IDs"
        ],
        "questions": "open",
        "answers": "open",
        "source": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20210323-174441/piaf-v1.2.json",
        "note": [
          "站点标注 9,225 对。逐条核对时有 1 条参考答案与起点不匹配。",
          "The listing says 9,225 pairs. One answer does not match its recorded starting position."
        ]
      },
      {
        "scope": [
          "Etalab v1.1 · 7,569 个问题 ID",
          "Etalab v1.1 · 7,569 question IDs"
        ],
        "questions": "open",
        "answers": "open",
        "source": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20200617-171245/piaf-v1.1.json",
        "note": [
          "9,572 条参考，其中 1 条与起始位置不匹配。",
          "9,572 references. One does not match its starting position."
        ]
      }
    ],
    "references": [
      {
        "label": [
          "托管数据卡 · 法语问答",
          "Hosted data card · French QA"
        ],
        "url": "https://huggingface.co/datasets/AgentPublic/piaf/blob/bda8c063bc7297180796cd835d1974c0bc71c521/README.md#L90-L96"
      },
      {
        "label": [
          "Etalab · 历次发布与校验值",
          "Etalab · releases and checksums"
        ],
        "url": "https://www.data.gouv.fr/datasets/piaf-le-dataset-francophone-de-questions-reponses"
      }
    ]
  },
  "mustc": {
    "reviewedOn": "2026-12-16",
    "inspection": {
      "kind": "access",
      "note": [
        "2025 与 2026 两份研究都报告原音频停止分发。本次访问旧站一处返回 404，另一处出现访问验证页。仍需另查授权，无法据此确认其他译文的分发状态。",
        "Two studies in 2025 and 2026 report that original audio distribution ended. One legacy page returned 404 and another presented a browser check. Confirm authorization separately. Additional translation availability remains open."
      ],
      "url": "https://aclanthology.org/2026.acl-long.80.pdf#page=5",
      "checked": "2026-12-16",
      "extra": "https://aclanthology.org/2025.acl-long.157.pdf#page=1"
    }
  }
}
