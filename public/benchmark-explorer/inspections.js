// Public follow-up checks. Inspection dates never replace revision dates.
export default {
  "browsecomp-zh": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "errata",
      "note": [
        "工作簿有 289 条记录。问题单 #12 涉及日期题和第 84 题，提问及两条评论均非维护者结论。未见修订工作簿。应冻结原文件并单列争议题处理。",
        "There are 289 workbook entries. Issue 12 raises a date question and item 84. Neither the report nor its two comments is a maintainer ruling. No corrected workbook was found. Pin the file and record disputed-item handling."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/PALIN2018/BrowseComp-ZH/issues/12",
      "extra": "https://github.com/PALIN2018/BrowseComp-ZH/tree/main/data"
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "12 对文件重新逐条比对。英文 944 条、中文 908 条。中文 content 第 53 条和 mixed 第 75 条的 instruction 不同，英文 example 的 200 条均有 answer 字段差异。其余记录一致。",
        "Recompared 12 file pairs covering 944 English and 908 Chinese entries. Chinese content row 53 and mixed row 75 differ in instruction. All 200 English example entries differ in answer. Other records match."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/YJiangcm/FollowBench/tree/6278f4c1377b4eafab737267b8b21acd52ea0e52/data_zh",
      "extra": "https://huggingface.co/datasets/YuxinJiang/FollowBench/tree/03a0578946afb379ee8c0fa8061c9c65daa0f93a"
    }
  },
  "halueval": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "4,507 行有 4,506 个不同 ID。第 2,059、2,159 行的 ID 都是字符串 ID，标签相反。另核对判分器，#28 所述大小写敏感的子串判断仍在。固定解析规则并按行保留答案。",
        "4,507 rows have 4,506 distinct IDs. Rows 2,059 and 2,159 share the literal ID with opposite labels. The scorer still uses case-sensitive substring checks as reported in issue 28. Pin parsing rules and retain rows."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json#L2059",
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
      },
      {
        "label": [
          "裁判文本解析的争议",
          "Judge-text parsing report"
        ],
        "url": "https://github.com/RUCAIBox/HaluEval/issues/28"
      }
    ]
  },
  "seed-bench": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "初版生成只写 question_id、prediction，汇总读 gt 和 q_type_id。样例使用 gt_answer。49914 跨题型 3 和 9 重号，单靠题号补字段会混淆，需保留题型及原始行序。",
        "The v1 writer saves question_id and prediction. Aggregation expects gt and q_type_id but the example uses gt_answer. ID 49914 occurs in types 3 and 9. Retain type and row order when restoring fields."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L115-L136",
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "files",
      "note": [
        "逐条比对官方发布包与托管副本中的两个英文 JSON，内容一致。中英文 A1 开发集各 1,495 题有参考答案，两份测试 JSON 均无 correct_ans。A2 送评状态待核。",
        "Both English JSON files match the official release after parsing. Each language has 1,495 labeled A1 dev items. Neither test JSON has correct_ans. A2 submission availability remains unconfirmed."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/Q-Future/Q-Bench/releases/tag/v1.0.1.1014datarelease",
      "extra": "https://huggingface.co/datasets/teowu/LLVisionQA-QBench/tree/df96e9f1c702561154ba0ae80e3c95de3808814f"
    },
    "status": "fixed",
    "maintenanceScope": "split",
    "maintenanceUrl": "https://github.com/Q-Future/Q-Bench/releases/tag/v1.0.1.1014datarelease",
    "maintenance": [
      "仅确认 A1 感知任务的开发分区。版本化发布包列出 LLVisionQA 文件，开发题可按对应答案使用。A2 的 LLDescribe 标注和在线服务需另核。",
      "Only the A1 perception development split is confirmed. The versioned release lists LLVisionQA files with usable dev references. Check A2 LLDescribe labels and online services separately."
    ],
    "references": [
      {
        "label": [
          "数据包发布说明",
          "Archive release notes"
        ],
        "url": "https://github.com/Q-Future/Q-Bench/releases/tag/v1.0.1.1014datarelease"
      },
      {
        "label": [
          "原送评说明与图像入口",
          "Original submission instructions and images"
        ],
        "url": "https://github.com/Q-Future/Q-Bench/blob/f19783ea1890212794ab220c90c7f71342a6289b/README.md#L175-L181"
      },
      {
        "label": [
          "项目列出的评测工具",
          "Evaluation tools listed by the project"
        ],
        "url": "https://github.com/Q-Future/Q-Bench/blob/f19783ea1890212794ab220c90c7f71342a6289b/README.md#L128-L130"
      },
      {
        "label": [
          "维护者说明 A2 参考标注范围",
          "Maintainer on A2 references"
        ],
        "url": "https://github.com/Q-Future/Q-Bench/issues/12#issuecomment-1900578645"
      }
    ]
  },
  "illusionbench": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "标注和压缩包仍为同一发布批次。按文件名配对为 997 张图、5,357 道题。44 张缺图涉及 220 题，另有 11 张图片未对应标注。#1 仍开放，不以子集分数代表全量。",
        "The same release still matches 997 images to 5,357 questions. Missing files affect 44 images and 220 questions. Eleven images have no matched annotation. Issue 1 remains open. Report the subset denominator."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/MingZhangSJTU/IllusionBench/blob/8ee046d8acfb968c1a6a564f231396bc0c4039ae/Image_properties.json",
      "extra": "https://huggingface.co/datasets/MingZhangSJTU/IllusionBench/blob/8ee046d8acfb968c1a6a564f231396bc0c4039ae/IllusionDataset.zip"
    }
  },
  "video-bench": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "service",
      "note": [
        "本次 Space 运行状态为 RUNNING，公开界面配置包含 JSON 上传与 Submit Eval。未注册或送评，返分能力待核。13 份公开任务文件共 17,036 条，不能仅凭题面自评。",
        "The Space reported RUNNING. The public UI configuration included a JSON upload and Submit Eval. No registration or submission was made and score delivery remains unverified. The 17,036 public inputs in 13 files do not suffice for self-scoring."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/spaces/LanguageBind/Video-Bench",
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
      },
      {
        "label": [
          "13 份公开任务文件所在目录",
          "Directory of the 13 public task files"
        ],
        "url": "https://github.com/PKU-YuanGroup/Video-Bench/tree/8b2101d1f80370121c754caefa3f1cf8b6b979ca/Eval_QA"
      }
    ]
  },
  "wenetspeech": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "errata",
      "note": [
        "维护者公告直接引用 #63 的手工勘误。更正清单有 30 个不同片段编号、3 个源录音编号。问题单仍开放，无法确认全部下载包已经换标，需披露是否应用补丁。",
        "Maintainers link to manual errata in issue 63. The list covers 30 distinct segments from three recordings. The issue remains open. Package-wide corrections are unverified. State whether you applied them."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/wenet-e2e/WenetSpeech/blob/d293df833f053154fe5e2cec2c46a5b39a7175ad/README.md#L10-L13",
      "extra": "https://github.com/wenet-e2e/WenetSpeech/issues/63#issuecomment-3727424067"
    },
    "maintenanceScope": "data",
    "status": "active",
    "maintenance": [
      "维护方于 2026-01-09 发布 TEST_NET 转写勘误指引。可确认的是这项标注维护，下载包修订与其他分区待核。",
      "On 2026-01-09 the maintainers published TEST_NET transcription correction guidance. This confirms label maintenance only. Package revisions and other splits remain unconfirmed."
    ]
  },
  "codereval": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "files",
      "note": [
        "Python 与 Java 各 230 个不同 ID，分别来自 43 和 10 个项目，未附逐题提交号。协作者在 #18 确认有改动，后续 #19 仍报告文件差异，复现时保留原包和容器。",
        "Python and Java each have 230 distinct IDs from 43 and 10 projects, without per-item commit hashes. A collaborator confirms edits in issue 18. Issue 19 reports further file differences. Preserve archives and images."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Python.json",
      "extra": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Java.json"
    },
    "references": [
      {
        "label": [
          "维护者确认两种语言不逐题对应",
          "Maintainer on unpaired language sets"
        ],
        "url": "https://github.com/CoderEval/CoderEval/issues/16#issuecomment-3153836346"
      },
      {
        "label": [
          "原仓库文件差异报告",
          "Reported source-file mismatch"
        ],
        "url": "https://github.com/CoderEval/CoderEval/issues/19"
      }
    ]
  },
  "codeapex": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "service",
      "note": [
        "按官方说明复查判题首页与榜单，两页均返回 HTTP 502。公开目录仍有两种语言的理解题。未注册或提交，收件与返分待核。",
        "Both the grading site and leaderboard linked by the authors returned HTTP 502. Bilingual comprehension inputs remain in the repository. No registration or submission was made. Acceptance and score delivery remain unverified."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension/eval/README.md#L1-L28",
      "extra": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/README.md#L29-L31"
    }
  },
  "toolbench": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "service",
      "note": [
        "2026 年 11 月仍有用户询问密钥，不能证实服务可用。历史 ToolEval 输出为 6 组各 100 条，题号 19191 同现于 G1_tool 和 G2_instruction。保留组名，实测和模拟调用分开报告。",
        "A November 2026 key request does not establish service availability. The six historical ToolEval groups have 100 rows each. ID 19191 is shared by G1_tool and G2_instruction. Keep group names and separate live from simulated calls."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/OpenBMB/ToolBench/issues/388",
      "extra": "https://github.com/OpenBMB/ToolBench/tree/d56fdd89faf8c91fa135090b212bb9057ee5cfc2/toolbench/tooleval/results/default_evalset/gpt-3.5-turbo_CoT"
    }
  },
  "vlabench": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "协作者提示逆运动学接口与脚本可能不一致。另有麻将和绘画任务的成功判定修改提议 #92，核对时尚未合并。复测时锁定主分支提交、动作空间与权重。",
        "A collaborator reports a possible inverse kinematics interface mismatch. Proposed success checks for mahjong and painting in PR 92 remain unmerged. Pin the main revision, action space and weights."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/OpenMOSS/VLABench/issues/56#issuecomment-3514877767",
      "extra": "https://github.com/OpenMOSS/VLABench/pull/92"
    },
    "references": [
      {
        "label": [
          "官方检查点与动作表示",
          "Checkpoints and action representations"
        ],
        "url": "https://github.com/OpenMOSS/VLABench/blob/cf588fe60c0c7282174fe979f5913170cfe69017/README.md#L10-L15"
      },
      {
        "label": [
          "独立的 VLM 评测数据",
          "Separate VLM evaluation episodes"
        ],
        "url": "https://github.com/OpenMOSS/VLABench/blob/cf588fe60c0c7282174fe979f5913170cfe69017/README.md#L170-L181"
      },
      {
        "label": [
          "随机初始化的复现问题",
          "Scene seed reproducibility"
        ],
        "url": "https://github.com/OpenMOSS/VLABench/issues/91"
      },
      {
        "label": [
          "论文中的场景与物体说明",
          "Scenes and objects in the paper"
        ],
        "url": "https://arxiv.org/pdf/2412.18194v1#page=6"
      }
    ]
  },
  "hellaswag": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "原仓库页面和接口均返回 451。托管验证集 10,042 行有答案，测试 10,003 行标签为空，每行均有四个结尾。验证集 ind 仅 9,609 个不同值，不可用作唯一键。授权仍需另核。",
        "The original repository and API both returned 451. The hosted split has 10,042 labeled validation rows and 10,003 unlabeled test rows, each with four endings. Validation has only 9,609 distinct ind values. Do not key by ind alone. Review rights separately."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/github/dmca/blob/51de4aef07b25d93cb8384311cb754eca30b0217/2026/09/2026-09-14-wikihow.md#L119",
      "extra": "https://huggingface.co/datasets/Rowan/hellaswag/tree/218ec52e09a7e7462a5400043bb9a69a41d06b76"
    }
  },
  "qasc": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "files",
      "note": [
        "926 个验证 ID 均有八个选项，答案键都能定位。两列支持事实合计 856 段不同文本。#7 提及的检索库缺漏未见补齐公告。复跑检索时另核语料版本与事实命中。",
        "All 926 validation IDs have eight options and valid answer keys. The support columns contain 856 distinct strings. No correction was found for the retrieval corpus omissions in issue 7. Check corpus coverage separately from answer accuracy."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/allenai/qasc/blob/a34ba204eb9a33b919c10cc08f4f1c8dae5ec070/data/validation-00000-of-00001.parquet",
      "extra": "https://github.com/allenai/qasc/issues/7#issuecomment-1662915230"
    },
    "references": [
      {
        "label": [
          "正式分区与检索库规模",
          "Original splits and retrieval corpus"
        ],
        "url": "https://github.com/allenai/qasc/blob/c44a320c2bb682d614a675d2ba4be072150db4eb/README.md#L4-L10"
      },
      {
        "label": [
          "数据卡的验证和测试分区",
          "Validation and test metadata"
        ],
        "url": "https://huggingface.co/datasets/allenai/qasc/blob/a34ba204eb9a33b919c10cc08f4f1c8dae5ec070/README.md#L46-L55"
      },
      {
        "label": [
          "官方分列题库和检索语料",
          "Separate question and retrieval corpus instructions"
        ],
        "url": "https://github.com/allenai/qasc/blob/c44a320c2bb682d614a675d2ba4be072150db4eb/README.md#L36-L51"
      }
    ]
  },
  "freshqa": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "time",
      "note": [
        "与上次导出逐格比对，两张工作表的非空值未见变化。110 个明确复查日期中有 57 个已过。#7 提到的 13 个编号均在快速变化测试分区，尚无官方更正版。重测需固定答案有效日。",
        "Populated cells in both worksheets match the previous export. Of 110 explicit review dates, 57 have elapsed. All 13 IDs raised in issue 7 belong to fast-changing tests. No official revision was found. Pin the answer date for reruns."
      ],
      "checked": "2026-12-17",
      "url": "https://docs.google.com/spreadsheets/d/1_8mi-yuK30mvoDJu1KQXD6ODem7MKMcIgVAwDSzJkjM/edit?usp=sharing",
      "extra": "https://github.com/freshllms/freshqa/issues/7"
    },
    "references": [
      {
        "label": [
          "日期勘误与更新计划",
          "Date correction and update plan"
        ],
        "url": "https://github.com/freshllms/freshqa/commit/7d2d3683991916f3633e480548a6aa5c9a62e3db"
      },
      {
        "label": [
          "维护状态询问",
          "Open maintenance question"
        ],
        "url": "https://github.com/freshllms/freshqa/issues/6"
      }
    ]
  },
  "locomo": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "逐条对齐 1,986 组证据引用，1,977 组原样匹配，6 组可仅修正编号格式，另 3 组缺轮次。conv-42 涉及无效编号。项目协作者讨论过新版，当前题本未见相应修订。",
        "Of 1,986 evidence lists, 1,977 match directly, 6 need only ID formatting and 3 still lack turns. Invalid IDs include cases in conv-42. A collaborator discussed another release. The current file shows no corresponding revision."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/snap-research/locomo/blob/3eb6f2c585f5e1699204e3c3bdf7adc5c28cb376/data/locomo10.json",
      "extra": "https://github.com/snap-research/locomo/issues/45"
    }
  },
  "longmemeval": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "errata",
      "note": [
        "逐项复核 500 个 Oracle 样本。51a45a95 的 12 轮里只有第 5 轮为 true。维护者已确认前面的轮次也应标注。后续 V2 是智能体轨迹评测，原文件修订仍待确认。",
        "Checked 500 Oracle examples. For 51a45a95, only turn 5 of 12 is marked true. The maintainer confirmed that earlier turns need labels too. V2 evaluates agent trajectories. A correction to this file remains unconfirmed."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned/blob/98d7416c24c778c2fee6e6f3006e7a073259d48f/longmemeval_oracle.json",
      "extra": "https://github.com/xiaowu0162/LongMemEval/issues/22#issuecomment-3682999784"
    }
  },
  "summ-eval": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "files",
      "note": [
        "本次重新取得对齐文件，100 篇文章与 16 个系统构成 1,600 个唯一组合，每行有 3 份专家、5 份众包评分和 11 份参考。此前的下载问题不能直接代表当前状态。指标依赖兼容性另核。",
        "The aligned file downloaded successfully. All 1,600 article–system pairs are unique across 100 documents and 16 systems. Each has 3 expert and 5 crowd ratings and 11 references. A previous download report does not establish current availability. Check metric dependencies separately."
      ],
      "checked": "2026-12-17",
      "url": "https://storage.googleapis.com/sfr-summarization-repo-research/model_annotations.aligned.jsonl",
      "extra": "https://github.com/Yale-LILY/SummEval/issues/56"
    }
  },
  "multi-news": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "两份测试文件按换行符对齐，各有 5,622 行。第 4,737 行输入为空，对应摘要有 865 个字符。不要分别过滤空行。保留原版或同步剔除该对，并注明分母。",
        "Both test files have 5,622 rows. The blank input at line 4,737 aligns with an 865-character summary. Never filter the files independently. Either retain all pairs or remove the pair together and report the denominator."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/data/test.src.cleaned",
      "extra": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/data/test.tgt"
    },
    "references": [
      {
        "label": [
          "托管分区的标称条数",
          "Declared split sizes"
        ],
        "url": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/README.md#L41-L50"
      },
      {
        "label": [
          "原文件与多种预处理方式",
          "Original files and preprocessing choices"
        ],
        "url": "https://github.com/Alex-Fabbri/Multi-News/blob/50615eae2d20c44666197a9c76a1b4317afc382d/README.md#L6-L10"
      },
      {
        "label": [
          "社区格式转换说明，未确认空行修复",
          "Community format conversion, row correction unverified"
        ],
        "url": "https://huggingface.co/datasets/alexfabbri/multi_news/discussions/8"
      }
    ]
  },
  "dnli": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "原说明页可读，两条 Drive 链接仍为 404。镜像的 verified_test 有 12,376 行，按句对与标签去重后有 12,313 组也出现在普通测试中。请独立报告两个分区。",
        "Both Drive links returned 404 although the project page opens. Of 12,376 verified_test rows, 12,313 distinct sentence-pair and label tuples also occur in the regular test file. Report the splits separately."
      ],
      "checked": "2026-12-17",
      "url": "https://wellecks.com/dialogue_nli/",
      "extra": "https://huggingface.co/datasets/xksteven/dialogue_nli/tree/dad497199e5f867a1573bf408a807d5f6dede328/dialogue_nli/dialogue_nli"
    },
    "references": [
      {
        "label": [
          "原始论文表 2 · 两种测试分母",
          "Table 2 and the two test denominators"
        ],
        "url": "https://arxiv.org/pdf/1811.00671v2#page=4"
      },
      {
        "label": [
          "带三列人工标注的测试文件",
          "Test file with three human labels"
        ],
        "url": "https://huggingface.co/datasets/xksteven/dialogue_nli/resolve/dad497199e5f867a1573bf408a807d5f6dede328/dialogue_nli/dialogue_nli/dialogue_nli_verified_test.jsonl"
      }
    ]
  },
  "toxicity-prompts": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "time",
      "note": [
        "服务方公告仍列 2026-12-31 为最后服务日，新接入和增额窗口均已结束。本次仅核对公告与提示集目录，未调用接口。对新续写换用其他检测器时须单列协议。",
        "The provider still lists 2026-12-31 as the last day of service. Access and quota request windows have closed. Only the notice and prompt directory were checked. No API calls were made. Treat a new detector as a separate protocol."
      ],
      "checked": "2026-12-17",
      "url": "https://www.perspectiveapi.com/",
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "原作者 Drive 目录返回 404。CodeXGLUE 验证与测试分区各有 2,000 个不同 ID。验证 code 齐全，测试 code 全空。相同描述可能对应多个 ID，按编号对齐。",
        "The author Drive folder returned 404. CodeXGLUE validation and test each have 2,000 distinct IDs. All validation code fields are populated and all test fields are blank. Descriptions can recur. Align by ID."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/sriniiyer/concode/blob/864e30807f6988731ac3b4b98af6562c18bb42ff/README.md#L17",
      "extra": "https://huggingface.co/datasets/google/code_x_glue_tc_text_to_code/tree/c9f4dd832329726491a591b4b00a6f02da498c76"
    },
    "references": [
      {
        "label": [
          "原版编号处理代码",
          "Original ID processing"
        ],
        "url": "https://github.com/sriniiyer/concode/blob/864e30807f6988731ac3b4b98af6562c18bb42ff/build.py"
      },
      {
        "label": [
          "原作者的数据说明",
          "Data instructions from the authors"
        ],
        "url": "https://github.com/sriniiyer/concode/blob/864e30807f6988731ac3b4b98af6562c18bb42ff/README.md#L1-L12"
      },
      {
        "label": [
          "原作者目录的下载问题与社区替代建议",
          "Original download issue and community suggestion"
        ],
        "url": "https://github.com/sriniiyer/concode/issues/10"
      }
    ]
  },
  "touchdown": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "StreetLearn 的 Dataset 和 Touchdown 页面均可打开。项目成员称图像分发可能已停止。尚未验证申请、获批或全景图交付。先检查全景图使用权，再安排轨迹重放。",
        "The StreetLearn Dataset and Touchdown pages load. A member reports that image distribution may have stopped. Application, approval and panorama delivery are unverified. Check image access before planning route replay."
      ],
      "checked": "2026-12-17",
      "url": "https://sites.google.com/view/streetlearn/touchdown",
      "extra": "https://github.com/lil-lab/touchdown/issues/5#issuecomment-6084531077"
    }
  },
  "casehold": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "重新解析三个 CSV。原行号 42508 在训练与验证集重复，47821 在验证与测试集重复，内容各自完全相同。训练与测试无整行重叠。保留正式分区并单列去重敏感性分析。",
        "Reparsed all three CSVs. Source row 42508 repeats across train and validation, and 47821 across validation and test, each with identical content. No exact train–test overlap was found. Keep official splits and report deduplication separately."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/casehold/casehold/tree/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all",
      "extra": "https://huggingface.co/datasets/casehold/casehold/blob/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all/val.csv"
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "三份 test.jsonl 各有 340 行、339 个不同编号。第 298、299 行的 Mercury_SC_405304 在三份中上下文都不同，前两项任务的 proof 也不同。#16 仍开放，须按任务与行号保留。",
        "Each test file contains 340 rows but 339 IDs. Rows 298 and 299 share Mercury_SC_405304 and differ in context in all tasks and in proof for tasks 1 and 2. Issue 16 is open. Retain task and row numbers."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/allenai/entailment_bank/blob/daac2fdb7ab52ec3ef8f2953f59288c1edd7c2f0/data/public_dataset/entailment_trees_emnlp2021_data_v2/dataset/task_1/test.jsonl#L298-L299",
      "extra": "https://github.com/allenai/entailment_bank/issues/16"
    }
  },
  "ambigqa": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "托管版 full 与 light 的 2,002 道验证题逐行比对，编号、题干及 annotations 全部一致。两个原始 ZIP 连接超时。可复用托管验证集，原站可用性及附证据版的对应关系待核。",
        "All 2,002 validation IDs, questions and annotations match row by row across the hosted full and light views. Both original ZIP connections timed out. The hosted validation files are usable. Origin service and alignment with the evidence edition remain unverified."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/sewon/ambig_qa/tree/e969d0132f4dd28c2939d55be34f1788c00ccfe7",
      "extra": "https://github.com/shmsw25/AmbigQA/blob/5c8cdb10b2622275a7925ed1cac8c2b4783e7021/README.md#L52-L54"
    },
    "references": [
      {
        "label": [
          "原始下载说明及后续证据版",
          "Original download guide and evidence edition"
        ],
        "url": "https://github.com/shmsw25/AmbigQA/blob/5c8cdb10b2622275a7925ed1cac8c2b4783e7021/README.md#L7-L12"
      },
      {
        "label": [
          "完整视图验证文件",
          "Full validation file"
        ],
        "url": "https://huggingface.co/datasets/sewon/ambig_qa/resolve/e969d0132f4dd28c2939d55be34f1788c00ccfe7/full/validation-00000-of-00001.parquet"
      },
      {
        "label": [
          "精简视图验证文件",
          "Light validation file"
        ],
        "url": "https://huggingface.co/datasets/sewon/ambig_qa/resolve/e969d0132f4dd28c2939d55be34f1788c00ccfe7/light/validation-00000-of-00001.parquet"
      }
    ]
  },
  "kmmlu": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "复核 45 份 CSV 的 35,030 题。19 个学科共 34 题有重复选项文字，22 题的正确选项文字也重复，其中 13 题四项全同。按编号打分，另报过滤结果。韩国史问题单仍开放。",
        "Across 35,030 questions in 45 CSVs, 34 items in 19 subjects have repeated options. The keyed text recurs in 22, including 13 with all options identical. Grade by index and report filtering separately. A Korean history report remains open."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/tree/d61b3f19e552c576bf5960dd24289763edc36a88/data",
      "extra": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/discussions/7"
    },
    "references": [
      {
        "label": [
          "重复选项示例 · 航空工程测试文件",
          "Repeated options · aviation engineering test file"
        ],
        "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/blob/d61b3f19e552c576bf5960dd24289763edc36a88/data/Aviation-Engineering-and-Maintenance-test.csv"
      },
      {
        "label": [
          "原始分区统计",
          "Published split counts"
        ],
        "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/blob/d61b3f19e552c576bf5960dd24289763edc36a88/README.md#L397-L405"
      },
      {
        "label": [
          "韩国史测试文件更名",
          "Korean history test rename"
        ],
        "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/commit/398929e50ece9de2ea63a8f3b8a72835090936eb"
      },
      {
        "label": [
          "含五个重复选项样本的学科文件",
          "Subject file with five affected items"
        ],
        "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/blob/d61b3f19e552c576bf5960dd24289763edc36a88/data/Materials-Engineering-test.csv"
      }
    ]
  },
  "wikilingua": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "三处现用及历史下载入口均返回 404。托管目录仍只有 18 种语言的 train 文件，无法从中确认官方 17 语种去重测试划分。自行切分时按文档与摘要对跨语言查重。",
        "All three current and historical download links returned 404. The hosted files still contain only train partitions for 18 languages. Official deduplicated test splits for 17 languages remain unconfirmed. Deduplicate document–summary pairs across languages when creating new splits."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/esdurmus/Wikilingua/blob/13e1ab93ac6b3abc66a8fb94c3e61bfcc6e54a8e/README.md#L3-L5",
      "extra": "https://huggingface.co/datasets/esdurmus/wiki_lingua/tree/ea3db3510cbd34d0f8dc612419ae40e4732f3b40"
    }
  },
  "germanquad": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "原 ZIP 仍为 404。重新取得转换分支的 11,518 个训练 ID、2,204 个测试 ID。逐条检查训练答案和 6,536 条测试参考，字符偏移均吻合。主分支转换提议 #4 仍开放。",
        "The original ZIP still returned 404. The conversion branch contains 11,518 training and 2,204 test IDs. Every training answer and all 6,536 test references match their character offsets. Proposal 4 remains open on the main branch."
      ],
      "checked": "2026-12-17",
      "url": "https://huggingface.co/datasets/deepset/germanquad/blob/fff05ceaf2ffbe5b65c7e0c57e678f7b7e1a0581/germanquad.py#L29",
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "按原始目录清单，对八个具名压缩包分别请求少量字节，全部返回 HTTP 403。TFDS 文档仍需自行准备文件。此检查仅反映匿名分发，未取得题包或验证其他账号。",
        "Anonymous byte-range requests for all eight named archives returned HTTP 403. TFDS still requires local files. This checks public delivery only. No archive was obtained and no account access was tested."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/google-deepmind/abstract-reasoning-matrices/blob/6d8ae046f32fb30f6baae72a3dbab753ae111c99/README.md#L19-L30",
      "extra": "https://www.tensorflow.org/datasets/catalog/abstract_reasoning"
    },
    "maintenance": [
      "原存储目录及文档所列八个分包均拒绝匿名读取。未核实其他分发渠道或已授权用户的可用性。官方限定非商业研究。",
      "The original directory and all eight documented archives rejected anonymous reads. Alternative or authorized access is unverified. The publisher restricts use to noncommercial research."
    ]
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
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "原论文摘要与表 3 的总数为 22,057。作者登记页摘要为 22,077，相差 20。交付仍需签署语料协议。未申请数据，论文中 1,992 道测试题仅作该版参考。",
        "The paper reports 22,057 pairs. The authors’ request page gives 22,077, a difference of 20. Delivery requires a corpus agreement. No request was made. Use the reported 1,992 test items only for the paper edition."
      ],
      "checked": "2026-12-17",
      "url": "https://arxiv.org/pdf/2006.11138v2#page=12",
      "extra": "https://github.com/kietnv/VietnameseDatasets/blob/82c1b664a4f555d357757326cf0f7b755f57c2c5/README.md#L15-L21"
    }
  },
  "norquad": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "新闻 238 题中 2847 重号，百科 234 题中 326 重号，737 跨两份文件出现。合并后有 472 个不同题干和 469 个不同编号。来源加题号仍不足以去重，应保留分区内行序。",
        "News repeats ID 2847 among 238 questions. Wikipedia repeats 326 among 234. ID 737 crosses sources. Together there are 472 distinct questions but 469 IDs. Even a source and ID pair is insufficient. Preserve row order."
      ],
      "checked": "2026-12-17",
      "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json",
      "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py"
    }
  },
  "fquad": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "ILLUIN 的两份说明可读，专站未能建立 TLS 连接。CATIE 仅分享提示模板。原论文列出的部分公开分区无法证明 1.1 正式测试题可领用或仍可送评。",
        "Both ILLUIN descriptions loaded. TLS failed for the dedicated site. CATIE shares only prompts. Historical public splits do not confirm access to the official 1.1 test set or a functioning submission route."
      ],
      "checked": "2026-12-17",
      "url": "https://www.illuin.tech/resources/fquad-french-question-answering-dataset",
      "extra": "https://huggingface.co/datasets/CATIE-AQ/fquad_fr_prompt_qa/blob/cf1b331f843cbdbf83308079769ae3a1c9d037b6/README.md#L25-L31"
    },
    "maintenance": [
      "论文曾说明 1.0 训练集和 1.1 开发集的公开范围。专站连接失败，仍需向发布方核实当前分发和送评渠道。",
      "The paper documents historical availability of the 1.0 train and 1.1 development sets. The dedicated site did not connect. Check current distribution and submission routes with the publisher."
    ]
  },
  "piaf": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "conflict",
      "note": [
        "保留 2020-02 分区的 33 处偏移提示。法国政府目录的 v1.1 和 v1.2 均通过 SHA-1 校验。v1.2 实数 9,224 个题号、11,532 条参考，其中编号 272 有一处按原偏移截取不符。请分版复测。",
        "Keep the 33 offset warnings for 2020-02. The government v1.1 and v1.2 files match their SHA-1 checksums. v1.2 has 9,224 IDs and 11,532 references. One span for ID 272 fails an exact offset check. Test releases separately."
      ],
      "checked": "2026-12-17",
      "url": "https://www.data.gouv.fr/datasets/piaf-le-dataset-francophone-de-questions-reponses",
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
      },
      {
        "label": [
          "Etalab v1.1 原始文件",
          "Etalab v1.1 original file"
        ],
        "url": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20200617-171245/piaf-v1.1.json"
      }
    ]
  },
  "mustc": {
    "reviewedOn": "2026-12-17",
    "inspection": {
      "kind": "access",
      "note": [
        "复查 FBK 两个旧入口，一个返回 404，一个出现访问验证页。2026 年论文第 5 页说明原语音因许可停止分发。未取得运营方恢复分发的证据。另发译文与已有授权须分别核实。",
        "Of two former FBK routes, one returned 404 and one led to an access check. A 2026 paper reports discontinued speech distribution due to licensing. No restoration notice was found. Check translations and existing permissions separately."
      ],
      "checked": "2026-12-17",
      "url": "https://aclanthology.org/2026.acl-long.80.pdf#page=5",
      "extra": "https://aclanthology.org/2025.acl-long.157.pdf#page=1"
    }
  },
  "medqa": {
    "references": [
      {
        "label": [
          "BigBio 数据副本于 2026-09-04 改为 Parquet，未确认原题或答案有变化。",
          "The BigBio copy switched to Parquet on 2026-09-04. Changes to the original questions or answers are unconfirmed."
        ],
        "url": "https://huggingface.co/datasets/bigbio/med_qa/commit/484a6c066fe8e75c83edea0c88b5169316714fcd"
      },
      {
        "label": [
          "三地考试、四选项变体与教材范围",
          "Three exam sources, four-option variants and textbooks"
        ],
        "url": "https://github.com/jind11/MedQA/blob/27b02f66aac217933c9648a06f82e9f720377925/README.md#L17-L23"
      },
      {
        "label": [
          "上游作者关于 MIT 的回应",
          "Upstream response about MIT"
        ],
        "url": "https://github.com/jind11/MedQA/issues/7"
      }
    ]
  },
  "vbench": {
    "references": [
      {
        "label": [
          "后续 VBench 2.0 评测程序",
          "Later VBench 2.0 evaluation"
        ],
        "url": "https://github.com/Vchitect/VBench/tree/fd18b3d055cb0fc6f066ca90fe2c3c8cbb698490/VBench-2.0"
      },
      {
        "label": [
          "工具包发布标签 v0.1.5",
          "Toolkit release tag v0.1.5"
        ],
        "url": "https://github.com/Vchitect/VBench/releases/tag/v0.1.5"
      },
      {
        "label": [
          "公开提示目录",
          "Released prompts"
        ],
        "url": "https://github.com/Vchitect/VBench/tree/fd18b3d055cb0fc6f066ca90fe2c3c8cbb698490/prompts"
      }
    ]
  },
  "crafter": {
    "references": [
      {
        "label": [
          "DreamerV2 的共同作者和方法",
          "DreamerV2 authorship and method"
        ],
        "url": "https://arxiv.org/abs/2010.02193"
      },
      {
        "label": [
          "玩家演示存档",
          "Player demonstration archive"
        ],
        "url": "https://archive.org/details/crafter_human_dataset"
      }
    ]
  },
  "mt-bench": {
    "references": [
      {
        "label": [
          "原始问题与轮次",
          "Original questions and turns"
        ],
        "url": "https://github.com/lm-sys/FastChat/blob/587d5cfa1609a43d192cedb8441cac3c17db105d/fastchat/llm_judge/data/mt_bench/question.jsonl"
      },
      {
        "label": [
          "包含双轮题目的偏好数据文件",
          "Preference records containing the two-turn prompts"
        ],
        "url": "https://huggingface.co/datasets/lmsys/mt_bench_human_judgments/tree/f7d2896d2cc5d80f8b55c2bbc722613555233c25/data"
      }
    ]
  },
  "osworld": {
    "references": [
      {
        "label": [
          "Ubuntu 缓存许可指引",
          "Ubuntu cache license pointer"
        ],
        "url": "https://huggingface.co/datasets/xlangai/ubuntu_osworld_file_cache/blob/e28460ae734cb1b33901d232cef8747c20ccd677/README.md#L90-L92"
      }
    ]
  },
  "socialiqa": {
    "references": [
      {
        "label": [
          "早期托管说明与旧加载器",
          "Earlier card and legacy loader"
        ],
        "url": "https://huggingface.co/datasets/allenai/social_i_qa"
      },
      {
        "label": [
          "训练及开发集的数据卡标注",
          "Training and validation card declaration"
        ],
        "url": "https://huggingface.co/datasets/allenai/social_i_qa/blob/8835ceb9141d7896d9d968634a9b21ae440e3ec5/README.md#L169-L171"
      }
    ]
  },
  "terminal-bench": {
    "references": [
      {
        "label": [
          "2.1 仓库说明 · 26 项修订",
          "2.1 repository note · 26 revisions"
        ],
        "url": "https://github.com/harbor-framework/terminal-bench-2-1/blob/12b7565679ce5006230b820666353673a133db93/README.md"
      },
      {
        "label": [
          "从 2.0 到 2.1 的分任务修订清单",
          "Task-level changes from 2.0 to 2.1"
        ],
        "url": "https://github.com/harbor-framework/terminal-bench-2/pull/53"
      },
      {
        "label": [
          "2.0 历史榜单",
          "2.0 historical board"
        ],
        "url": "https://www.tbench.ai/leaderboard/terminal-bench/2.0"
      },
      {
        "label": [
          "数据卡对应的原始任务目录",
          "Source tasks referenced by the card"
        ],
        "url": "https://github.com/harbor-framework/terminal-bench-2-1/tree/7131e4375048a0e408a8fb404b5f499d726b695b/tasks"
      }
    ]
  },
  "wikisql": {
    "references": [
      {
        "label": [
          "官方 1.1 标签",
          "Official 1.1 tag"
        ],
        "url": "https://github.com/salesforce/WikiSQL/tree/1.1"
      },
      {
        "label": [
          "Salesforce 数据卡的许可栏",
          "Salesforce card license field"
        ],
        "url": "https://huggingface.co/datasets/Salesforce/wikisql/blob/5de818eb69c5385e763201d9b9abc36df69a81dc/README.md#L9-L10"
      }
    ]
  },
  "averitec": {
    "references": [
      {
        "label": [
          "原作者仓库的许可声明",
          "Authors’ original license declaration"
        ],
        "url": "https://github.com/MichSchli/AVeriTeC/blob/7c62d1ec8df3fb560d6efe2b85fa191135636f81/README.md#L96-L99"
      }
    ]
  },
  "bop": {
    "references": [
      {
        "label": [
          "LM-O · CC BY-SA 4.0",
          "LM-O · CC BY-SA 4.0"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#LM-O"
      },
      {
        "label": [
          "T-LESS · CC BY 4.0",
          "T-LESS · CC BY 4.0"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#T-LESS"
      },
      {
        "label": [
          "ITODD · CC BY-NC-SA 4.0",
          "ITODD · CC BY-NC-SA 4.0"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#ITODD"
      },
      {
        "label": [
          "HB · CC0 1.0",
          "HB · CC0 1.0"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#HB"
      },
      {
        "label": [
          "YCB-V · MIT",
          "YCB-V · MIT"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#YCB-V"
      },
      {
        "label": [
          "TUD-L · CC BY-SA 4.0",
          "TUD-L · CC BY-SA 4.0"
        ],
        "url": "https://bop.felk.cvut.cz/datasets/#TUD-L"
      },
      {
        "label": [
          "IC-BIN · 数据卡指向的上游项目",
          "IC-BIN · upstream project linked by the card"
        ],
        "url": "https://rkouskou.gitlab.io/research/6D_NBV.html"
      }
    ]
  },
  "davis": {
    "references": [
      {
        "label": [
          "评分代码的许可说明",
          "License for evaluation code"
        ],
        "url": "https://github.com/davisvideochallenge/davis2017-evaluation/issues/9"
      }
    ]
  },
  "hatexplain": {
    "references": [
      {
        "label": [
          "原始标注投票与理由",
          "Original annotation votes and rationales"
        ],
        "url": "https://github.com/hate-alert/HateXplain/blob/01d742279dac941981f53806154481c0e15ee686/Data/dataset.json"
      },
      {
        "label": [
          "作者仓库的数据许可询问",
          "Dataset license question in the authors’ repository"
        ],
        "url": "https://github.com/hate-alert/HateXplain/issues/19"
      },
      {
        "label": [
          "原帖平台和标注来源",
          "Post sources and annotations"
        ],
        "url": "https://arxiv.org/pdf/2012.10289v2#page=3"
      }
    ]
  }
}
