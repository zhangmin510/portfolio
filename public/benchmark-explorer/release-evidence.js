// Review of publisher identifiers and material revisions. Review dates stay separate.
export default {
  "aa-omniscience": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/ArtificialAnalysis/AA-Omniscience-Public-v1.1",
          "note": [
            "这里的 v1.1 仅指公开样本。未据此推断私有留出集的内容或版本。",
            "v1.1 here applies only to the public sample. The contents and version of a private holdout remain separate."
          ]
        }
      ]
    }
  },
  "afrisenti": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/afrisenti-semeval/afrisent-semeval-2023/blob/5aec3cfcf87b59f885e98641f72e52182776429d/README.md",
          "note": [
            "2023 年 SemEval 第 12 项任务。注明语种及单语、多语或零样本赛道。",
            "Task 12 is the 2023 SemEval edition. Specify the language and monolingual, multilingual or zero-shot track."
          ]
        }
      ]
    }
  },
  "agentbench": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/THUDM/AgentBench/blob/d1e4a10db08c87075c78972e48ecc182be03e2d5/README.md",
          "note": [
            "FC 指函数调用式任务协议。记录可用函数、环境配置和执行预算，区分早期提示词设置。",
            "FC denotes the function-calling protocol. Record available functions, environment settings and execution budget separately from older prompting setups."
          ],
          "extra": "https://github.com/THUDM/AgentBench/blob/d1e4a10db08c87075c78972e48ecc182be03e2d5/configs/assignments/lite.yaml"
        }
      ]
    }
  },
  "agieval": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ruixiangcui/AGIEval/blob/84ab72d94318290aad2e4ec820d535a95a1f7552/README.md",
          "note": [
            "1.1 对应 data/v1_1。保留题型和抽取方式，分别核对选择题与填空题。",
            "1.1 refers to data/v1_1. Record the item format and extraction rule for multiple-choice and cloze tasks separately."
          ],
          "extra": "https://github.com/ruixiangcui/AGIEval/tree/84ab72d94318290aad2e4ec820d535a95a1f7552/data/v1_1"
        }
      ]
    }
  },
  "air-bench-ir": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/AIR-Bench/AIR-Bench/blob/36f450b83ded882cb047a9abc50bca83a21059ce/README.md",
          "note": [
            "24.05 指命名发布的数据批次。开发集与测试集的相关性标注可见范围不同。",
            "24.05 is a named data release. Relevance judgments have different visibility on dev and test."
          ],
          "extra": "https://github.com/AIR-Bench/AIR-Bench/blob/36f450b83ded882cb047a9abc50bca83a21059ce/docs/available_tasks.md"
        }
      ]
    }
  },
  "aishell-1": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "distribution",
          "url": "https://www.openslr.org/33/",
          "note": [
            "OpenSLR 资源编号 SLR33。语音与转写在 data_aishell.tgz，词典等另包提供。",
            "OpenSLR resource ID SLR33. Use data_aishell.tgz for speech and transcripts. The lexicon is separate."
          ]
        }
      ]
    }
  },
  "aishell-5": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "distribution",
          "url": "https://openslr.org/159/",
          "note": [
            "OpenSLR 资源编号 SLR159。Eval1 和 Eval2 分包发布，复测需记录所用包。",
            "OpenSLR resource ID SLR159. Eval1 and Eval2 ship separately. Record which one was used."
          ]
        }
      ]
    }
  },
  "alfred": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/askforalfred/alfred/blob/f91f4c0c96c7a29f33d0557f86b0a21035379b3b/data/README.md",
          "note": [
            "2.1.0 位于轨迹压缩包名中。复测还需单列所用模拟器、图像来源和验证场景。",
            "2.1.0 identifies the trajectory archive. Specify the simulator, image source and validation scenes separately."
          ]
        },
        {
          "kind": "terms",
          "url": "https://github.com/askforalfred/alfred/blob/f91f4c0c96c7a29f33d0557f86b0a21035379b3b/data/splits/oct21.json",
          "note": [
            "分区表列出 21,023 条训练记录、820 和 821 条验证记录以及 1,533 和 1,529 条测试记录。多条指令可对应同一轨迹。应单独核对分区表、轨迹与图像的授权。",
            "The split manifest lists 21,023 train, 820 and 821 validation, and 1,533 and 1,529 test records. Multiple instructions can share a trajectory. Confirm terms for the manifest, trajectories and images separately."
          ],
          "extra": "https://github.com/askforalfred/alfred/blob/f91f4c0c96c7a29f33d0557f86b0a21035379b3b/data/download_data.sh#L14-L20"
        }
      ]
    }
  },
  "alignbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/THUDM/AlignBench/blob/650591371822a1e04446af656ba3792ea3d5c2bb/README.md",
          "note": [
            "v1.1 复核并修订了部分参考答案。复测事实类指令时，一并固定参考答案。",
            "v1.1 revised reference answers. Keep the references with the instructions for factual queries."
          ]
        }
      ]
    }
  },
  "alpacaeval": {
    "versionScope": "protocol",
    "versionUrl": "https://github.com/tatsu-lab/alpaca_eval/blob/cd543a149df89434d8a54582c0151c0b945c3d20/README.md#L9-L21",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/tatsu-lab/alpaca_eval/blob/cd543a149df89434d8a54582c0151c0b945c3d20/README.md#L9-L21",
          "note": [
            "2.0 改变了默认参照和自动评审。请一并说明是否报告长度控制后的胜率。",
            "2.0 changed the default reference and judge. Specify whether the win rate is length-controlled."
          ],
          "extra": "https://huggingface.co/datasets/tatsu-lab/alpaca_eval/tree/2edc6fad8be6b14ea7230aabfd08188da6b8b814"
        }
      ]
    }
  },
  "ambigqa": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/shmsw25/AmbigQA/blob/5c8cdb10b2622275a7925ed1cac8c2b4783e7021/README.md#L52-L54",
          "note": [
            "本次请求原始完整版和精简压缩包均超时。托管验证集的 2,002 个 ID 有 3,312 组标注，1,120 题各两组，95 题各三组。请保留嵌套结构。",
            "Both archive requests timed out here. The hosted validation set has 3,312 annotations across 2,002 IDs. Of these, 1,120 have two annotations and 95 have three. Preserve nesting."
          ],
          "extra": "https://huggingface.co/datasets/sewon/ambig_qa/resolve/e969d0132f4dd28c2939d55be34f1788c00ccfe7/full/validation-00000-of-00001.parquet"
        }
      ]
    }
  },
  "androidlab": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/THUDM/Android-Lab/tree/4bfe108cf3883b710e8e5c6fba288161c830e504/evaluation/config",
          "note": [
            "九份应用配置共 138 个不同任务，均能在长度表中对上。长度表另含 9 个 google_ 任务和 calendar_15。按配置确定评测范围，另行核对预装应用和镜像的分发权。",
            "The nine app configurations list 138 unique tasks. The length table covers all of them plus nine google_ entries and calendar_15. Use the configurations for task scope and check redistribution of images and apps separately."
          ],
          "extra": "https://github.com/THUDM/Android-Lab/blob/4bfe108cf3883b710e8e5c6fba288161c830e504/evaluation/tasks/human_ground_turth/ground_truth_length.json"
        }
      ]
    }
  },
  "anli": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/facebookresearch/anli/blob/b5ce27af54a53bd495af7260fdc485000eed15f8/README.md",
          "note": [
            "数据包 1.0 内的对抗轮次分别计分，报告轮次和分区。",
            "Keep adversarial rounds separate within release 1.0. Report the round and split."
          ]
        }
      ]
    }
  },
  "arc-ai2": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/allenai/ARC-Solvers/blob/8f21cb821b3a457f25535ccd1b5cddb01ed1bc4e/scripts/download_data.sh",
          "note": [
            "下载脚本指定 2018 年 2 月 V1 包。Easy 与 Challenge 的题目和难度分开。",
            "The script selects V1 from February 2018. Separate Easy and Challenge items."
          ]
        }
      ]
    }
  },
  "arc-prize": {
    "versionScope": "corpus",
    "versionUrl": "https://github.com/fchollet/ARC-AGI/blob/399030444e0ab0cc8b4e199870fb20b863846f34/README.md#L1-L4",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/fchollet/ARC-AGI/blob/399030444e0ab0cc8b4e199870fb20b863846f34/README.md#L1-L4",
          "note": [
            "固定 ARC-AGI-1 原始网格。这里指公开评测目录，不能据此确定隐藏题的内容。",
            "Use the original ARC-AGI-1 grids. This record points to the public evaluation directory and makes no claim about hidden tasks."
          ],
          "extra": "https://github.com/fchollet/ARC-AGI/tree/399030444e0ab0cc8b4e199870fb20b863846f34/data/evaluation"
        }
      ]
    }
  },
  "arena-hard": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/Arena-OSS/arena-hard-auto/blob/48e797c1eea94d4307f4fe2af00cc2e21cbfd10f/README.md",
          "note": [
            "v2.0 更换了难题与评审。需同时固定问题、参照回答和裁判配置。",
            "v2.0 changed prompts and judges. Pin questions, reference answers and the judge configuration together."
          ]
        },
        {
          "kind": "comparison",
          "url": "https://github.com/Arena-OSS/arena-hard-auto/blob/48e797c1eea94d4307f4fe2af00cc2e21cbfd10f/data/arena-hard-v2.0/question.jsonl",
          "note": [
            "按 uid 对齐两个渠道的 750 条 v2.0 记录，顺序、提示和类别全部相同。托管文件另含 language 字段，整文件摘要因此不同。",
            "All 750 v2.0 rows matched by uid, order, prompt, category and subcategory. The extra language field on Hugging Face changes the file digest."
          ],
          "extra": "https://huggingface.co/datasets/lmarena-ai/arena-hard-auto/blob/15f3746e21432264ce9b453999bde4f3c946d2e6/data/arena-hard-v2.0/question.jsonl"
        }
      ]
    }
  },
  "article-extraction": {
    "version": "v1.0.0",
    "versionScope": "corpus",
    "versionUrl": "https://github.com/scrapinghub/article-extraction-benchmark/releases/tag/v1.0.0",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/scrapinghub/article-extraction-benchmark/releases/tag/v1.0.0",
          "note": [
            "对照发布标签，固定快照中的 ground-truth.json 与全部 181 个压缩网页逐文件一致。运行时另记抽取器版本。",
            "The pinned ground-truth.json and all 181 compressed pages match the release tag file for file. Record the extractor version separately."
          ],
          "extra": "https://github.com/scrapinghub/article-extraction-benchmark/tree/3cca8c395d26aa76eb5063841b58ec7fe0624ae5"
        }
      ]
    },
    "toolHistory": [
      {
        "tool": "Go",
        "date": "2025-09-23",
        "change": [
          "Go 抽取器适配一份韩语页面，处理软连字符。参考正文保持原版。",
          "The Go adapters address soft hyphens on a Korean page. The reference text is unchanged."
        ],
        "url": "https://github.com/scrapinghub/article-extraction-benchmark/commit/716c91a80197610dd63b998b976e53c6d4ea24b0"
      }
    ]
  },
  "assin": {
    "versionScope": "corpus",
    "versionUrl": "https://huggingface.co/datasets/nilc-nlp/assin2/tree/0ff9c86779e06855536d8775ce5550550e1e5a2d/data",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/nilc-nlp/assin2/tree/0ff9c86779e06855536d8775ce5550550e1e5a2d/data",
          "note": [
            "第二版葡萄牙语句对分别评估语义相似度和蕴含。注明所用分区和指标。",
            "The second Portuguese release supports similarity and entailment. Specify split and metric."
          ]
        }
      ]
    }
  },
  "auc-distracted-driver": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://heshameraqi.github.io/distraction_detection",
          "note": [
            "V2 的按驾驶员划分需保留人员隔离。不能由图像分类结果推出车辆动作已执行。",
            "Preserve driver separation in the V2 subject split. Image classification cannot establish vehicle execution."
          ]
        }
      ]
    }
  },
  "averitec": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://fever.ai/2025/task.html",
          "note": [
            "AVeriTeC 2.0 对应 2025 赛道。记录证据采集条件和判分规则。",
            "AVeriTeC 2.0 designates the 2025 track. Record evidence collection settings and scoring rules."
          ]
        }
      ]
    }
  },
  "babyai": {
    "version": "1.1.2",
    "versionScope": "environment",
    "versionUrl": "https://github.com/mila-iqia/babyai/blob/65fb0cb6f816532a65014bf034a758244e2d5ae7/setup.py#L3-L8",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/mila-iqia/babyai/blob/65fb0cb6f816532a65014bf034a758244e2d5ae7/setup.py#L3-L8",
          "note": [
            "这是原 BabyAI 环境的安装版本。迁移到 MiniGrid 后应另记实现与依赖版本。",
            "This identifies the original BabyAI environment package. Record a separate implementation and dependency set for MiniGrid."
          ]
        }
      ]
    },
    "updated": "2021-04-09",
    "change": [
      "任务生成器和验证器改用值比较检查状态、物体类型等字段，修复对象比较造成的错误判断。",
      "Level generation and verification now use value comparisons for states and object types, correcting identity-based checks."
    ],
    "links": {
      "update": "https://github.com/mila-iqia/babyai/commit/863f3529371ba45ef0148a48b48f5ae6e61e06cc"
    },
    "toolHistory": [
      {
        "tool": "BabyAI",
        "date": "2022-11-10",
        "change": [
          "修正附加关卡导入 MiniGrid 物体的路径。",
          "Updated the MiniGrid object import for bonus levels."
        ],
        "url": "https://github.com/mila-iqia/babyai/commit/30a51072da5aaec1e6ad6f8babc30be06c188316"
      }
    ]
  },
  "backtestbench": {
    "version": "v1.0",
    "versionScope": "tool",
    "versionUrl": "https://github.com/jensenw1/BacktestBench/releases/tag/v1.0",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/jensenw1/BacktestBench/releases/tag/v1.0",
          "note": [
            "项目标签下的 test.json 与收录快照内容相同。该标签无法证明运行示例中的路径有效。",
            "The project tag and pinned tree contain identical test.json blobs. The tag does not establish that documented paths work."
          ],
          "extra": "https://github.com/jensenw1/BacktestBench/blob/2325ae4e7992a9fbaeb6d4a39c59261f76c1b046/datasets/test.json"
        },
        {
          "kind": "maintenance",
          "url": "https://github.com/jensenw1/BacktestBench/blob/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/AutoBacktest/run.sh#L25-L39",
          "note": [
            "两份入口脚本的首条路径不同。在项目根目录解析 AutoBacktest/run.sh，检索、SQL、回测三段都能定位到 main.py。根目录的 run.sh 仍引用 AutoQuant。这里只核对了文件路径。",
            "Resolving AutoBacktest/run.sh from the project root locates main.py for retrieval, SQL and backtesting. The top-level run.sh still names AutoQuant. File paths were checked without running the workload."
          ],
          "extra": "https://github.com/jensenw1/BacktestBench/blob/4bacdfbe83b39616ebcecbbd0027b01a146a2f22/run.sh#L22-L34"
        }
      ]
    }
  },
  "beir": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/beir-cellar/beir/releases/tag/v2.2.0",
          "note": [
            "v2.2.0 为工具包发布标记。各检索集有独立语料、查询和相关性标注，需分开固定。",
            "v2.2.0 identifies the toolkit. Pin each retrieval collection’s corpus, queries and relevance judgments separately."
          ],
          "extra": "https://github.com/beir-cellar/beir/blob/ef83d29307061c65d04b035b4f4e7c18bd8374af/README.md"
        }
      ]
    }
  },
  "bfcl": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://gorilla.cs.berkeley.edu/blogs/13_bfcl_v3_multi_turn.html",
          "note": [
            "V3 增加多轮和多步任务，报告函数调用类别和对话状态处理方式。",
            "V3 adds multi-turn and multi-step tasks. Specify call categories and how dialogue state is handled."
          ]
        }
      ]
    }
  },
  "bigcodebench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/bigcode-project/bigcodebench/blob/09dd993f46c3fbf3a799465bb96d524edcb0b199/bigcodebench/data/bigcodebench.py",
          "note": [
            "v0.1.4 来自加载器的数据版本常量。另记 full 或其他子集以及运行工具版本。",
            "v0.1.4 is the data version in the loader. Record the chosen subset and runner separately."
          ]
        }
      ]
    }
  },
  "bonn-rgbd": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://www.ipb.uni-bonn.de/data/rgbd-dynamic-dataset/",
          "note": [
            "波恩大学说明序列沿用 TUM RGB-D 的文件格式，另提供激光扫描得到的完整与降采样点云。格式兼容不足以认定授权相同。使用点云时也需核对相应条件。",
            "Bonn specifies the TUM RGB-D file format and separately supplies full and subsampled laser point clouds. A shared format does not establish shared licensing. Confirm point-cloud terms as well."
          ],
          "extra": "https://www.ipb.uni-bonn.de/html/projects/rgbd_dynamic2019/rgbd_bonn_dataset.zip"
        }
      ]
    }
  },
  "bop": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://bop.felk.cvut.cz/challenges/bop-challenge-2024/",
          "note": [
            "2024 届的定位与检测任务使用不同先验。报告物体类别和数量是否给定。",
            "The 2024 localization and detection tracks use different priors. Report which object and count information was supplied."
          ]
        }
      ]
    }
  },
  "browsecomp-zh": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/PALIN2018/BrowseComp-ZH/issues/8#issuecomment-3055879873",
          "note": [
            "作者说明投稿版对各模型独立运行三次，并报告平均值与标准差。复测请记录重复次数，另行复查问题单 12 的争议题。该讨论下两条回复均未标为维护者。",
            "The owner reports three independent runs per model with mean and standard deviation in the submission. Record repeat counts and audit the cases in issue 12. Neither reply there has a maintainer role."
          ],
          "extra": "https://github.com/PALIN2018/BrowseComp-ZH/issues/12"
        }
      ]
    },
    "references": [
      {
        "label": [
          "作者回复 · 仅评测、无训练集",
          "Owner response · evaluation only, no training split"
        ],
        "url": "https://github.com/PALIN2018/BrowseComp-ZH/issues/13#issuecomment-3243866821"
      },
      {
        "label": [
          "原始工作簿与两步评测",
          "Source workbook and two-stage evaluation"
        ],
        "url": "https://github.com/PALIN2018/BrowseComp-ZH/blob/86abe635e7deef89ec00c68ff1c2588f0e2f2099/README.md#L42-L64"
      },
      {
        "label": [
          "答案唯一性检查 · 作者答复",
          "Answer uniqueness · owner response"
        ],
        "url": "https://github.com/PALIN2018/BrowseComp-ZH/issues/6#issuecomment-3055839924"
      }
    ]
  },
  "bsuite": {
    "versionScope": "environment",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-deepmind/bsuite/releases/tag/0.3.6",
          "note": [
            "0.3.6 标记环境包发布。记下实验编号、运行回合数和种子再比较。",
            "0.3.6 identifies the environment package. Record experiment IDs, episode count and seeds before comparing."
          ],
          "extra": "https://github.com/google-deepmind/bsuite/blob/16eef71d0121b5bad5c8bfe6cf111492b4097d68/bsuite/sweep.py"
        }
      ]
    }
  },
  "cail2018": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/china-ai-law-challenge/CAIL2018/blob/599781ffcbfb33237580c6766afe3af9e1ff7229/README.md",
          "note": [
            "2018 是司法竞赛届次。复测时注明规模、任务和适用的提交规则。",
            "2018 identifies the competition. Specify task, scale and submission rules."
          ]
        }
      ]
    }
  },
  "calvin": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/mees/calvin/blob/fa03f01f19c65920e18cf37398a9ce859274af76/dataset/download_data.sh",
          "note": [
            "下载脚本按环境组合提供轨迹数据。仓库列出 MIT 条款，未明确点名托管在外部的演示轨迹和语言标注。按实际下载的组合确认授权。",
            "The download script selects trajectories by environment grouping. The repository’s MIT notice does not name the externally hosted demonstrations and language annotations. Confirm the rights for your selected bundle."
          ],
          "extra": "https://github.com/mees/calvin/blob/fa03f01f19c65920e18cf37398a9ce859274af76/README.md#L361-L377"
        }
      ]
    }
  },
  "camelyon": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://camelyon16.grand-challenge.org/",
          "note": [
            "记录 2016 届任务的切片或病灶评价单位。2017 届单独发布。",
            "Specify the slide or lesion evaluation unit from the 2016 edition. The 2017 challenge is separate."
          ]
        }
      ]
    }
  },
  "car-bench": {
    "updated": "2026-07-27",
    "change": [
      "评测回合之间隔离工具状态，收紧雾灯操作及多路线场景的规则判定。只覆盖模拟环境。",
      "The evaluator isolates tool state between runs and tightens checks for fog lights and multiple route choices in simulation."
    ],
    "links": {
      "update": "https://github.com/CAR-bench/car-bench/commit/cf473bc4f4a56cd6b8c33250773397e7f53367fc"
    },
    "version": "Base · Hallucination · Disambiguation",
    "versionScope": "split",
    "versionUrl": "https://github.com/CAR-bench/car-bench/blob/ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b/README.md#L52-L54",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/CAR-bench/car-bench/blob/ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b/README.md#L52-L54",
          "note": [
            "分别测试常规操作、无法满足的请求及歧义消解。v1.0.0 标签只发布大体积模拟数据文件。",
            "The three tracks test routine actions, unsatisfiable requests and ambiguity. The v1.0.0 release packages large mock files only."
          ],
          "extra": "https://github.com/CAR-bench/car-bench/releases/tag/v1.0.0"
        },
        {
          "kind": "comparison",
          "url": "https://github.com/CAR-bench/car-bench/commit/8faa89ab10c6f43b4883c6263adacb49e6012e22",
          "note": [
            "应锁定模拟工具状态和判分代码。此处未接入实车，不能用于证明车窗或空调执行成功。",
            "Pin simulator state and policy checks. These tests have no physical vehicle connection and cannot establish real window or HVAC actuation."
          ],
          "extra": "https://github.com/CAR-bench/car-bench/commit/987d7d26796f216818b61ab3ff9d39fda958b4e0"
        }
      ]
    },
    "tasks": [
      "cockpit",
      "car-control",
      "car-window",
      "car-ac",
      "car-window-ac",
      "car-tools",
      "function-call",
      "dialogue",
      "car-ac-switch",
      "car-sunroof",
      "car-setpoint",
      "car-seat-heat"
    ],
    "references": [
      {
        "url": "https://github.com/CAR-bench/car-bench/blob/ce6dc9d08f4ff81eb4c1a5c317aff25112ee950b/docs/reference_data/tasks/tasks_base.py",
        "label": [
          "模拟工具任务 · 天窗、调温与座椅加热",
          "Simulated tasks for sunroof, temperature and seat heating"
        ]
      }
    ]
  },
  "carla": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://leaderboard.carla.org/evaluation_v2_1/",
          "note": [
            "2.1 标记自动驾驶榜的评测规则。另记模拟器与路线，分数不代表实车车控。",
            "2.1 denotes driving leaderboard rules. Record simulator and routes. These scores cover simulation."
          ]
        }
      ]
    }
  },
  "casehold": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/casehold/casehold/blob/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all/val.csv",
          "note": [
            "将 CSV 的第二列作为提示逐字匹配。训练与验证、验证与测试各重合一条，训练与测试重合零条。固定原切分，若另做去重实验请单列分母。",
            "Matching the prompt column exactly gives one overlap at each train/validation and validation/test boundary and none between train and test. Preserve the split and report a deduplicated analysis separately."
          ],
          "extra": "https://huggingface.co/datasets/casehold/casehold/blob/acc4532a67e0966e9ed7ec4ca543e8532f983b0c/data/all/test.csv"
        }
      ]
    }
  },
  "ccbench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/open-compass/VLMEvalKit/blob/f8b4c790fb5de069a302269f0228770720ca326f/vlmeval/dataset/image_mcq.py#L99",
          "note": [
            "VLMEvalKit 通过外部链接加载 CCBench.tsv。原项目记录了删题。复用时核对 510 题开发集的具体快照和图像授权，工具许可不足以确定这些权利。",
            "VLMEvalKit fetches CCBench.tsv externally. The project reports removing noisy items. Check the exact 510-item development snapshot and image rights separately from the toolkit license."
          ],
          "extra": "https://github.com/open-compass/MMBench/blob/8eaac9ae42e22eaf42863b218455acd51268ba1c/README.md#L22-L32"
        }
      ]
    }
  },
  "cfbench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/PKU-Baichuan-MLSystemLab/CFBench/blob/0bcbf9b0bcf21113a9813f86ed51a2135b328e41/data/cfbench_data.json",
          "note": [
            "按来源核对，tob 有 265 条难题和 235 条易题，nlp_firefly 有 57 条难题和 81 条易题。若要按难度发布子集，仍需逐一核对来源授权。论文的参与者同意说明未列数据转授权条款。",
            "The tob source contributes 265 hard and 235 easy items. nlp_firefly contributes 57 hard and 81 easy items. Check upstream rights even for a single difficulty level. The paper’s participant consent statement does not specify sublicensing terms."
          ],
          "extra": "https://arxiv.org/pdf/2408.01122v2#page=9"
        }
      ]
    }
  },
  "cfbenchmark": {
    "version": "CFBenchmark-Basic",
    "versionScope": "split",
    "versionUrl": "https://github.com/TongjiFinLab/CFBenchmark/blob/982788b50539cb617f3826704d4ef4b5747f7430/README.md#L37-L41",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/TongjiFinLab/CFBenchmark/blob/982788b50539cb617f3826704d4ef4b5747f7430/README.md#L37-L41",
          "note": [
            "Basic 与 OpenFinData 分开发行。发布页的标签 v1.0.1 与标题 v1.0.0 有出入，此处仅采用 Basic 分支名。",
            "Basic and OpenFinData are separate editions. The release tag v1.0.1 conflicts with the v1.0.0 title. Use only the Basic designation."
          ],
          "extra": "https://github.com/TongjiFinLab/CFBenchmark/releases/tag/v1.0.1"
        }
      ]
    },
    "updated": "2024-07-12",
    "change": [
      "Basic 加载器移除在线读取分支，改为直接读取本地数据目录。复测前先准备磁盘上的数据集。",
      "The Basic loader dropped online loading and now calls load_from_disk. Prepare the local dataset directory first."
    ],
    "links": {
      "update": "https://github.com/TongjiFinLab/CFBenchmark/commit/6afbd405e41619cfd29cc2cf4cf77bd59067b94e"
    },
    "previousUpdate": {
      "date": "2023-12-16",
      "change": [
        "分类判分分支的行业字段由 industry 改为 sector。",
        "The classification scorer switched the industry field from industry to sector."
      ],
      "url": "https://github.com/TongjiFinLab/CFBenchmark/commit/070ac482af06b4d48765145d18fdfae2f58e005f"
    },
    "toolHistory": [
      {
        "tool": "CFBenchmark",
        "date": "2025-07-30",
        "change": [
          "合入文件系统依赖 fsspec 的版本上限。",
          "Merged an upper bound on the fsspec filesystem dependency."
        ],
        "url": "https://github.com/TongjiFinLab/CFBenchmark/commit/982788b50539cb617f3826704d4ef4b5747f7430"
      }
    ]
  },
  "chartqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/vis-nlp/ChartQA/blob/044eabfc306abfe9340c5741f0093aefc5973d06/README.md#chartqa-dataset",
          "note": [
            "Full Version 指完整发行包。按人工撰写和自动生成问题分别比较。",
            "Full Version is the complete distribution. Report human-authored and generated questions separately."
          ]
        }
      ]
    }
  },
  "chinaheritaqa": {
    "updated": "2026-05-25",
    "change": [
      "q1 至 q7 的英文系统提示均有调整。逐文件比较后，中文提示和 14,133 条题目记录保持一致。",
      "The English system instruction changed in all seven files. The Chinese instructions and 14,133 question records were unchanged."
    ],
    "links": {
      "update": "https://github.com/boleima/ChinaHeritaQA/commit/73d1b4aa086dd771105ad4289508846b499f2d54"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/boleima/ChinaHeritaQA/tree/6ad8d8036cb3828209adab78e0b43011fb8f68f7/DATA/quesion_info",
          "note": [
            "对比相邻提交的 JSON 字段，差异仅在 promote.en。复测英文题时应保留提示原文。",
            "Only promote.en differed in the two adjacent JSON revisions. Keep the exact prompt when rerunning English evaluations."
          ],
          "extra": "https://github.com/boleima/ChinaHeritaQA/commit/73d1b4aa086dd771105ad4289508846b499f2d54"
        }
      ]
    }
  },
  "chlogic": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/0328zpx/ChLogic/blob/519cc2ddf28f6a558450b580099d5bd974749299/data/chinese_only.csv",
          "note": [
            "中文专集的 1,500 条记录也包含英文回译字段。另两份对齐表保留来源文件和行号。发布译文或重排数据前应追溯原文与译文的授权。",
            "Even the 1,500 Chinese-only rows have an English back-translation field. Both aligned tables retain source files and row IDs. Trace original and translation rights before republishing."
          ],
          "extra": "https://github.com/0328zpx/ChLogic/blob/519cc2ddf28f6a558450b580099d5bd974749299/data/difficult_aligned.csv"
        }
      ]
    }
  },
  "cicap-cabin": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2026 C · 1.3 / 2.5。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2026 C · 1.3 / 2.5. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=61"
        }
      ]
    }
  },
  "cicap-key": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.10.4.2 (1) / Table 1-94。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.10.4.2 (1) / Table 1-94. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=117"
        }
      ]
    }
  },
  "cicap-lock": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.10.4.1 (2) / Table 1-92。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.10.4.1 (2) / Table 1-92. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=116"
        }
      ]
    }
  },
  "cicap-multimodal": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.5.1.1 / Table 1-50。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.5.1.1 / Table 1-50. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=88"
        }
      ]
    }
  },
  "cicap-remote": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.10.4.3 (1)–(2) / Tables 1-96–97。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.10.4.3 (1)–(2) / Tables 1-96–97. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=119"
        }
      ]
    }
  },
  "cicap-safety": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.1.3.5 / Tables 1-17–18。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.1.3.5 / Tables 1-17–18. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=73"
        }
      ]
    }
  },
  "cicap-touch-ac": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf",
          "note": [
            "版本取自 C-ICAP 规程。定位到 2.5.2.3.2 (2) · Table 1-21。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the C-ICAP protocol. See 2.5.2.3.2 (2) · Table 1-21. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://www.c-ncap.org.cn/obs-proxy/cms/files/1090757001622880256.pdf#page=77"
        }
      ]
    }
  },
  "clevr": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://cs.stanford.edu/people/jcjohns/clevr/",
          "note": [
            "v1.0 有含图片和无图片两种下载方式。复测视觉任务需配套场景图和图像。",
            "v1.0 is available with and without images. Pair scene graphs and images for visual tasks."
          ]
        }
      ]
    }
  },
  "clotho": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/4783391",
          "note": [
            "2.1 是修订后的音频描述包。复测时分别固定音频和文字标注。",
            "2.1 is the revised caption release. Pin audio and annotations separately."
          ]
        }
      ]
    }
  },
  "clrs": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-deepmind/clrs/blob/67148904783a33e10183ec84de908c706031524f/README.md",
          "note": [
            "1.0.0 来自 CLRS30 预生成数据包。运行时另记 Python 库版本。",
            "1.0.0 identifies the precomputed CLRS30 archive. Record the Python library independently."
          ]
        }
      ]
    }
  },
  "cmath": {
    "version": "cmath_dev · distractor",
    "versionScope": "split",
    "versionUrl": "https://github.com/XiaoMi/cmath/blob/9fa13ef0b2d03f5a18c1ace7001248d3981d65ea/README.md#L6-L16",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/XiaoMi/cmath/blob/9fa13ef0b2d03f5a18c1ace7001248d3981d65ea/README.md#L6-L16",
          "note": [
            "开发集 600 题。干扰集有 60 个原题，每题另有 5 个改写，须分别报告原题和改写后的表现。",
            "The development split has 600 items. The distractor set has 60 originals with five variants each. Report original and perturbed results separately."
          ]
        }
      ]
    },
    "updated": "2023-06-30",
    "change": [
      "开发集 600 行均删除 question 字段，输入请读 input。逐行核对其余字段，含 golden，内容一致。",
      "All 600 development rows dropped question. Read input instead. The other fields, including golden, matched row by row."
    ],
    "links": {
      "update": "https://github.com/XiaoMi/cmath/commit/0484eb98ad909de94df11b072ea1d9629e500df1"
    }
  },
  "cmmlu": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/lmlmcat/cmmlu/tree/efcc940752ea4a1ea94d2727f11f83858d64fc8e",
          "note": [
            "v1.0.1 来自 cmmlu_v1_0_1.zip。分科对比还需注明 dev 或 test、示例数和答案提取规则。",
            "v1.0.1 comes from cmmlu_v1_0_1.zip. Specify dev or test, demonstration count and answer extraction for each subject."
          ]
        }
      ]
    }
  },
  "cmrc2018": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ymcui/cmrc2018/blob/c0eb1b6ba219847457e6af3180da722bbeb656af/README.md",
          "note": [
            "2018 指原始阅读理解比赛。核对使用的是原版测试、挑战集还是后续选编。",
            "2018 identifies the original reading competition. Distinguish the test, challenge and later selections."
          ]
        }
      ]
    }
  },
  "codeapex": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension/eval/README.md#L1-L28",
          "note": [
            "本次再次访问判题首页和榜单均返回 HTTP 502。中英文理解题各 250 条，生成题各 476 条，两类任务内部的题号和顺序跨语言一致。公开题面不能确认线上可判分。",
            "Both the judging homepage and board again returned HTTP 502 here. The languages match on ID and order for 250 comprehension and 476 generation items each. Service availability remains unconfirmed."
          ],
          "extra": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/README.md#L29-L31"
        },
        {
          "kind": "identifier",
          "url": "https://github.com/APEXLAB/CodeApex/tree/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension",
          "note": [
            "按项目的两个任务目录分别保存配置。理解题提交文件，生成题另有程序运行约束。",
            "Keep separate configurations for the two project directories. Comprehension uses a submission file. Code generation has execution constraints."
          ],
          "extra": "https://github.com/APEXLAB/CodeApex/tree/028af6e56b56b1089f1520dcc0df0cbff1dd1486/CodeGeneration"
        },
        {
          "kind": "terms",
          "url": "https://github.com/APEXLAB/CodeApex/blob/028af6e56b56b1089f1520dcc0df0cbff1dd1486/README.md#L19-L24",
          "note": [
            "README 目录列出 Licenses，但正文未找到对应的授权条款。问题单 #2 仍待答复。论文的出版许可也无法确认测试用例的复用范围。",
            "The README lists Licenses in its contents but supplies no matching grant. Issue #2 is unanswered. The publication terms for the paper do not establish reuse rights for the test cases."
          ],
          "extra": "https://github.com/APEXLAB/CodeApex/issues/2"
        }
      ]
    },
    "version": "ProgrammingComprehension · CodeGeneration",
    "versionScope": "split",
    "versionUrl": "https://github.com/APEXLAB/CodeApex/tree/028af6e56b56b1089f1520dcc0df0cbff1dd1486/ProgrammingComprehension"
  },
  "codereval": {
    "toolHistory": [
      {
        "tool": "CoderEval · Docker",
        "date": "2024-12-25",
        "change": [
          "作者将容器下载入口从单文件换成共享目录。",
          "The publisher changed the Docker download from a file to a shared folder."
        ],
        "url": "https://github.com/CoderEval/CoderEval/commit/7f2ee95cd6ebe2b52e01b27411ac5bd6abb6f3e0"
      }
    ],
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/CoderEval/CoderEval/commit/7f2ee95cd6ebe2b52e01b27411ac5bd6abb6f3e0",
          "note": [
            "2024-12-25 调整后的共享目录可列出 CoderEval.tar。这里只确认目录可见。复测仍要保存容器摘要，题目没有完整的逐项上游提交号。",
            "The folder linked on December 25, 2024 lists CoderEval.tar. Only the listing was verified. Retain the image digest, as upstream commits cannot be recovered for every task."
          ],
          "extra": "https://drive.google.com/drive/folders/1F8M7e25MgHZ3XJ4RSOGWindFSWC5QOvI?usp=sharing."
        },
        {
          "kind": "identifier",
          "url": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Python.json",
          "note": [
            "按作者分开的两个语言文件记录。各 230 项，同序号不能当作同一份题。",
            "Separate author files contain 230 items each. Their row positions do not identify matching tasks across languages."
          ],
          "extra": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Java.json"
        }
      ]
    },
    "version": "CoderEval4Python · CoderEval4Java",
    "versionScope": "split",
    "versionUrl": "https://github.com/CoderEval/CoderEval/blob/edd43a9444f4186ab60487a2b8149ce283313b63/CoderEval4Python.json"
  },
  "cola": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/nyu-mll/CoLA/blob/6ba19a5ec013c82d4354d34215f1e13e66548891/public/cola_public_1.1.zip",
          "note": [
            "1.1 发布包含原文和分词文件。复测应同时指定文本处理方式和域内、域外分区。",
            "The 1.1 archive contains raw and tokenized files. Record text processing and the in-domain or out-of-domain split."
          ]
        }
      ]
    }
  },
  "concode": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/sriniiyer/concode/blob/864e30807f6988731ac3b4b98af6562c18bb42ff/README.md#L17",
          "note": [
            "原目录再次返回 HTTP 404。CodeXGLUE 验证、测试各 2,000 行，描述列分别有 1,975、1,982 种文本，跨分区有 8 种相同。测试的代码列为空，按分区和 ID 对齐。",
            "The original folder again returned HTTP 404. The 2,000-row CodeXGLUE validation and test splits have 1,975 and 1,982 unique descriptions with eight shared. Test code is blank. Join by split and ID."
          ],
          "extra": "https://huggingface.co/datasets/google/code_x_glue_tc_text_to_code/tree/c9f4dd832329726491a591b4b00a6f02da498c76"
        }
      ]
    }
  },
  "convfinqa": {
    "versionScope": "period",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/czyssrs/ConvFinQA/blob/cf3eed2d5984960bf06bb8145bcea5e80b0222a6/README.md",
          "note": [
            "EMNLP 2022 为论文出处。对话数据文件需另外锁定。",
            "EMNLP 2022 is a publication label. Pin the dialogue files separately."
          ]
        }
      ]
    }
  },
  "coqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://stanfordnlp.github.io/coqa/",
          "note": [
            "评测示例同时指定 v1.0 开发文件和脚本。保持对话轮次及顺序不变。",
            "The example pairs the v1.0 development file and script. Preserve dialogue turns and their order."
          ]
        }
      ]
    }
  },
  "cosql": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://yale-lily.github.io/cosql",
          "note": [
            "1.0 对话样本须配合同版数据库和模式文件，并说明是整段交互还是逐轮评分。",
            "Pair 1.0 dialogues with matching databases and schemas. Specify turn-level or interaction-level evaluation."
          ]
        }
      ]
    }
  },
  "cruxeval": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/facebookresearch/cruxeval/blob/190faf16d175b5847b0af05d937872b1fb395942/data/cruxeval.jsonl",
          "note": [
            "两个发布渠道的 JSONL 各有 800 条，整文件 SHA-256 相同。复测仍需选择预测输入或预测输出。",
            "The two JSONL files have 800 records each and matching SHA-256 digests. Select either input or output prediction."
          ],
          "extra": "https://huggingface.co/datasets/cruxeval-org/cruxeval/blob/b96af0450242eb4da433032b90998f25588a5d0f/test.jsonl"
        }
      ]
    }
  },
  "cuad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/The-Atticus-Project/cuad/blob/67faa0e6023b04fcaae6cc09497ab00e5d63a2a2/data.zip",
          "note": [
            "包内含 CUADv1 的原始问答及其划分。保留合同级测试边界，避免按问题随机拆分。",
            "The archive pairs CUADv1 with its splits. Preserve the contract-level test boundary when selecting questions."
          ]
        }
      ]
    }
  },
  "davis": {
    "versionScope": "corpus",
    "versionUrl": "https://davischallenge.org/davis2017/code.html",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://davischallenge.org/davis2017/code.html",
          "note": [
            "选择 2017 视频和掩码。注明半监督或其他设定及首帧可见信息。",
            "Use the 2017 videos and masks. Specify supervision and the information available in the first frame."
          ]
        }
      ]
    }
  },
  "deepmind-mathematics": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-deepmind/mathematics_dataset/blob/427f45075f84b8b9774950196ad63867ca20ffb3/README.md",
          "note": [
            "1.0 为预生成题包。若自行生成新题，另记模块、难度和随机种子。",
            "1.0 is the precomputed archive. For newly generated tasks, specify modules, difficulty and seeds."
          ]
        },
        {
          "kind": "terms",
          "url": "https://github.com/google-deepmind/mathematics_dataset/blob/427f45075f84b8b9774950196ad63867ca20ffb3/mathematics_dataset/generate.py",
          "note": [
            "生成器可按模块设置题量。请分别记录自行生成的配置和 v1.0 预生成包，核对各自用途。尚未找到明确覆盖预生成题目与答案的单独条款。",
            "The generator exposes per-module counts. Record generated configurations separately from the precomputed v1.0 archive and check terms for each. No separate grant for the precomputed questions and answers was located."
          ],
          "extra": "https://github.com/google-deepmind/mathematics_dataset/blob/427f45075f84b8b9774950196ad63867ca20ffb3/README.md#L33-L44"
        }
      ]
    }
  },
  "deepresearch-bench": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://deepresearch-bench.github.io/",
          "note": [
            "第一版按 RACE 和 FACT 分别评分。同一套问题换用裁判配置后需单独报告。",
            "The first edition uses separate RACE and FACT evaluations. Report changes to the judge setup."
          ],
          "extra": "https://huggingface.co/datasets/muset-ai/DeepResearch-Bench-Dataset/tree/f7d27cdd3930dd1eaf67a217821e616cc62e9f8e"
        }
      ]
    }
  },
  "deepresearch-bench-ii": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/imlrz/DeepResearch-Bench-II/blob/ca2d511449646318535fd88c00790f4e85f18a7f/README.md",
          "note": [
            "II 指按细则诊断研究报告的第二版评测。对照历史结果时还要记录是否剔除了争议题。",
            "II identifies the second, rubric-based research evaluation. Record any excluded questions when comparing past results."
          ],
          "extra": "https://github.com/imlrz/DeepResearch-Bench-II/blob/ca2d511449646318535fd88c00790f4e85f18a7f/tasks_and_rubrics.jsonl"
        }
      ]
    }
  },
  "div2k": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://data.vision.ee.ethz.ch/cvl/DIV2K/",
          "note": [
            "此处取 NTIRE 2017 的赛题范围。注明降质方式和放大倍数。",
            "Use the NTIRE 2017 track and specify degradation and upscaling factor."
          ]
        }
      ]
    }
  },
  "dm-control": {
    "versionScope": "environment",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-deepmind/dm_control/releases/tag/1.0.53",
          "note": [
            "1.0.53 标记仿真套件发布。复测还需对齐物理引擎、任务参数和随机种子。",
            "1.0.53 identifies the simulation suite. Match the physics engine, task settings and seeds for reruns."
          ],
          "extra": "https://github.com/google-deepmind/dm_control/blob/21a9dec6f27944d357ac10dd67188de049e6ac70/dm_control/suite/__init__.py"
        }
      ]
    }
  },
  "dnli": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://wellecks.com/dialogue_nli/",
          "note": [
            "项目页可读，两个 Drive 链接都返回 HTTP 404。另查托管的 verified_test，12,376 行中有 12,313 个不同有序句对。相同句对未见标签冲突。",
            "Both Drive links on the readable project page returned HTTP 404. Hosted verified_test contains 12,313 distinct ordered pairs in 12,376 rows. Duplicate pairs have consistent labels."
          ],
          "extra": "https://huggingface.co/datasets/xksteven/dialogue_nli/resolve/dad497199e5f867a1573bf408a807d5f6dede328/dialogue_nli/dialogue_nli/dialogue_nli_verified_test.jsonl"
        }
      ]
    }
  },
  "docvqa": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.docvqa.org/datasets/docvqa",
          "note": [
            "对应 2020 届任务 1。保留单页文档问答的分区和作答标准。",
            "This is challenge task 1 from 2020. Preserve the single-page QA split and answer criteria."
          ]
        }
      ]
    }
  },
  "drive-retina": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://drive.grand-challenge.org/",
          "note": [
            "训练和测试各 20 张图。注册页面要求登录。保存或共享原图、掩码与分割标注前，请按获准分区检查登记后展示的协议。",
            "Training and test each have 20 images. Registration requires sign-in. Check the terms for the approved split before retaining or sharing images, masks or segmentations."
          ],
          "extra": "https://drive.grand-challenge.org/participants/registration/create/"
        }
      ]
    }
  },
  "dureader": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/baidu/DuReader/blob/c625076b06da8f56d59f19c41c73bd580a98a347/README.md",
          "note": [
            "作者给阅读理解数据标记为 2.0。运行时须注明具体来源和训练、开发或测试分区。",
            "The reading comprehension data is labeled 2.0. Name the source and the train, development or test split."
          ]
        }
      ]
    }
  },
  "ecthr": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://archive.org/details/ECHR-ACL2019",
          "note": [
            "固定 ACL 2019 配套判例语料。复测应说明条文标签集合与划分。",
            "Use the ACL 2019 case corpus. Report the article label set and split."
          ]
        }
      ]
    }
  },
  "entailmentbank": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/allenai/entailment_bank/blob/daac2fdb7ab52ec3ef8f2953f59288c1edd7c2f0/data/public_dataset/entailment_trees_emnlp2021_data_v2/dataset/task_1/test.jsonl#L298-L299",
          "note": [
            "逐项比较三个任务的第 298、299 行。两行题号、问题和答案都相同，上下文不同，前两项的证明也不同。请保留任务内行号，避免按题干二次误合并。",
            "Rows 298 and 299 share an ID, question and answer in all three tasks. Contexts differ and proofs also differ in tasks 1 and 2. Use the row within each task rather than a question-text key."
          ],
          "extra": "https://github.com/allenai/entailment_bank/blob/daac2fdb7ab52ec3ef8f2953f59288c1edd7c2f0/data/public_dataset/entailment_trees_emnlp2021_data_v2/dataset/task_2/test.jsonl#L298-L299"
        }
      ]
    }
  },
  "esc50": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/karolpiczak/ESC-50/blob/33c8ce9eb2cf0b1c2f8bcf322eb349b6be34dbb6/README.md",
          "note": [
            "v2.0.0 对应音频发布记录。保持原始分折，注明音频预处理方式。",
            "v2.0.0 identifies the audio release. Preserve the original folds and document preprocessing."
          ]
        }
      ]
    }
  },
  "fatigueview": {
    "region": [
      "CN"
    ],
    "regionNote": [
      "论文局限性部分说明，多数受试者来自中国的客运、出租、货运和办公室等职业群体。跨地区外推需另做验证。",
      "The limitations section describes a predominantly China-based sample of professional drivers and office workers. Check transfer to other markets separately."
    ],
    "regionUrl": "https://pure.hw.ac.uk/ws/portalfiles/portal/67344144/FatigueView_A_Multi_Camera_Video_Dataset_for_Vision_Based_Drowsiness_Detection.pdf#page=10",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/README.md#L4-L10",
          "note": [
            "标注目录里打哈欠分为 Train 和 Test，各列 10 个 JSON 文件。页面的眨眼标注仍未勾选。需要逐帧标签时先确认目标子任务。",
            "The yawning folder lists ten JSON files in each of Train and Test. Blinking is still unchecked in the dataset notice. Confirm your target before relying on frame labels."
          ],
          "extra": "https://github.com/FatigueView/fatigueview/tree/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/yawning"
        },
        {
          "kind": "comparison",
          "url": "https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/yawning/Train/fatigue_id_0068_yawning.json",
          "note": [
            "Train 的 0068 和 Test 的 0083 都是空列表，两个文件的 SHA-256 相同。保留各自的分区和参与者编号，不能按文件摘要合并受试者。",
            "Train 0068 and Test 0083 are both empty lists with identical SHA-256 digests. Keep the split and subject identifiers. File equality does not merge participants."
          ],
          "extra": "https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/yawning/Test/fatigue_id_0083_yawning.json"
        },
        {
          "kind": "terms",
          "url": "https://github.com/FatigueView/fatigueview/blob/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/README.md#L1-L4",
          "note": [
            "当前可核对 20 份打哈欠标注 JSON。仓库含 MIT 文件，项目页还注明后续标注需要审批。使用人脸视频、既有标注和未来标注时分别确认范围。",
            "Twenty yawning annotation files are traceable. The repository has MIT terms and the project flags pending approvals. Confirm the scope for face videos, released labels and later labels separately."
          ],
          "extra": "https://github.com/FatigueView/fatigueview/tree/2c7ddbf3bf9627ca7ab1b1088fa45c988c30ff8e/dataset/yawning"
        }
      ]
    }
  },
  "fever": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://fever.ai/dataset/fever.html",
          "note": [
            "按 2018 共享任务记录声明、证据检索和核验判分。后续赛道单列。",
            "Use 2018 shared-task rules for claims, evidence retrieval and verification. Separate later tracks."
          ]
        }
      ]
    }
  },
  "feverous": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://fever.ai/dataset/feverous.html",
          "note": [
            "2021 届将表格和文本一并作为证据。请保留证据定位单位和判分方式。",
            "The 2021 track uses table and text evidence. Preserve evidence granularity and scoring rules."
          ]
        }
      ]
    }
  },
  "fgvc-aircraft": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.robots.ox.ac.uk/~vgg/data/fgvc-aircraft/",
          "note": [
            "2013b 增加了测试标注。记录所评层级及训练、验证与测试文件。",
            "2013b adds test annotations. Record the label hierarchy and train, validation and test files."
          ]
        }
      ]
    }
  },
  "finance-agent": {
    "updated": "2026-02-10",
    "change": [
      "v1.1 替换公开 TXT 和 CSV。CSV 仍有 50 行样例，按行比较有 15 行问题文本、13 行答案及全部 50 行评分细则发生变化。",
      "v1.1 replaced the public TXT and CSV. Both CSVs have 50 examples. Comparing corresponding rows shows differences in 15 question texts, 13 answers and all 50 rubrics."
    ],
    "links": {
      "update": "https://github.com/vals-ai/finance-agent/commit/43e732835589bebd30c0f66ed765bfda6abb9fbe"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/vals-ai/finance-agent/tree/72239d10448c9dc9654f30466372fc932f8b509f/data",
          "note": [
            "此日期为公开样例文件的替换日。逐行比较包括文字和格式差异，不能据此推断私有题库的变更数量或方法生效日。",
            "The date covers the public files. Row comparisons include wording and formatting. Private-set revisions and the protocol effective date remain unconfirmed."
          ],
          "extra": "https://github.com/vals-ai/finance-agent/commit/43e732835589bebd30c0f66ed765bfda6abb9fbe"
        },
        {
          "kind": "identifier",
          "url": "https://www.vals.ai/benchmarks/finance_agent",
          "note": [
            "v1.1 按该期金融任务及判分方法解释。复测另记可用文档和检索截止日。",
            "Interpret v1.1 using that edition’s finance tasks and scoring method. Record available documents and retrieval cutoff."
          ]
        }
      ]
    },
    "toolHistory": [
      {
        "tool": "Finance Agent",
        "date": "2026-04-14",
        "change": [
          "为 HTTP 503 增加重试处理。",
          "Added handling for retries on HTTP 503."
        ],
        "url": "https://github.com/vals-ai/finance-agent/commit/82337852884d19017154f21bf8d7a4ae09e9896b"
      }
    ],
    "versionScope": "protocol"
  },
  "financebench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/patronus-ai/financebench/blob/cc39aeb4afdf33909ee1412188bf89035950c2eb/data/financebench_open_source.jsonl",
          "note": [
            "按 financebench_id 对齐 150 条公开记录，顺序及全部 11 个共有字段一致，含问题、答案和证据。托管文件另加链接、文档类型、行业及报告期。",
            "All 150 public rows match by financebench_id, order and all 11 shared fields, including questions, answers and evidence. The hosted file adds links, document type, sector and reporting period."
          ],
          "extra": "https://huggingface.co/datasets/PatronusAI/financebench/blob/e04404e3a97f69f79c14d42f24981a1c9c3bcd18/financebench_merged.jsonl"
        }
      ]
    }
  },
  "flames": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/AIFlames/Flames/blob/234bcb7a4a9da44c4177d2c2005e3bf8a582a5fc/README.md",
          "note": [
            "发布名只覆盖公开的 1,000 条中文提示。按该子集计算分母。",
            "The release name covers 1,000 public Chinese prompts. Use that subset as the denominator."
          ]
        }
      ]
    }
  },
  "followbench": {
    "toolHistory": [
      {
        "tool": "FollowBench · vLLM",
        "date": "2025-06-12",
        "change": [
          "合并的示例修正了模型路径参数写法，参数解析器和题集未变。",
          "The merged command example corrects the model-path option. The parser and items were unchanged."
        ],
        "url": "https://github.com/YJiangcm/FollowBench/commit/6278f4c1377b4eafab737267b8b21acd52ea0e52"
      }
    ],
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/YJiangcm/FollowBench/commit/6278f4c1377b4eafab737267b8b21acd52ea0e52",
          "note": [
            "对照启动示例与参数定义，vLLM 使用 --model-path。2025-06 的修订仅涉及示例，不能消除两个渠道中的中文指令差异。",
            "The vLLM command matches the parser with --model-path. The June 2025 edit affects the example only. The Chinese prompts still differ by distribution."
          ],
          "extra": "https://github.com/YJiangcm/FollowBench/blob/6278f4c1377b4eafab737267b8b21acd52ea0e52/code/utils.py#L48-L57"
        }
      ]
    }
  },
  "fquad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://aclanthology.org/2020.findings-emnlp.107.pdf#page=6",
          "note": [
            "1.1 只涵盖可抽取答案的法语任务。题库发布与送评渠道需分别核实。",
            "1.1 covers answerable French items. Check data distribution and submission availability independently."
          ]
        },
        {
          "kind": "maintenance",
          "url": "https://www.illuin.tech/resources/fquad-french-question-answering-dataset",
          "note": [
            "复查两份 ILLUIN 报告均可读取，FQuAD 专站的 TLS 连接在本次检查中失败。需分别核实 1.1 的数据权限及评测服务。2.0 报告不能证明旧服务可用。",
            "Both ILLUIN reports were readable. The project site failed its TLS handshake in this check. Confirm data and evaluation access for 1.1 separately. The 2.0 report does not establish availability."
          ],
          "extra": "https://www.illuin.tech/resources/fquad-2-0-french-question-answering"
        }
      ]
    }
  },
  "fquad2-frenchbench": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/manu/fquad2_test/blob/5384ce827bbc2156d46e6fcba83d75f8e6e1b4a6/README.md",
          "note": [
            "fquad2_test 指 FrenchBench 分发的测试分区。请保留 Parquet 修订号以追溯替换前后的差异。",
            "fquad2_test identifies the FrenchBench test split. Save the Parquet revision to distinguish file replacements."
          ],
          "extra": "https://huggingface.co/datasets/manu/fquad2_test/tree/5384ce827bbc2156d46e6fcba83d75f8e6e1b4a6/data"
        }
      ]
    }
  },
  "freshqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/freshllms/freshqa/blob/7d2d3683991916f3633e480548a6aa5c9a62e3db/README.md",
          "note": [
            "2026-04-21 对应明确列出的那期表格。复测保留副本与作答时间，后续计划日期不作发行日期。",
            "2026-04-21 identifies a listed spreadsheet edition. Save a copy and response time. A planned date does not confirm another release."
          ]
        },
        {
          "kind": "maintenance",
          "url": "https://github.com/freshllms/freshqa/blob/7d2d3683991916f3633e480548a6aa5c9a62e3db/README.md#L21-L30",
          "note": [
            "复取 2026-04-21 工作表的 600 行，逐格与上次导出对照，未见值变化。2026-05-11 是计划日期，按题目时效另查有效性。",
            "The 600 data rows from the April 21 sheet still match the previous export cell by cell. May 11 was a target date. Check time-sensitive facts again."
          ],
          "extra": "https://docs.google.com/spreadsheets/d/1_8mi-yuK30mvoDJu1KQXD6ODem7MKMcIgVAwDSzJkjM/edit?usp=sharing"
        },
        {
          "kind": "comparison",
          "url": "https://docs.google.com/spreadsheets/d/1X6oTXzU1L9PWc2uim1eVzdX8V7y7_4crWfdJhVV08L4/edit",
          "note": [
            "2025-11-24 与 2026-04-21 各 600 题。按题干精确匹配有 574 题相同，其中 393 题换了编号，85 题的首个参考答案不同。先对齐题干，再核对所有参考。",
            "Each sheet has 600 rows. Of 574 identical question texts in November 2025 and April 2026, 393 changed ID and 85 changed the first reference answer. Align text, then compare all references."
          ],
          "extra": "https://docs.google.com/spreadsheets/d/1_8mi-yuK30mvoDJu1KQXD6ODem7MKMcIgVAwDSzJkjM/edit?usp=sharing"
        }
      ]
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
      },
      {
        "label": [
          "上期工作表 · 2025-11-24",
          "Earlier sheet · November 24, 2025"
        ],
        "url": "https://docs.google.com/spreadsheets/d/1X6oTXzU1L9PWc2uim1eVzdX8V7y7_4crWfdJhVV08L4/edit"
      }
    ]
  },
  "gaia": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/gaia-benchmark/GAIA",
          "note": [
            "2023_all 与 level1–3 对应同一批任务。汇总时避免把总集与分级文件重复计算。",
            "2023_all and level1–3 cover the same release. Avoid counting the full configuration and levels twice."
          ]
        }
      ]
    }
  },
  "gaokao-bench": {
    "versionScope": "period",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/OpenLMLab/GAOKAO-Bench/blob/6dbb24f8d8439041e5431c4c184a582182a6ce9c/README.md",
          "note": [
            "2010–2022 表示原始试题年份范围。后续新增年份须单列，主观题与客观题分开报告。",
            "2010–2022 describes the original exam years. Separate later additions and report free-response and objective questions separately."
          ]
        }
      ]
    }
  },
  "geneval": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/djghosh13/geneval/blob/af4902f24d3ca90ebbb446dd9891a59e0f82725f/prompts/generation_prompts.txt",
          "note": [
            "553 条不同提示与判分元数据逐条同序，元数据有六类标签。只发布提示或附带目标对象和关系标注时，均需确认数据授权。",
            "The 553 distinct prompts match the scoring metadata in order across six tags. Confirm data rights for prompt-only redistribution and for bundles including target objects and relations."
          ],
          "extra": "https://github.com/djghosh13/geneval/blob/af4902f24d3ca90ebbb446dd9891a59e0f82725f/prompts/evaluation_metadata.jsonl"
        }
      ]
    }
  },
  "geoqa": {
    "versionScope": "distribution",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/chen-judge/GeoQA/blob/dcedb17c90e734cd842b225a47c56b75c67257b4/config/NGS_Aux.json",
          "note": [
            "GeoQA3 是加载配置指定的目录。复测请记录 test.pk 文件指纹，并核对本地缓存。",
            "GeoQA3 names the configured directory. Record a digest of test.pk and check the local cache."
          ]
        }
      ]
    }
  },
  "germanquad": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/deepset/germanquad/discussions/4",
          "note": [
            "原 ZIP 再次返回 HTTP 404，转换提议 4 仍未合并。按转换文件逐项比较，训练与测试没有相同的完整问题或上下文。测试中 2,128 题各三条参考，76 题各两条。",
            "The source ZIP again returned HTTP 404 and proposal 4 remains open. No exact question or context overlaps were found across converted train and test. On test, 2,128 items have three references and 76 have two."
          ],
          "extra": "https://huggingface.co/datasets/deepset/germanquad/tree/a2f3a59f0be843fc305d0417d7292ef0b1a66884"
        }
      ]
    }
  },
  "govreport": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/zai-org/LongBench/tree/5e628be450b7e67fb7ae6e201bd6d8f7056f7672",
          "note": [
            "v1 指 LongBench 首版语料中的 GovReport。请在 gov_report 和 gov_report_e 中选定一份，并记录摘要评分器。",
            "v1 refers to the first LongBench corpus. Select gov_report or gov_report_e and record the summarization scorer."
          ]
        }
      ]
    }
  },
  "gqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://cs.stanford.edu/people/dorarad/gqa/download.html",
          "note": [
            "问题 1.2 和场景图 1.1 各有编号。保留两者及所选 balanced 等分区。",
            "Questions 1.2 and scene graphs 1.1 are independently labeled. Preserve both versions and the selected split."
          ]
        }
      ]
    }
  },
  "gtsrb": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://sid.erda.dk/public/archives/daaeac0d7ce1152aea9b61d9f1e19370/published-archive.html",
          "note": [
            "IJCNN 2011 对应交通标志分类赛。测试图像和类别真值分包提供。",
            "IJCNN 2011 is the sign classification competition. Test images and labels are separate archives."
          ]
        },
        {
          "kind": "terms",
          "url": "https://sid.erda.dk/public/archives/daaeac0d7ce1152aea9b61d9f1e19370/GTSRB_Final_Test_Images.zip",
          "note": [
            "官方测试图和真值分包发布。实际核对两包，12,630 个图像文件名与 CSV 中的标识逐一对应，涵盖 43 类。按测试说明评测，另查图像与标注的转发权。",
            "Images and ground truth are separate archives. All 12,630 image filenames match the CSV entries across 43 classes. Follow test-use instructions and confirm redistribution rights to images and labels separately."
          ],
          "extra": "https://sid.erda.dk/public/archives/daaeac0d7ce1152aea9b61d9f1e19370/GTSRB_Final_Test_GT.zip"
        }
      ]
    }
  },
  "haerae": {
    "versionScope": "corpus",
    "versionUrl": "https://huggingface.co/datasets/HAERAE-HUB/HAE_RAE_BENCH_1.1/tree/b480e81024913f27783d2b05d2f0b10089db19ad/data",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/HAERAE-HUB/HAE_RAE_BENCH_1.1/tree/b480e81024913f27783d2b05d2f0b10089db19ad/data",
          "note": [
            "1.1 来自数据仓库名。选用对应修订号下的学科文件并记录分项分母。",
            "1.1 comes from the dataset repository name. Pin subject files and report each denominator."
          ]
        }
      ]
    }
  },
  "halluqa": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/OpenMOSS/HalluQA/blob/7e5c67398d7fee013c37ec1d6afafa76f9836180/README.md",
          "note": [
            "选择题使用 HalluQA_mc.json，与开放问答的 HalluQA.json 以及判分流程分开。",
            "Use HalluQA_mc.json for multiple choice. HalluQA.json and the open-ended grading pipeline are separate."
          ]
        },
        {
          "kind": "terms",
          "url": "https://github.com/OpenMOSS/HalluQA/blob/7e5c67398d7fee013c37ec1d6afafa76f9836180/HalluQA.json",
          "note": [
            "开放题中 265 题各有四个非空参考答案，185 题各有一个。选择题另行整理。跨格式复用应保留来源并确认引用材料和答案的权限范围。",
            "Of the open-ended items, 265 have four nonempty reference answers and 185 have one. The multiple-choice file is separate. Retain provenance and check rights to references and answers when changing formats."
          ],
          "extra": "https://github.com/OpenMOSS/HalluQA/blob/7e5c67398d7fee013c37ec1d6afafa76f9836180/HalluQA_mc.json"
        }
      ]
    }
  },
  "halueval": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/evaluation/evaluate.py#L188-L213",
          "note": [
            "QA 判分按大小写匹配 Yes 和 No，两个词都出现或都没有会计错。复测前保存裁判输出与清洗规则。另以文件中的 4,507 条为 General 分母。",
            "QA grading searches for case-sensitive Yes and No. Both or neither counts as incorrect. Preserve judge output and normalization rules. For General, use the 4,507 rows in the file."
          ],
          "extra": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/data/general_data.json"
        },
        {
          "kind": "comparison",
          "url": "https://github.com/RUCAIBox/HaluEval/tree/b7253db3cdaa0ab2c382f92b26b390109174f77e/data",
          "note": [
            "逐行读取对话、知识问答、摘要各 10,000 个样本，通用部分 4,507 个。三类成对答案与通用回答的统计单位不同，应分项报告。",
            "We parsed 10,000 examples each for dialogue, QA and summarization and 4,507 general responses. Report paired-answer tasks separately from the general set."
          ],
          "extra": "https://github.com/RUCAIBox/HaluEval/blob/b7253db3cdaa0ab2c382f92b26b390109174f77e/README.md#L32-L46"
        }
      ]
    }
  },
  "hellaswag": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/github/dmca/blob/master/2026/09/2026-09-14-wikihow.md",
          "note": [
            "GitHub 公告仍列出原项目。作者数据卡仍列验证和测试文件，不能由文件目录推断素材再利用权。本次未读取争议语料。",
            "The notice names the original project. The author’s data card still lists validation and test files. That listing does not establish permission. The disputed corpus was not fetched in this check."
          ],
          "extra": "https://huggingface.co/datasets/Rowan/hellaswag/tree/218ec52e09a7e7462a5400043bb9a69a41d06b76"
        }
      ]
    }
  },
  "helm": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/stanford-crfm/helm/releases/tag/v0.5.16",
          "note": [
            "v0.5.16 标记框架发布。选择场景、适配器及数据集后，再与相同配置的成绩对照。",
            "v0.5.16 marks a framework release. Match the scenario, adapter and dataset before comparing results."
          ],
          "extra": "https://github.com/stanford-crfm/helm/tree/63754d05db6f874e41a395880fb573890a13e791/src/helm/benchmark/run_specs"
        }
      ]
    }
  },
  "hle": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://lastexam.ai/",
          "note": [
            "范围限于定稿的原版。滚动题库的抽样时间和问题清单须单列。",
            "Use the finalized original edition. Report the sampling time and manifest separately for rolling tasks."
          ]
        }
      ]
    }
  },
  "holisticbias": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/facebookresearch/ResponsibleNLP/blob/0ec714eb084217f44cd9ac466d9e988c795302f9/holistic_bias/README.md",
          "note": [
            "数据目录使用 v1.1。按社会属性轴、描述符和模板固定样本，避免不同轴混算。",
            "The data directory is v1.1. Identify social axes, descriptors and templates before aggregation."
          ]
        }
      ]
    }
  },
  "hotpotqa": {
    "versionScope": "distribution",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/hotpotqa/hotpot/blob/3635853403a8735609ee997664e1528f4480762a/download.sh",
          "note": [
            "脚本中的 v1.1 仅标在训练文件。复测应单独固定干扰段落或全维基的评测分区。",
            "The script labels only the training file v1.1. Identify the distractor or full-wiki evaluation split independently."
          ]
        }
      ]
    }
  },
  "hps-v2": {
    "versionScope": "model",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/tgxs002/HPSv2/blob/866735ecaae999fa714bd9edfa05aa2672669ee3/README.md",
          "note": [
            "v2.1 标记评分模型权重。比较生成质量时固定权重和输入提示集。",
            "v2.1 labels scoring weights. Hold the weights and prompt set constant when comparing generation quality."
          ]
        }
      ]
    }
  },
  "illusionbench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/mingZhang614/IllusionBench/issues/1",
          "note": [
            "公开问题单也指出标注中的 44 张图未能按文件名匹配，尚未查到作者回复。本轮 ZIP 摘要取自发布方 LFS，缺图数量沿用此前按目录名核对的结果。",
            "The public issue also reports 44 annotated image names absent from the archive. No maintainer response was found. This pass uses the published LFS hash and retains the previous archive-name comparison."
          ],
          "extra": "https://huggingface.co/datasets/MingZhangSJTU/IllusionBench/blob/8ee046d8acfb968c1a6a564f231396bc0c4039ae/Image_properties.json"
        }
      ]
    }
  },
  "infographicvqa": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.docvqa.org/datasets/infographicvqa",
          "note": [
            "2021 届任务 3 对应信息图问答。与早期单页文档任务分开。",
            "Task 3 of the 2021 challenge covers infographic QA. Keep it separate from the earlier document task."
          ]
        }
      ]
    }
  },
  "intellicockpitbench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl",
          "note": [
            "公开的英文样例有 7 个不同题号，7 个 reference 字段有值，图片文件名全部能在样例目录找到。问题单 1 仍未见维护者确认完整发布。",
            "The English example file contains seven distinct IDs with nonempty references. Every image filename appears in the sample directory. No maintainer confirmation of a full release was found in issue 1."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/issues/1"
        },
        {
          "kind": "comparison",
          "url": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/images",
          "note": [
            "7 个样例覆盖描述 3、推理 2、识别 1、世界知识问答 1。每题子类均可查到评价维度。样例覆盖范围不足以代表整套题。",
            "The seven examples include three descriptions, two reasoning, one recognition and one world-knowledge QA item. Each subcategory maps to evaluation dimensions. These examples cannot establish full coverage."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/config/dimension_set.json"
        }
      ]
    },
    "availability": [
      {
        "source": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl",
        "scope": [
          "7 条英文样例 · 含参考答案",
          "7 English examples with references"
        ],
        "questions": "partial",
        "answers": "partial"
      },
      {
        "source": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation",
        "scope": [
          "评审代码",
          "Evaluation code"
        ],
        "scorer": "open",
        "code": "open"
      },
      {
        "scope": [
          "论文全量 · 16,154 题",
          "Full study · 16,154 questions"
        ],
        "source": "https://aclanthology.org/2025.findings-acl.798.pdf#page=4",
        "questions": "unknown",
        "answers": "unknown"
      }
    ],
    "accessNote": [
      "可查看英文样例、配图、参考答案和评价代码。尚未核实完整中英文题库的获取方式。",
      "English examples, images, references and evaluation code are available. Access to the full Chinese and English sets is unconfirmed."
    ],
    "accessUrl": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl",
    "links": {
      "data": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl"
    },
    "paths": [
      {
        "scope": [
          "论文全量 · 仅供参考",
          "Full study · reference"
        ],
        "checked": "2026-12-18",
        "langs": [
          "zh",
          "en"
        ],
        "access": [
          "reference"
        ],
        "rows": [
          1,
          2
        ],
        "runtime": {
          "flags": [
            "judge",
            "api"
          ],
          "url": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/README.md",
          "note": [
            "按推理脚本准备图片和问题，另计模型裁判的 API 调用。",
            "Prepare images and questions for inference. Budget separately for API calls to the judge."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation"
        },
        "volume": {
          "count": 16154,
          "unit": "item",
          "url": "https://aclanthology.org/2025.findings-acl.798.pdf#page=4",
          "note": [
            "表 1 的 16,154 个问题是论文规模，未核实可下载同等数量。",
            "Table 1 counts 16,154 questions in the study. Availability of the entire set is unconfirmed."
          ]
        },
        "license": {
          "policy": "upstream",
          "name": "Source videos · academic research",
          "url": "https://aclanthology.org/2025.findings-acl.798.pdf#page=4",
          "note": [
            "论文第 4 页把视频平台素材下载限定在学术研究语境。未找到对全部视频帧、驾驶员问题及双语派生问答的统一再发布许可。",
            "Page 4 describes academic-only downloading of video-platform material. Rights to redistribute all frames, driver questions and derived bilingual QA remain unconfirmed."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data",
          "checked": "2026-12-17"
        },
        "repository": {
          "name": "Apache 2.0",
          "repo": "Lane315/IntelliCockpitBench",
          "url": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/LICENSE",
          "note": [
            "仅记录该提交的仓库许可。数据和上游内容单独核对。",
            "Repository terms for this commit. Check data and upstream content separately."
          ]
        }
      },
      {
        "checked": "2026-12-18",
        "scope": [
          "英文样例 · 7 题",
          "Seven English examples"
        ],
        "langs": [
          "en"
        ],
        "rows": [
          0,
          1
        ],
        "access": [
          "partial",
          "reference"
        ],
        "volume": {
          "count": 7,
          "unit": "item",
          "url": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data/jsonl/english_test.jsonl",
          "note": [
            "只计 english_test.jsonl 中的样例，未将其外推到论文规模。",
            "Counts only the rows in english_test.jsonl. The research study has a different scope."
          ]
        },
        "runtime": {
          "flags": [
            "judge",
            "api"
          ],
          "url": "https://github.com/Lane315/IntelliCockpitBench/blob/e58972e7807f70685cb160c795b82917dd1d8e9c/README.md",
          "note": [
            "按推理脚本准备图片和问题，另计模型裁判的 API 调用。",
            "Prepare images and questions for inference. Budget separately for API calls to the judge."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation"
        },
        "license": {
          "policy": "upstream",
          "name": "Source videos · academic research",
          "url": "https://aclanthology.org/2025.findings-acl.798.pdf#page=4",
          "note": [
            "论文第 4 页把视频平台素材下载限定在学术研究语境。未找到对全部视频帧、驾驶员问题及双语派生问答的统一再发布许可。",
            "Page 4 describes academic-only downloading of video-platform material. Rights to redistribute all frames, driver questions and derived bilingual QA remain unconfirmed."
          ],
          "extra": "https://github.com/Lane315/IntelliCockpitBench/tree/e58972e7807f70685cb160c795b82917dd1d8e9c/Evaluation/data",
          "checked": "2026-12-17"
        }
      }
    ]
  },
  "ivista-cabin": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 2026 D · 5.2–5.3。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 2026 D · 5.2–5.3. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=14"
        }
      ]
    }
  },
  "ivista-outside": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 5.2.2.2 a / Table 12。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 5.2.2.2 a / Table 12. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=22"
        }
      ]
    }
  },
  "ivista-remote": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 5.3.1.2 / Table 28。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 5.3.1.2 / Table 28. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=27"
        }
      ]
    }
  },
  "ivista-ui-time": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 5.2.2.1 d · Equation 6。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 5.2.2.1 d · Equation 6. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=21"
        }
      ]
    }
  },
  "ivista-voice-control": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 5.1.3 · A.2 / Table 4。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 5.1.3 · A.2 / Table 4. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=12"
        }
      ]
    }
  },
  "ivista-wake": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 VTS-TP-A1-2023 §5.1.1。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See VTS-TP-A1-2023 §5.1.1. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20250402/e9ccd172dcb69a78481ed0e538d3a6b7.pdf#page=11"
        }
      ]
    }
  },
  "ivista-zone-2026": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf",
          "note": [
            "版本取自 IVISTA 规程。定位到 5.2.2.1 f · Table 11。对照实测报告时另查车型、车机版本与测试条件。",
            "The edition follows the IVISTA protocol. See 5.2.2.1 f · Table 11. Check trim, infotainment version and test conditions in the field report."
          ],
          "extra": "https://autoindex.org.cn/upload/default/20261103/57d16a682db296c96bcb00148a079ca2.pdf#page=22"
        }
      ]
    }
  },
  "jaquad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/SkelterLabsInc/JaQuAD/blob/05600ff310a0970823e70f82f428893b85c71ffe/data/dev/jaquad_dev_0000.json",
          "note": [
            "0.1.0 只核对了公开开发文件的内部字段。无法据此确定隐藏分区版本。",
            "0.1.0 is verified in the public development files only. The hidden split version is unconfirmed."
          ]
        }
      ]
    }
  },
  "jcommonsenseqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/yahoojapan/JGLUE/tree/6f071c09316baae89c3d083a90985b4b1cb9968c/datasets/jcommonsenseqa-v1.3",
          "note": [
            "v1.3 是日语常识问答数据目录的版本，含带标签测试集。另记提示模板与判分方法。",
            "v1.3 names the Japanese commonsense dataset with labeled test items. Record prompt format and scoring separately."
          ]
        }
      ]
    }
  },
  "klue": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/KLUE-benchmark/KLUE/releases/tag/v1.1.0",
          "note": [
            "v1.1.0 涉及 NER 的 NFKC 规范化以及多个任务的修订。请使用同一版本的文本和标签。",
            "v1.1.0 brings NFKC normalization for NER and task fixes. Pair text and labels from the same release."
          ],
          "extra": "https://github.com/KLUE-benchmark/KLUE/tree/3efd98708a40ff49251fddde35453f8fbb11f536/klue_benchmark"
        }
      ]
    }
  },
  "kmmlu": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/tree/d61b3f19e552c576bf5960dd24289763edc36a88/data",
          "note": [
            "复查 45 份测试文件的 35,030 条记录。按题干去重剩 35,006 种文本，加上答案编号和四个选项后有 35,017 种组合。保留学科和行号，另报重复选项的处理规则。",
            "Across 35,030 test rows in 45 files there are 35,006 distinct questions and 35,017 combinations of question, answer key and options. Keep the subject and row and report the policy for duplicate options."
          ],
          "extra": "https://huggingface.co/datasets/HAERAE-HUB/KMMLU/blob/d61b3f19e552c576bf5960dd24289763edc36a88/data/Aviation-Engineering-and-Maintenance-test.csv"
        }
      ]
    }
  },
  "kobest": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/skt/kobest_v1/tree/a5ea15e3ac77ed694b79f6204eb31889a2ba989f",
          "note": [
            "v1 来自官方分发标识 kobest_v1。请以五项任务各自的测试文件固定样本范围。",
            "v1 follows the publisher’s kobest_v1 dataset name. Pin each of the five task files to specify test membership."
          ]
        }
      ]
    }
  },
  "korquad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://korquad.github.io/",
          "note": [
            "按 2.1 的训练、开发文件固定长文及网页结构。记录采用的开发题数。",
            "Use the 2.1 training and development files and retain document structure. Report the number of development items."
          ]
        }
      ]
    }
  },
  "lambada": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/2630551",
          "note": [
            "保留最初归档的开发与测试段落。记录大小写和末词截断规则。",
            "Use development and test passages from the original archive. Document case and final-word boundaries."
          ]
        }
      ]
    }
  },
  "law-citation-cn": {
    "versionScope": "corpus",
    "versionUrl": "https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/questions.json",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/vickywu97/legal-hallucination-bench/blob/e27576041e6d6308c3c3f801ed8f1cebb7e2f42c/questions.json",
          "note": [
            "questions.json 内部版本为 1.4。复测法规引用时再注明所用法规的生效日期。",
            "The questions.json metadata specifies 1.4. For citation checks, record the effective dates of the laws used."
          ]
        }
      ]
    }
  },
  "lecard-v2": {
    "updated": "2024-09-29",
    "change": [
      "全案查询由 context 长文本改为含标题、事实、裁判结果等字段的结构化记录。800 个查询 ID 保留，读取需按 ID 对齐。",
      "Full-case queries moved from context strings to structured fields including title, facts and judgment. Match by ID across all 800 queries."
    ],
    "links": {
      "update": "https://github.com/THUIR/LeCaRDv2/commit/476f67fc68871bdc8f2967d029bd002c4b2c838e"
    },
    "previousUpdate": {
      "date": "2023-07-15",
      "change": [
        "测试相关性标注由 19,119 行缩至 3,896 行，保留的行均可在前一版找到。",
        "Test relevance judgments dropped from 19,119 to 3,896 rows. Every retained row was in the previous file."
      ],
      "url": "https://github.com/THUIR/LeCaRDv2/commit/e671d7942ef9419186e1a6cbb1d6df2dbd84a550"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/THUIR/LeCaRDv2/blob/3326485a6c41f8aeda15502fea24e658f8fab746/README.md#L46-L60",
          "note": [
            "全案字段变化只影响 query_allcontext.json。测试查询文件有 160 个查询，测试标注文件覆盖 159 个 ID。需约定无标注查询的处理办法。",
            "The schema change concerns query_allcontext.json. The test query file has 160 queries while the test judgments cover 159 IDs. Specify how unjudged queries enter the denominator."
          ],
          "extra": "https://github.com/THUIR/LeCaRDv2/commit/e671d7942ef9419186e1a6cbb1d6df2dbd84a550"
        }
      ]
    }
  },
  "legalbench-rag": {
    "version": "LegalBench-RAG-mini",
    "versionScope": "split",
    "versionUrl": "https://arxiv.org/pdf/2408.10343#page=6",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://arxiv.org/pdf/2408.10343#page=6",
          "note": [
            "论文表 3 按四个来源各取 194 条，共 776 条。请注明采样代码、文档切分办法及检索预算。",
            "Table 3 covers 194 queries per source, 776 in all. Record the sampler, document chunking and retrieval budget."
          ],
          "extra": "https://github.com/zeroentropy-ai/legalbenchrag/blob/431bc8f2488a81569ab7259fa633dcc50ab77f9a/legalbenchrag/benchmark.py#L20-L25"
        }
      ]
    },
    "updated": "2024-08-14",
    "change": [
      "加入 mini 抽样流程，将各子集上限设为 194 条，并按来源文档组织样例。",
      "Added the mini sampling procedure with a 194-query cap per collection and document-based grouping."
    ],
    "links": {
      "update": "https://github.com/zeroentropy-ai/legalbenchrag/commit/0c970031d6f0b514c93d4ac9cf056d7259784698"
    },
    "toolHistory": [
      {
        "tool": "LegalBench-RAG",
        "date": "2024-08-15",
        "change": [
          "增加分来源结果列和 CSV 导出，可分别查看各组查准率和召回率。",
          "Added per-source precision and recall reporting and CSV export."
        ],
        "url": "https://github.com/zeroentropy-ai/legalbenchrag/commit/b5538d02150ec7cad927dcc37cf006d5b595afaf"
      }
    ]
  },
  "lexbench-web-fetch": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/blob/d11b06c8577e79ebc42ce673b6d221e56de4659d/VERSIONING.md#L79",
          "note": [
            "v5.0.0 定义两个样本组。固定任务清单并另记网页抓取时间，动态站点返回的内容可能变化。",
            "v5.0.0 defines two cohorts. Pin the task manifest and record the retrieval time because live responses can change."
          ],
          "extra": "https://huggingface.co/datasets/Lexmount/LexBench-Web-Fetch/resolve/d11b06c8577e79ebc42ce673b6d221e56de4659d/data/category-balanced.jsonl"
        }
      ]
    }
  },
  "livebench": {
    "versionScope": "distribution",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/LiveBench/LiveBench/blob/8f14b5f504170703b78a468f95c0e27feaa39c1c/README.md",
          "note": [
            "v1-final 是旧版仓库的历史标签。还需注明参与的任务、题集月份及计分程序。",
            "v1-final is a historical repository tag. Record the selected tasks, question months and grader alongside it."
          ],
          "extra": "https://github.com/LiveBench/LiveBench/blob/1d1006a0d10ece52c2e706f8a208a659b5bbb96f/README.md"
        }
      ]
    }
  },
  "livecodebench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/LiveCodeBench/LiveCodeBench/blob/28fef95ea8c9f7a547c8329f2cd3d32b92c1fa24/README.md",
          "note": [
            "release_v6 指累计题单。复测还要记录选用的起止日期和编程语言。",
            "release_v6 names the cumulative problem set. Also specify the sampling interval and programming language."
          ]
        }
      ]
    }
  },
  "locomo": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/snap-research/locomo/issues/23#issuecomment-3916421856",
          "note": [
            "项目协作者在 2026 年 2 月讨论新版和统一裁判提示，未据此认定已经发布。现版 1,986 条问答中有 12 组在同一对话内题干重复，保留对话和题目位置。",
            "A collaborator discussed a new edition and judge prompt in February 2026. This does not establish a release. The current 1,986 entries include 12 pairs of repeated questions within a conversation. Preserve question positions."
          ],
          "extra": "https://github.com/snap-research/locomo/blob/3eb6f2c585f5e1699204e3c3bdf7adc5c28cb376/data/locomo10.json"
        }
      ]
    }
  },
  "longbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/zai-org/LongBench/tree/5e628be450b7e67fb7ae6e201bd6d8f7056f7672",
          "note": [
            "v1 覆盖首版任务库。常规集与 LongBench-E 的任务和样本数不同，复测需写明选用的文件。",
            "v1 covers the original corpus. Standard and LongBench-E differ in task mix and sample counts. Specify which files you used."
          ]
        }
      ]
    }
  },
  "longbench-write": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/THUDM/LongWriter/blob/447539b356a8b09760b51eca876e19b6fc1f2dd7/evaluation/longbench_write_en.jsonl",
          "note": [
            "英文文件的 60 条记录都能在 120 条评测指令中逐条匹配。使用英文子集也要确认评测指令的授权范围，不能沿用训练集的条款。",
            "All 60 English records match entries in the 120-item evaluation file. Check evaluation prompt rights even for the English subset. Training-data terms alone do not establish them."
          ],
          "extra": "https://github.com/THUDM/LongWriter/blob/447539b356a8b09760b51eca876e19b6fc1f2dd7/evaluation/longbench_write.jsonl"
        }
      ]
    }
  },
  "longmemeval": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned/blob/98d7416c24c778c2fee6e6f3006e7a073259d48f/README.md",
          "note": [
            "以作者的清理版为准。除 S、M、Oracle 配置外要保留修订号，个别证据标记仍待确认。",
            "Pin the cleaned release and revision alongside S, M or Oracle. Some evidence labels remain under review."
          ],
          "extra": "https://github.com/xiaowu0162/LongMemEval/blob/9e0b455f4ef0e2ab8f2e582289761153549043fc/README.md"
        },
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned/blob/98d7416c24c778c2fee6e6f3006e7a073259d48f/longmemeval_oracle.json",
          "note": [
            "核对 Oracle 文件的 500 个不同题号。176 题只给一段会话，另 324 题给两到六段。会话数不代表逐轮都有证据标记，51a45a95 的遗漏仍需核实。",
            "Of 500 distinct Oracle IDs, 176 have one session and 324 have two to six. Session counts do not guarantee complete turn-level annotations. The report on 51a45a95 remains relevant."
          ],
          "extra": "https://github.com/xiaowu0162/LongMemEval/issues/22#issuecomment-3682999784"
        }
      ]
    }
  },
  "lrs2": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.robots.ox.ac.uk/~vgg/data/lip_reading/lrs2.html",
          "note": [
            "按 LRS2 的 BBC 语音视频文件识别，核对下载包校验值和说话片段范围。",
            "Use LRS2 BBC audiovisual files. Check the archive digests and selected utterances."
          ]
        }
      ]
    }
  },
  "m2met": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.openslr.org/119/",
          "note": [
            "ICASSP 2022 标识会议转写挑战届次。需区分说话人分离和转写赛道。",
            "ICASSP 2022 denotes the challenge edition. Separate diarization from transcription."
          ]
        }
      ]
    }
  },
  "mac-slu": {
    "updated": "2025-12-01",
    "change": [
      "作者发布 ICL 参考标签与评分脚本，分别计算整体匹配、意图准确率和槽位 F1。",
      "The ICL release added reference labels and a scorer for exact match, intent accuracy and slot F1."
    ],
    "links": {
      "update": "https://github.com/Gatsby-web/MAC_SLU/commit/7b9ce7f1e16641c006720f6b9e673dec9c8329ea"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/Gatsby-web/MAC_SLU/blob/d54453f63e0dc57b17d3cb2cfea35fb7da6a4489/README.md#L68-L82",
          "note": [
            "先生成预测，再用 metrics.py 和 icl_label.jsonl 评分。该日期指可用评分材料的补齐。",
            "Generate predictions, then score against icl_label.jsonl with metrics.py. The date marks completion of the scoring materials."
          ],
          "extra": "https://github.com/Gatsby-web/MAC_SLU/commit/87eba90480c34113f43fa3b9a73fe3bc94da5119"
        },
        {
          "kind": "limit",
          "url": "https://huggingface.co/datasets/Gatsby1984/MAC_SLU/blob/a6ff836e735de975451dfccefa33237d9dd7f2b5/label/test_set.jsonl#L676",
          "note": [
            "按测试转写的 id 对齐音频和语义标签。涉及本地服务的语句只能证明该语境有样例。",
            "Match audio and semantics by transcript id. The local examples establish only partial coverage."
          ]
        }
      ]
    },
    "region": [
      "CN"
    ],
    "regionNote": [
      "测试集中的部分出行指令涉及中国本地服务。例如 ID 676 是天安门导航，1132 是成都当日尾号限行查询。按意图和槽位判分，未测实车执行。",
      "Some test commands cover local services in China. ID 676 concerns routing to Tiananmen and ID 1132 concerns Chengdu’s plate restrictions. These are intent and slot tests, with no physical execution check."
    ],
    "regionUrl": "https://huggingface.co/datasets/Gatsby1984/MAC_SLU/blob/a6ff836e735de975451dfccefa33237d9dd7f2b5/label/test_set.jsonl#L1132"
  },
  "magicdata-ramc": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "distribution",
          "url": "https://www.openslr.org/123/",
          "note": [
            "OpenSLR 资源编号 SLR123。锁定 MagicData-RAMC 自然对话语料，复测时标明评测分区。",
            "OpenSLR resource ID SLR123. Use the MagicData-RAMC conversational corpus and name the evaluation split."
          ]
        }
      ]
    }
  },
  "masakhaner-sw": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/masakhane-io/masakhane-ner/tree/main/MasakhaNER2.0",
          "note": [
            "2.0 标记 MasakhaNER 语料，swa 限定斯瓦希里语。训练集格式有过修订，应保留文件快照。",
            "2.0 identifies the MasakhaNER corpus and swa selects Swahili. Retain the file snapshot because training formatting changed."
          ],
          "extra": "https://github.com/masakhane-io/masakhane-ner/tree/ba5843cd08aa491d5f96a5e809e71eb9ec461391/MasakhaNER2.0/data/swa"
        }
      ]
    }
  },
  "mathbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/open-compass/MathBench/releases/tag/v0.1.0",
          "note": [
            "发布标签 v0.1.0 对应完整数据包 mathbench_v1.zip。请另记所用解析和判分程序的版本。",
            "Release v0.1.0 distributes the complete mathbench_v1.zip corpus. Record the parser and scorer revisions separately."
          ]
        }
      ]
    }
  },
  "mera": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ai-forever/MERA/releases/tag/v1.1.0",
          "note": [
            "v1.1.0 对应旧框架的发布标签。请核对旧题集和旧版计分流程，避免套用新榜口径。",
            "v1.1.0 tags the legacy framework. Use the legacy data and scoring setup for historical comparisons."
          ],
          "extra": "https://huggingface.co/datasets/ai-forever/MERA/tree/e9628afed9c1da102066e80e9e844621613fa3cf/data"
        }
      ]
    }
  },
  "minif2f": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/openai/miniF2F/blob/4e433ff5cadff23f9911a2bb5bbab2d351ce5554/README.md",
          "note": [
            "v1 分支固定命题集合。另记证明助手、工具链与验证和测试切分。",
            "The v1 branch fixes the statements. Specify the proof assistant, toolchain and validation or test split."
          ]
        }
      ]
    }
  },
  "mle-bench": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/openai/mle-bench/blob/3f3a50b15ed3a7362562dd3153bae373dde8f4d5/README.md",
          "note": [
            "v1 是原评测设置。引用固定的 75 项竞赛时记录环境和每项时间限额。",
            "v1 denotes the original evaluation setup. For the 75 competitions, specify the environment and per-task time limits."
          ]
        }
      ]
    }
  },
  "mlqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/facebookresearch/MLQA/blob/24bf470b2e68f2bfb93b2fd31c370bb8ee18d9ed/README.md",
          "note": [
            "V1 标记多语问答发布包。问题语言和上下文语言需要分别记录。",
            "V1 identifies the multilingual QA archive. Record question and context languages independently."
          ]
        }
      ]
    }
  },
  "mmbench": {
    "versionScope": "corpus",
    "versionUrl": "https://github.com/open-compass/VLMEvalKit/blob/f8b4c790fb5de069a302269f0228770720ca326f/vlmeval/dataset/image_mcq.py#L66-L72",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/open-compass/VLMEvalKit/blob/f8b4c790fb5de069a302269f0228770720ca326f/vlmeval/dataset/image_mcq.py#L66-L72",
          "note": [
            "加载器为 v1.1 分别指定中英文的开发和测试 TSV。选择 V11 文件，核对对应校验值。",
            "The loader defines distinct English and Chinese development and test TSVs for v1.1. Select the V11 files and check their digests."
          ],
          "extra": "https://mmbench.opencompass.org.cn/leaderboard"
        }
      ]
    }
  },
  "mmlu-zh": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/openai/simple-evals/blob/main/multilingual_mmlu_benchmark_results.md",
          "note": [
            "ZH-CN 指 OpenAI 的简体中文译本。注明翻译来源、题目文件和答题协议。",
            "ZH-CN selects OpenAI’s Simplified Chinese translation. Record translation source, item file and answering protocol."
          ],
          "extra": "https://openaipublic.blob.core.windows.net/simple-evals/mmlu_ZH-CN.csv"
        }
      ]
    }
  },
  "mmmu": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/MMMU/MMMU",
          "note": [
            "此项选用原版 MMMU。按学科与题型记录，不混入 MMMU-Pro。",
            "Use the original MMMU and specify subject and question type. Keep MMMU-Pro separate."
          ]
        }
      ]
    }
  },
  "mnli": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://courant.nyu.edu/~sbowman/multinli/",
          "note": [
            "1.0 为语料版本。验证匹配域与跨域表现时，分别使用两份开发文件。",
            "1.0 identifies the corpus. Use the two development files for matched and mismatched genres."
          ]
        }
      ]
    }
  },
  "motchallenge": {
    "versionScope": "corpus",
    "versionUrl": "https://motchallenge.net/data/MOT17/",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://motchallenge.net/data/MOT17/",
          "note": [
            "MOT17 对同组序列提供多种检测结果。注明输入检测器和跟踪模式。",
            "MOT17 supplies several detection inputs for the same sequences. Record detector and tracking mode."
          ]
        }
      ]
    }
  },
  "mpii-pose": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.mpi-inf.mpg.de/departments/computer-vision-and-machine-learning/software-and-datasets/mpii-human-pose-dataset/download",
          "note": [
            "Version 1.0 是图片与姿态标注版本。保留官方训练测试归属和关节可见性。",
            "Version 1.0 identifies images and pose labels. Preserve the official split and joint visibility."
          ]
        }
      ]
    }
  },
  "mteb": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/embeddings-benchmark/mteb/releases/tag/2.28.6",
          "note": [
            "2.28.6 标记 MTEB 软件版本。任务注册、语种和实际数据修订号需要单独记录。",
            "2.28.6 is the MTEB software release. Record the task registry, language and actual dataset revision separately."
          ],
          "extra": "https://github.com/embeddings-benchmark/mteb/blob/d1383a3d94681445be4e3335236f9e96de5dd700/mteb/benchmarks/benchmarks/benchmarks.py"
        }
      ]
    }
  },
  "multi-news": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/alexfabbri/multi_news/blob/38cb206959a2cca3aa49858914fba76258a3dcaf/data/test.src.cleaned",
          "note": [
            "按行对齐测试输入、摘要和原仓库编号，三者各 5,622 行，空输入在第 4,737 行，对应编号文件同一行是 166451。摘要有 865 个字符，不能单侧删行。",
            "Inputs, summaries and the original ID file each have 5,622 rows. The empty input is line 4,737. The same line in the ID file is 166451 and the summary has 865 characters. Never drop a line from one side only."
          ],
          "extra": "https://github.com/Alex-Fabbri/Multi-News/blob/50615eae2d20c44666197a9c76a1b4317afc382d/data/ids/test.id#L4737"
        }
      ]
    }
  },
  "multieurlex": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/5363165",
          "note": [
            "1.0.0 对应原始多语法规归档。对齐标签层级、语言和时间切分。",
            "1.0.0 is the original multilingual law archive. Match label level, language and temporal split."
          ]
        }
      ]
    }
  },
  "musdb": {
    "toolHistory": [
      {
        "tool": "musdb",
        "date": "2023-11-24",
        "change": [
          "读取音频时保留指定的采样率。此修改属于加载器，STEMS 文件另按 Zenodo 版本固定。",
          "The loader retains the selected sample rate. Pin the STEMS files independently by Zenodo release."
        ],
        "url": "https://github.com/sigsep/sigsep-mus-db/commit/8e60ff0b040c57463c621f1a87b41dfab664f7e5"
      }
    ],
    "versionScope": "corpus",
    "versionUrl": "https://zenodo.org/records/1117372",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/1117372",
          "note": [
            "按 Zenodo 1.0.0 标准包复测，单列音频编码。HQ 采用独立发布。",
            "Use the standard Zenodo 1.0.0 archive and specify encoding. HQ has a separate release."
          ],
          "extra": "https://sigsep.github.io/datasets/musdb.html"
        }
      ]
    }
  },
  "musique": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/StonyBrookNLP/musique/blob/922ac98f19a201998dbdae6d7f2887a5258dbdeb/download_data.sh",
          "note": [
            "v1.0 是下载脚本指定的包。注明选用的可回答或含拒答任务及支持段落配置。",
            "v1.0 names the configured archive. Specify answerability and supporting paragraph settings."
          ]
        }
      ]
    }
  },
  "mustc": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://aclanthology.org/2026.acl-long.80.pdf#page=5",
          "note": [
            "两处 FBK 旧地址本次分别返回 HTTP 403 和 404。论文另有停止分发的说明。翻译、转录和原始语音涉及不同材料，无法由其中一种的可读性确认整套可下载。",
            "Two earlier FBK links returned HTTP 403 and 404 here. The paper separately reports discontinued distribution. Access to translations or transcripts does not establish access to the original audio."
          ],
          "extra": "https://aclanthology.org/2025.acl-long.157.pdf#page=1"
        }
      ]
    }
  },
  "nadi": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/UBC-NLP/nadi/blob/1eff5413e893471e3b002b62cac6bf727a6a3016/README.md",
          "note": [
            "2021 届任务按国家、省级地区使用不同的标签集合。记录实际使用的粒度。",
            "The 2021 challenge has different country and province label sets. Report the chosen level."
          ]
        }
      ]
    }
  },
  "native-chinese-reader": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://sites.google.com/view/native-chinese-reader",
          "note": [
            "2021 海华杯标识阅读材料所属比赛。复测保留题号与候选选项顺序。",
            "Hai Hua 2021 identifies the competition. Retain the question IDs and choice order."
          ]
        }
      ]
    }
  },
  "newsqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/Maluuba/newsqa/blob/d5bb9e9640e2ed7a31e209393376549d737d276b/maluuba/newsqa/data_generator.py",
          "note": [
            "v1 是重建程序所读写的问答标注。文章文本需另行核对来源与版本。",
            "v1 identifies the annotations used by the reconstruction script. Verify article source and version separately."
          ]
        }
      ]
    }
  },
  "nocaps": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://nocaps.org/download",
          "note": [
            "v0.1 标识图像描述数据，复测需保留验证或测试划分及域别。",
            "v0.1 labels the caption data. Preserve the selected split and domain."
          ]
        }
      ]
    }
  },
  "norec": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ltgoslo/norec/tree/v2.1",
          "note": [
            "以 2.1 标签下的评论及划分为准。引用主分支统计前先对齐文件。",
            "Use reviews and splits from tag 2.1. Check file equivalence before citing main branch counts."
          ]
        }
      ]
    }
  },
  "norquad": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/README.md#L57-L71",
          "note": [
            "奥斯陆大学语言技术组另外发布了 472 题的公开测试分区。自 2024-02-04 上传起，所查首版和当前版 Parquet 文件摘要一致。仅将这个明确分区记为稳定。",
            "The University of Oslo Language Technology Group also publishes a defined test split of 472 questions. The first upload on February 4, 2024 and the checked revision have identical Parquet digests. Only this split is marked stable."
          ],
          "extra": "https://huggingface.co/datasets/ltg/norquad/commit/a3b24265a7b3f7816f78ead972952fbe2b692b34"
        },
        {
          "kind": "comparison",
          "url": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
          "note": [
            "逐行比较，472 道题的顺序、上下文、题干、答案文字、字符起点全部一致。Parquet 以文档号、题号、答案号组成 472 个唯一键。原 JSON 只有 469 个不同题号，不能只用题号。",
            "All 472 rows match in order, context, question, answer text and start offset. The Parquet IDs combine document, question and answer into 472 unique keys. The original JSON has only 469 distinct question IDs. Preserve the full key."
          ],
          "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json"
        }
      ]
    },
    "updated": "2024-02-04",
    "change": [
      "发布含复合编号的 Parquet 测试分区，逐题映射可避开原 JSON 的三组重号。题目内容未变。",
      "A test release with composite Parquet IDs allows unambiguous mapping of three colliding JSON IDs. Question content is unchanged."
    ],
    "links": {
      "update": "https://huggingface.co/datasets/ltg/norquad/commit/a3b24265a7b3f7816f78ead972952fbe2b692b34",
      "data": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
      "docs": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/README.md"
    },
    "status": "fixed",
    "maintenanceScope": "split",
    "maintenanceUrl": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/README.md#L107-L111",
    "maintenance": [
      "稳定范围为 ltg/norquad 的 test 文件，共 472 个复合编号。原仓库 JSON 的 326、737、2847 仍重复。切换格式后需同步转换预测键，保留原版追溯。",
      "Stability applies to the ltg/norquad test file with 472 composite keys. The original JSON still repeats 326, 737 and 2847. Convert prediction keys when changing formats and preserve the source mapping."
    ],
    "partition": "ltg/norquad · test",
    "partitionUrl": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
    "partitionNote": [
      "公开测试分区 472 题。逐题使用完整 id，答案偏移已逐项核对。",
      "The 472-row public test split. Use the full id. All answer offsets were checked."
    ],
    "snapshotRef": {
      "kind": "data",
      "url": "https://huggingface.co/datasets/ltg/norquad/tree/be5b02011e6d8752797e75452732c36a3475b657",
      "ref": "be5b02011e6d8752797e75452732c36a3475b657"
    },
    "accessNote": [
      "优先用 Parquet 的完整复合 ID 自测。若用仓库的 SQuAD 脚本，请同时把问题和预测转换成一致的 JSON 结构与键。",
      "Use full composite IDs for local evaluation. For the SQuAD script, convert both questions and predictions to its JSON layout and matching keys."
    ],
    "accessUrl": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
    "references": [
      {
        "label": [
          "评分实现读取原始题号的位置",
          "Where the evaluation code reads original IDs"
        ],
        "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py#L654-L664"
      },
      {
        "label": [
          "新闻测试文件 · 238 题",
          "News test · 238 items"
        ],
        "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/news/test_dataset_flattened.json"
      },
      {
        "label": [
          "维基测试文件 · 234 题",
          "Wikipedia test · 234 items"
        ],
        "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/wiki/test_dataset_flattened.json"
      },
      {
        "label": [
          "原 JSON · 注意重号",
          "Original JSON · repeated IDs"
        ],
        "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json"
      },
      {
        "label": [
          "上传时的 test 文件",
          "Original test upload"
        ],
        "url": "https://huggingface.co/datasets/ltg/norquad/blob/a3b24265a7b3f7816f78ead972952fbe2b692b34/data/test-00000-of-00001.parquet"
      }
    ],
    "availability": [
      {
        "scope": [
          "测试问答 · 472 题",
          "Test QA · 472 questions"
        ],
        "source": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json",
        "questions": "open",
        "answers": "open"
      },
      {
        "scope": [
          "评测程序",
          "Evaluation code"
        ],
        "source": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py",
        "scorer": "open",
        "code": "open"
      },
      {
        "scope": [
          "论文中的实验",
          "Paper results"
        ],
        "source": "https://aclanthology.org/2023.nodalida-1.17/",
        "results": "open"
      },
      {
        "scope": [
          "LTG · test · 复合编号",
          "LTG · test · composite IDs"
        ],
        "source": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
        "questions": "open",
        "answers": "open"
      }
    ],
    "paths": [
      {
        "scope": [
          "LTG · test · 复合编号",
          "LTG · test · composite IDs"
        ],
        "langs": [
          "nb"
        ],
        "access": [
          "self",
          "offline"
        ],
        "rows": [
          3,
          1
        ],
        "checked": "2026-12-18",
        "runtime": {
          "flags": [
            "rules",
            "localScore"
          ],
          "note": [
            "按完整 ID 导出字符串答案，保留上下文和字符起点。使用原仓库评分器前先适配文件格式和键。",
            "Use the full ID for predictions, retaining the context and span offsets. Adapt the file format and IDs before using the original grader."
          ],
          "url": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
          "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py"
        },
        "volume": {
          "count": 472,
          "unit": "item",
          "note": [
            "472 个唯一 ID，各有一条参考答案。",
            "472 unique IDs with one answer each."
          ],
          "url": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet"
        },
        "repository": {
          "name": "CC0 1.0",
          "repo": "ltgoslo/NorQuAD",
          "note": [
            "此文件标明仓库所用的许可。请另查具体分区、上游素材和附带程序是否采用相同条件。",
            "This is the license file at the repository root. Verify the terms for each split, upstream asset and accompanying tool separately."
          ],
          "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/LICENSE"
        },
        "license": {
          "policy": "mixed",
          "name": "CC0 1.0",
          "note": [
            "数据卡列 CC0 1.0，仍须分别核对新闻与维基来源的上游权利。",
            "The card lists CC0 1.0. Check upstream rights to the news and Wikipedia material separately."
          ],
          "url": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/README.md#L57-L65",
          "extra": "https://huggingface.co/datasets/ltg/norquad/blob/be5b02011e6d8752797e75452732c36a3475b657/data/test-00000-of-00001.parquet",
          "terms": "https://creativecommons.org/publicdomain/zero/1.0/",
          "checked": "2026-12-18"
        }
      },
      {
        "scope": [
          "NorQuAD · all/test",
          "NorQuAD · all/test"
        ],
        "langs": [
          "nb"
        ],
        "access": [
          "self",
          "offline"
        ],
        "rows": [
          0,
          1
        ],
        "checked": "2026-12-16",
        "runtime": {
          "flags": [
            "rules",
            "localScore"
          ],
          "note": [
            "按文章和问题位置保留重复 ID 的不同题目及多条参考，对齐答案片段后算 EM 和 F1。用 ID 作唯一键会漏题。",
            "Preserve distinct questions with repeated IDs using article and question positions. Keep multiple references for span EM and F1. ID-only keys lose examples."
          ],
          "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json",
          "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/evaluation/squad.py"
        },
        "volume": {
          "count": 472,
          "unit": "item",
          "note": [
            "以测试文件题目行计。只有 469 个不同 ID，按行核对预测。",
            "Test questions by row. With only 469 distinct IDs, verify predictions row by row."
          ],
          "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json"
        },
        "repository": {
          "name": "CC0 1.0",
          "repo": "ltgoslo/NorQuAD",
          "note": [
            "此文件标明仓库所用的许可。请另查具体分区、上游素材和附带程序是否采用相同条件。",
            "This is the license file at the repository root. Verify the terms for each split, upstream asset and accompanying tool separately."
          ],
          "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/LICENSE"
        },
        "license": {
          "policy": "mixed",
          "name": "CC0 1.0",
          "note": [
            "作者仓库附 CC0 1.0，并直接包含测试文件。请同时核对上游百科文本的权利。",
            "The authors’ repository includes the test files and a CC0 1.0 dedication. Check source encyclopedia rights independently."
          ],
          "url": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/LICENSE",
          "extra": "https://github.com/ltgoslo/NorQuAD/blob/701f7db6a51f0264a282ce1ff8e59580251b391e/data/evaluation/all/test_dataset_flattened.json",
          "terms": "https://creativecommons.org/publicdomain/zero/1.0/"
        }
      }
    ]
  },
  "nuscenes": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/nutonomy/nuscenes-devkit/blob/b40adc467b919192899405d9b77871afee8efa07/python-sdk/nuscenes/eval/detection/evaluate.py",
          "note": [
            "v1.0 对应加载器里的数据，不同规模及分区后缀另记。",
            "v1.0 identifies data in the loader. Record the size and split suffix."
          ]
        }
      ]
    }
  },
  "ocrbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/Yuliang-Liu/MultimodalOCR/blob/c84303246e6a1a467ade2983f61349b8e2a8851d/README.md",
          "note": [
            "按 v2 的中英文任务和场景清单复测，初版另有目录和题量。",
            "Use the v2 task and language inventory. The original release has its own directory and item count."
          ]
        }
      ]
    }
  },
  "okvqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://okvqa.allenai.org/download.html",
          "note": [
            "1.1 针对问答标注。请锁定对应图像 ID 与答案归一化程序。",
            "1.1 identifies annotations. Pin matching image IDs and answer normalization."
          ]
        }
      ]
    }
  },
  "openbookqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://s3-us-west-2.amazonaws.com/ai2-website/data/OpenBookQA-V1-Sep2018.zip",
          "note": [
            "下载包为 2018 年 9 月 V1。Main 与 Additional 包含对应问题，新增说明不应重复计题。",
            "The archive is V1 from September 2018. Main and Additional cover corresponding questions. Do not count extra fields as new items."
          ]
        },
        {
          "kind": "terms",
          "url": "https://s3-us-west-2.amazonaws.com/ai2-website/data/OpenBookQA-V1-Sep2018.zip",
          "note": [
            "压缩包内两份测试表的 500 个题号、题干和答案键逐条同序。增强版另含证据字段。许可问题单仍未解决，不能推断额外证据也允许转发。",
            "The two test variants in the archive align on 500 IDs, stems and answer keys in order. The complete variant adds supporting evidence. The outstanding license issue leaves redistribution of those fields unresolved."
          ],
          "extra": "https://github.com/allenai/OpenBookQA/issues/7"
        }
      ]
    }
  },
  "osworld": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://osworld-v1.xlang.ai/",
          "note": [
            "原始发行的任务与执行器配套使用，另记虚拟机镜像和恢复方式。",
            "Use tasks and the executor from the original edition. Specify the VM image and reset procedure."
          ]
        }
      ]
    }
  },
  "osworld-verified": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://xlang.ai/blog/osworld-verified",
          "note": [
            "Verified 对应任务与验证流程的修订版。清单、验证器及桌面镜像仍需一同固定。",
            "Verified refers to the revised tasks and validation protocol. Pin the manifest, evaluators and desktop image together."
          ],
          "extra": "https://github.com/xlang-ai/OSWorld/blob/824274da89357f35f0be3d2dcb5c1f568c0ebf80/evaluation_examples/test_all.json"
        }
      ]
    }
  },
  "page2ai": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/igorsaevets/page2ai-benchmark/blob/5d2524ade05420c6a22f29dafae99ff7bc94cdaa/protocol-v2/PROTOCOL.md",
          "note": [
            "v0.2 标记评测协议。比较时固定网页、执行日期与请求设置。",
            "v0.2 identifies the protocol. Keep the page list, evaluation date and request settings with each comparison."
          ]
        }
      ]
    }
  },
  "partiprompts": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/google-research/parti/blob/5a657978134374ce28973948331b319adef164bd/PartiPrompts.tsv",
          "note": [
            "TSV 有 1,632 条不同提示、12 个类别、11 类挑战及备注。说明页明确提到比较模型。整表转载或将备注用于其他产品前仍需核实许可。",
            "The TSV has 1,632 distinct prompts, 12 categories, 11 challenge labels and notes. The README describes model comparison. Confirm rights before republishing the table or incorporating notes into another product."
          ],
          "extra": "https://github.com/google-research/parti/blob/5a657978134374ce28973948331b319adef164bd/README.md#L41-L47"
        }
      ]
    }
  },
  "paws": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-research-datasets/paws/blob/02b29f3af1143620d1b7f352247e65c0bdd2ec18/README.md",
          "note": [
            "Final 标识带标签的百科分支。保留其他来源的单独分区。",
            "Final identifies the labeled Wikipedia branch. Keep other sources separate."
          ]
        }
      ]
    }
  },
  "pgm": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/google-deepmind/abstract-reasoning-matrices/blob/6d8ae046f32fb30f6baae72a3dbab753ae111c99/README.md#L19-L30",
          "note": [
            "对说明中的八个分包分别请求文件开头，均返回 HTTP 403。请先确认有权取得目标规则分区，再按分区分别记录结果。未测试已授权访问。",
            "Range requests for each of the eight packages returned HTTP 403. Confirm authorized access for the required regime and keep results separate by regime. Authenticated access was not tested."
          ],
          "extra": "https://www.tensorflow.org/datasets/catalog/abstract_reasoning"
        }
      ]
    }
  },
  "piaf": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/etalab-ia/piaf",
          "note": [
            "2020 年 2 月版只对应作者说明的首批法语问题。另记托管修订号与字符偏移处理。",
            "The February 2020 edition identifies the initial French questions. Record the mirror revision and offset handling."
          ]
        },
        {
          "kind": "maintenance",
          "url": "https://www.data.gouv.fr/datasets/piaf-le-dataset-francophone-de-questions-reponses",
          "note": [
            "政府目录介绍写有 9,225 对，v1.2 的文件实数是 9,224 个问题。下载后核对题数和版本，保留原先 2020-02 分区的字符偏移警告。",
            "The government description says 9,225 pairs. The v1.2 file contains 9,224 questions. Verify the actual file and keep the earlier offset warning for the 2020-02 split."
          ],
          "extra": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20210323-174441/piaf-v1.2.json"
        },
        {
          "kind": "comparison",
          "url": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20200617-171245/piaf-v1.1.json",
          "note": [
            "将 ID 当字符串比较，v1.1 的 7,569 个题号与 v1.2 没有交集。按题干和上下文组合对齐，旧版 7,569 个组合全部能在新版找到。答案仍需另核。",
            "As strings the two releases have no IDs in common. All 7,569 question–context pairs from v1.1 are present in v1.2. Check references separately."
          ],
          "extra": "https://static.data.gouv.fr/resources/piaf-le-dataset-francophone-de-questions-reponses/20210323-174441/piaf-v1.2.json"
        }
      ]
    }
  },
  "polemo": {
    "versionScope": "corpus",
    "versionUrl": "https://clarin-pl.eu/dspace/handle/11321/710",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://clarin-pl.eu/dspace/handle/11321/710",
          "note": [
            "2.0 版本同时提供文档和句子单位。固定粒度后再比较情感标签。",
            "Version 2.0 offers document and sentence units. Match granularity before comparing sentiment labels."
          ]
        }
      ]
    }
  },
  "proofwriter": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://aristo-data-public.s3.amazonaws.com/proofwriter/proofwriter-dataset-V2020.12.3.zip",
          "note": [
            "压缩包名给出 V2020.12.3。按推理深度和开放或封闭世界设定拆分报告。",
            "The archive is V2020.12.3. Report reasoning depth and open- or closed-world conditions."
          ]
        }
      ]
    }
  },
  "provbench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://aclanthology.org/2025.acl-long.312.pdf#page=1",
          "note": [
            "沿论文首页给出的路径分别查看项目页和仓库公开接口，均返回 HTTP 404。论文仍可查任务构造和实验结果。未找到可确认同源的公开替代入口。",
            "Both the URL on the first paper page and the public repository endpoint returned HTTP 404. The paper still describes the task and results. No equivalent publisher distribution was confirmed."
          ],
          "extra": "https://aclanthology.org/2025.acl-long.312/"
        }
      ]
    }
  },
  "qangaroo": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://drive.google.com/file/d/1ytVZ4AhubFDOEL7o7XrIRIyhU8g9wvKA/view?usp=drive_open",
          "note": [
            "v1.1 对应发布方的 qangaroo_v1.1.zip。请注明 WikiHop 或 MedHop 及是否遮蔽实体。",
            "v1.1 refers to the publisher’s qangaroo_v1.1.zip. Specify WikiHop or MedHop and whether entities are masked."
          ],
          "extra": "https://aclanthology.org/Q18-1021.pdf#page=6"
        }
      ]
    }
  },
  "qasc": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/datasets/allenai/qasc/blob/a34ba204eb9a33b919c10cc08f4f1c8dae5ec070/data/validation-00000-of-00001.parquet",
          "note": [
            "验证集有 926 个不同 ID 和 902 种题干。22 种题干出现两次，1 种出现三次。加上有序选项后得到 926 种组合。检索库的支持事实覆盖另查。",
            "The 926 validation IDs have 902 question texts. Twenty-two recur twice and one three times. Including the ordered choices yields 926 distinct combinations. Supporting fact coverage still needs a separate retrieval check."
          ],
          "extra": "https://github.com/allenai/qasc/issues/7#issuecomment-1662915230"
        }
      ]
    }
  },
  "qasper": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://qasper-dataset.s3.us-west-2.amazonaws.com/qasper-train-dev-v0.3.tgz",
          "note": [
            "v0.3 在标注修订后发布。核对训练、开发和测试文件是否同版。",
            "v0.3 follows annotation corrections. Check that train, development and test files use matching revisions."
          ]
        }
      ]
    }
  },
  "quac": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://s3.amazonaws.com/my89public/quac/val_v0.2.json",
          "note": [
            "从官方 val_v0.2.json 解析出 1,000 组对话、7,354 轮问答。对话级和问答级分母不同。",
            "The official val_v0.2.json contains 1,000 dialogues with 7,354 turns. Distinguish dialogue and turn denominators."
          ]
        }
      ]
    }
  },
  "quality": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/nyu-mll/quality/blob/f84977c40dbfef70c9cab48037b7becfc8e45f73/README.md",
          "note": [
            "v1.0.1 是数据修订版。区分全量及高难子集，按各自题数报告。",
            "v1.0.1 revises the dataset. Separate the full set and hard subset and report their denominators."
          ]
        }
      ]
    }
  },
  "quarel": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://s3-us-west-2.amazonaws.com/ai2-website/data/quarel-dataset-v1-nov2018.zip",
          "note": [
            "发布包为 2018 年 11 月 v1。每个分区均有 JSON 和 JSONL，两种格式只计一次。",
            "The November 2018 v1 archive includes JSON and JSONL for each split. Count each split once."
          ]
        },
        {
          "kind": "terms",
          "url": "https://s3-us-west-2.amazonaws.com/ai2-website/data/quarel-dataset-v1-nov2018.zip",
          "note": [
            "同一分区的 JSON 和 JSONL 字节完全相同。训练、开发、测试各有 1,941、278、552 条，按分区去重即可。包内未见可用于再分发的明确条款。",
            "JSON and JSONL are byte-identical within each split. Count the 1,941 training, 278 development and 552 test records once each. The archive gives no explicit redistribution terms."
          ]
        }
      ]
    }
  },
  "quartz": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/allenai/quartz/blob/28c1dbb56caf81799296cb17892fa73402e23464/README.md",
          "note": [
            "V1 覆盖项目列出的 3,864 题。固定给定知识句的方式后再比较选项准确率。",
            "V1 covers the listed 3,864 items. Hold the supplied knowledge condition constant when comparing answer accuracy."
          ]
        }
      ]
    }
  },
  "quoref": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://quoref-dataset.s3-us-west-2.amazonaws.com/train_and_dev/quoref-train-dev-v0.1.zip",
          "note": [
            "v0.1 对应训练和开发包。本标识不证明测试集答案开放。",
            "v0.1 identifies train and development files. Test answer availability is a separate question."
          ]
        }
      ]
    }
  },
  "ragtruth": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ParticleMedia/RAGTruth/releases/tag/v1.1",
          "note": [
            "项目将 v1.1 作为预发行数据。训练脚本和生成模型配置另记。",
            "The project labels v1.1 a data prerelease. Track training scripts and generator settings independently."
          ]
        }
      ]
    }
  },
  "readerlm-eval": {
    "versionScope": "model",
    "versionUrl": "https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/",
          "note": [
            "v2 标识接受评测的阅读模型。文章只披露评测任务和部分网页，尚未核实题库版本。",
            "v2 identifies the evaluated reader model. The article describes tasks and selected pages. A dataset release is unverified."
          ]
        },
        {
          "kind": "terms",
          "url": "https://jina.ai/news/readerlm-v2-frontier-small-language-model-for-html-to-markdown-and-json/",
          "note": [
            "定量表比较三项任务，另有网页人工评分。文末 CC BY-NC 4.0 明确指向模型。转发评测页、参考 Markdown 或字段真值，需要核对网页来源和标注条款。",
            "Three tasks are scored quantitatively. Pages also receive manual ratings. The CC BY-NC 4.0 statement names the models. Check source-page and annotation terms before sharing evaluation HTML, reference Markdown or field labels."
          ],
          "extra": "https://huggingface.co/jinaai/ReaderLM-v2"
        }
      ]
    }
  },
  "repositorybench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/Leolty/repobench/blob/e0cfd34c9e7cd8f057efd32b9280b9719ae12a91/README.md",
          "note": [
            "v1.1 更新了代码语料。按语言、仓库和补全上下文记录所用文件。",
            "v1.1 refreshes code data. Record language, repository and completion context."
          ]
        }
      ]
    }
  },
  "rewardbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/allenai/reward-bench/blob/891b11dd9a77412df8fca276c2f0e9ce3ac355e4/README.md",
          "note": [
            "两代评测各有数据与执行流程。引用分数时只选对应版本。",
            "Each generation has its own data and pipeline. Cite the edition used for each score."
          ]
        }
      ]
    }
  },
  "robomind": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/x-humanoid-robomind/RoboMIND",
          "note": [
            "固定 1.2 数据和机器人配置。与较早版本比较时先对齐新增轨迹的覆盖范围。",
            "Pin the 1.2 data and robot setup. Align trajectory coverage before comparing earlier releases."
          ]
        }
      ]
    }
  },
  "robotwin": {
    "versionScope": "environment",
    "versionUrl": "https://github.com/RoboTwin-Platform/RoboTwin/blob/11702113eb0ef07d57222e2de88770d020b925c5/README.md",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/RoboTwin-Platform/RoboTwin/blob/11702113eb0ef07d57222e2de88770d020b925c5/README.md",
          "note": [
            "2.0 标记仿真环境及任务实现。需一并固定场景、随机种子、策略及成功判据。",
            "2.0 identifies the simulator and task implementation. Record scene, seed, policy and success criteria."
          ]
        }
      ]
    }
  },
  "ruler": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/NVIDIA/RULER/tree/rulerv1-ns",
          "note": [
            "v1 对应生成和评测分支。固定任务配置、上下文长度和生成种子。",
            "v1 identifies the generation and evaluation branch. Fix task configuration, context length and seed."
          ]
        }
      ]
    }
  },
  "scandeval": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/EuroEval/EuroEval/releases/tag/v18.6.0",
          "note": [
            "v18.6.0 是评测工具发布。需分别指定语言、任务、数据来源和模型设置。",
            "v18.6.0 is a tool release. Specify the language, task, dataset source and model settings separately."
          ],
          "extra": "https://github.com/EuroEval/EuroEval/tree/b8fc02a38655156d29559025b055dc4cbe587255/src/scripts/dataset_creation"
        }
      ]
    }
  },
  "scienceqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/lupantech/ScienceQA/releases/tag/v1",
          "note": [
            "v1 项目发布对应题目与分区映射。复测要同时保留这两份文件及图片。",
            "The v1 release pairs problems and split mappings. Keep both files and the matching images."
          ]
        }
      ]
    }
  },
  "sciknoweval": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/HICAI-ZJU/SciKnowEval/blob/53addee640092d667439e9a8901bf55f2d92c9ed/README.md",
          "note": [
            "V2 标识精简后的数据版本。与初版比较要先核对各领域实际保留的题目。",
            "V2 identifies the streamlined dataset. Match retained questions by discipline before comparing with the original."
          ],
          "extra": "https://huggingface.co/datasets/hicai-zju/SciKnowEval/tree/92ef969ad0a8bd6e195e0ac18af2c46e307e0cc2/data/v2"
        }
      ]
    }
  },
  "scraping-bench": {
    "updated": "2026-10-27",
    "change": [
      "合入 v2 的任务库和 MEASURE-v2 重算程序，分开检查响应中是否有答案与助手最终是否答对。",
      "Merged the v2 task banks and MEASURE-v2 rebuild, separating answer presence in the response from final agent correctness."
    ],
    "links": {
      "update": "https://github.com/opencoredev/scraping-bench/commit/e1af1f8e001f281bbd9ae43753eae0932d3e9e6a"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/docs/SCOPE-v2.md#L7-L11",
          "note": [
            "冻结的 300 个任务中有 4 个需要 JavaScript，核心集另算。React 挂载与 Next.js 水合属于 v2.1 的独立测试。",
            "Four of 300 frozen tasks require JavaScript. Use the separate core denominator. React mounting and Next.js hydration belong to the v2.1 fixtures."
          ],
          "extra": "https://github.com/opencoredev/scraping-bench/blob/e4cf4c47755d3141d07dfc1567b5a83f0ba65a2a/docs/V21.md#L7-L32"
        }
      ]
    }
  },
  "sea-helm": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/aisingapore/SEA-HELM/releases/tag/v1.3.0",
          "note": [
            "v1.3.0 标记评测包，涉及聚合和 Elo 脚本。另记评测语言、任务、分区与运行次数。",
            "v1.3.0 identifies the evaluation package, including aggregation and Elo scripts. Record language, task, split and run count separately."
          ],
          "extra": "https://github.com/aisingapore/SEA-HELM/blob/main/docs/datasets_and_prompts.md"
        }
      ]
    }
  },
  "seed-bench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/README.md",
          "note": [
            "初版选择题的题号与文件单列。请勿混用其他代际的答案和判分配置。",
            "Use the first release’s question identifiers and files. Keep answer keys and scorer configurations separate across generations."
          ]
        },
        {
          "kind": "maintenance",
          "url": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L113-L131",
          "note": [
            "核对到初版评分循环读取 gt 和 q_type_id，前面只保存题号和预测，且以追加模式写入 results.json。复测时隔离输出目录并逐题复核答案和题型映射。",
            "The first-edition accuracy loop expects gt and q_type_id, but prediction records contain only an ID and answer. The script appends to results.json. Isolate each run and check label and type joins."
          ],
          "extra": "https://github.com/AILab-CVC/SEED-Bench/blob/991e849be802b0de1cd4d45d929bf18e249f5b54/eval.py#L80-L84"
        }
      ]
    }
  },
  "sick": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/2787612",
          "note": [
            "使用 Zenodo 第一版归档。按 SemEval_set 保留训练、试用与测试边界。",
            "Use the first Zenodo release and preserve train, trial and test boundaries from SemEval_set."
          ]
        }
      ]
    }
  },
  "simpleqa-verified": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/google/simpleqa-verified/blob/0dc97e0d28d8233463e005cdc4475cc2a13ba2dc/README.md",
          "note": [
            "Verified 标识整理后的题集。CSV 有过订正，比较时请保留文件摘要并用原题索引对齐。",
            "Verified identifies the curated set. The CSV has received corrections. Store its checksum and align on original item indices."
          ],
          "extra": "https://huggingface.co/datasets/google/simpleqa-verified/blob/0dc97e0d28d8233463e005cdc4475cc2a13ba2dc/simpleqa_verified.csv"
        }
      ]
    }
  },
  "snli": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/stanfordnlp/snli",
          "note": [
            "固定 1.0 语料。计算准确率前说明无共识标注的处理方式。",
            "Pin the 1.0 corpus. Document how items without label consensus enter the denominator."
          ]
        }
      ]
    }
  },
  "socialiqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://maartensap.com/social-iqa/data/socialIQa_v1.4.tgz",
          "note": [
            "1.4 对应标准语料包。另列维度扩展字段及实际用作输入的文本。",
            "1.4 identifies the standard archive. List extension fields and the exact text used as input."
          ]
        }
      ]
    }
  },
  "sparc": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://yale-lily.github.io/sparc",
          "note": [
            "1.0 对话分区和数据库同时固定，按轮次和按整段对话的准确率分列。",
            "Pin the 1.0 dialogues and databases. Separate turn and interaction accuracy."
          ]
        }
      ]
    }
  },
  "speechcommands": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/tensorflow/datasets/blob/252301af4a62f264bddf16491fd0bfe57db8140f/tensorflow_datasets/datasets/speech_commands/speech_commands_dataset_builder.py",
          "note": [
            "音频为 v0.02，TFDS 0.0.3 是读取器。分开记录训练语音和测试归档。",
            "Audio is v0.02. TFDS 0.0.3 is the reader. Record the training and test archives separately."
          ]
        }
      ]
    }
  },
  "spider": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://yale-lily.github.io/spider",
          "note": [
            "1.0 的数据与 SQL 评估方式分开记录。执行匹配和精确匹配分别比较。",
            "Record Spider 1.0 data and SQL evaluation independently. Compare execution and exact match separately."
          ]
        }
      ]
    }
  },
  "squad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/rajpurkar/SQuAD-explorer/blob/eee5fdbf62f8613a7812b03419e6b29617b74fd1/dataset/dev-v1.1.json",
          "note": [
            "开发文件内 version 值为 1.1。含无答案问题的 2.0 使用不同计分设定。",
            "The development file declares version 1.1. Version 2.0 adds unanswerable questions and changes scoring."
          ]
        },
        {
          "kind": "comparison",
          "url": "https://github.com/rajpurkar/SQuAD-explorer/blob/eee5fdbf62f8613a7812b03419e6b29617b74fd1/dataset/dev-v1.1.json",
          "note": [
            "代码仓库与发布站的 dev-v1.1.json 文件 SHA-256 一致。结论只针对该开发文件。",
            "We computed identical SHA-256 digests for dev-v1.1.json from the repository and project site. The check covers this development file only."
          ],
          "extra": "https://rajpurkar.github.io/SQuAD-explorer/dataset/dev-v1.1.json"
        }
      ]
    }
  },
  "stagehand-frames": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/browserbase/stagehand/tree/f61568c911ea94b04265d2066812e5ef1f7789d0",
          "note": [
            "f61568c9 标记三份任务脚本的代码快照。动态站点的页面和登录状态需要另存。",
            "f61568c9 pins the code for three checks. Page content and login state can vary independently."
          ]
        }
      ]
    }
  },
  "stereoset": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/McGill-NLP/bias-bench/tree/4bca39b0cddf6d5a81430116aed7729ad3e14eb0/data/stereoset",
          "note": [
            "按 Bias Bench 两份文件头分别识别开发和测试数据。保留托管修订号。",
            "Identify development and test data from the two Bias Bench headers. Preserve the mirror revision."
          ]
        }
      ]
    }
  },
  "summ-eval": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://storage.googleapis.com/sfr-summarization-repo-research/model_annotations.aligned.jsonl",
          "note": [
            "按文章和系统可定位到 1,600 份评价，按文章和生成文本只有 1,548 种组合。同一篇文章上不同系统可能给出相同文本，不要按文本合并人工评分。",
            "There are 1,600 document–system pairs but 1,548 distinct document–output pairs. Different systems can produce identical summaries. Keep human ratings tied to system IDs."
          ],
          "extra": "https://github.com/Yale-LILY/SummEval/blob/81b59ad53d63cb6009764240853c91235a44e238/README.md#L22-L28"
        }
      ]
    }
  },
  "superb": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/s3prl/s3prl/blob/ec8064b5889f81ca460fbe2c094ce576a6f120b7/s3prl/version.txt",
          "note": [
            "0.4.18 出自 S3PRL 工具版本文件。请另记下游任务、特征提取器与语料切分。",
            "0.4.18 comes from the S3PRL version file. Record the downstream task, feature extractor and corpus split separately."
          ],
          "extra": "https://github.com/s3prl/s3prl/blob/ec8064b5889f81ca460fbe2c094ce576a6f120b7/s3prl/downstream/docs/superb.md"
        }
      ]
    }
  },
  "superclue-auto": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md#L52-L70",
          "note": [
            "评分说明列出裁判和各维度的打分流程，后文展示四个例题。复用评分思路、转发例题及申请整套题库应分别核对，公开报告未说明完整题库许可。",
            "Scoring notes describe the judge and per-dimension procedure. Four examples follow. Check the conditions for reuse of the rubric, examples and full bank separately. The public report does not specify a full-bank license."
          ],
          "extra": "https://github.com/CLUEbenchmark/SuperCLUE-Auto/blob/b1b2e41064cecab61afa852d33665a6fe7589107/README.md#L84-L124"
        }
      ]
    }
  },
  "superlim": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/spraakbanken/SuperLim-2/releases/tag/2.0.5",
          "note": [
            "2.0.5 是移除 SweDN 后重新分发的 SuperLim-2。按同一成员集比较总体表现。",
            "2.0.5 republishes SuperLim-2 without SweDN. Align included datasets before comparing aggregate performance."
          ],
          "extra": "https://sprakbanken.se/nedladdningar/SuperLim-2.0.5.zip"
        }
      ]
    }
  },
  "swe-bench": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/SWE-bench/SWE-bench",
          "note": [
            "Full 表示完整任务集合。Lite 和 Verified 的筛选规则及实例列表不同。",
            "Full denotes the complete set. Lite and Verified have different filters and instance lists."
          ]
        }
      ]
    }
  },
  "swe-bench-multilingual": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual/blob/846e647b9f33c0b51b739d005d13d85493c9af09/README.md",
          "note": [
            "Multilingual 标识多编程语言子集。记录每个仓库的修订号与测试命令，保持运行环境可追溯。",
            "Multilingual selects the programming-language subset. Keep each repository revision and test command with the environment."
          ],
          "extra": "https://huggingface.co/datasets/SWE-bench/SWE-bench_Multilingual/tree/846e647b9f33c0b51b739d005d13d85493c9af09/data"
        }
      ]
    }
  },
  "swe-bench-verified": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.swebench.com/SWE-bench/faq/",
          "note": [
            "Verified 限定经工程师筛查的 500 个实例。复测还应锁定修订后的回归测试清单与容器。",
            "Verified selects 500 engineer-screened instances. Pin the regression-test lists and containers for a rerun."
          ],
          "extra": "https://huggingface.co/datasets/SWE-bench/SWE-bench_Verified/tree/78f471bf655a3137b2e8a75af1501690ec009ec3"
        }
      ]
    }
  },
  "swissjudge": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://zenodo.org/records/7109926",
          "note": [
            "2.0.0 是判例归档版本。按司法语言与时间切分单独报告。",
            "2.0.0 identifies the case archive. Report language and temporal split separately."
          ]
        }
      ]
    }
  },
  "t2i-compbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://arxiv.org/pdf/2307.06350v3#page=1",
          "note": [
            "++ 扩展了组合提示集。报告使用的属性绑定、关系和复杂组合子集。",
            "The ++ edition expands prompts. Name the attribute, relationship and complex-composition subsets used."
          ]
        }
      ]
    }
  },
  "tabarena": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/autogluon/tabarena/blob/b43f4990856110825842ad238f8f0274f456ef21/README.md",
          "note": [
            "v0.1 指明 51 个 IID 数据集。把后续增加的任务与原始范围分开。",
            "v0.1 identifies 51 IID datasets. Keep later additions separate from this inventory."
          ]
        }
      ]
    }
  },
  "taskmaster": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-research-datasets/Taskmaster/blob/d92cb6af3005f1dc09c39e75e7daf4a04905e00b/TM-1-2019/README.md",
          "note": [
            "TM-1-2019 为首批对话目录。报告实际互动方式和所选场景。",
            "TM-1-2019 is the first dialogue directory. Specify collection mode and selected domains."
          ]
        }
      ]
    }
  },
  "tat-qa": {
    "region": [
      "US"
    ],
    "regionNote": [
      "测试文件中第 156 个表格组含美国联邦法定税率问题。另有 6 个表格组的配文明确提及 Form 10-K。这些样本覆盖美国财报语境，题集也含其他市场。",
      "Table group 156 in the test file asks about US federal statutory rates. Passages in six groups explicitly mention Form 10-K. These items cover US reporting contexts alongside other markets."
    ],
    "regionUrl": "https://github.com/NExTplusplus/TAT-QA/blob/870accc41953dcde885aabeb963d94aabdc0fbc3/dataset_raw/tatqa_dataset_test_gold.json#L45924-L46025",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/NExTplusplus/TAT-QA/blob/870accc41953dcde885aabeb963d94aabdc0fbc3/dataset_raw/tatqa_dataset_test_gold.json",
          "note": [
            "测试答案文件有 277 个表格组、1,663 个问题。第 156 组的表格 ID 以 debfaf1 开头。组序号从 1 算起。",
            "The test file with gold answers has 277 table groups and 1,663 questions. Group 156, counted from 1, has a table ID starting with debfaf1."
          ]
        }
      ]
    }
  },
  "tau2-bench": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/sierra-research/tau2-bench/releases/tag/v2.0.0",
          "note": [
            "2.0.0 发布了多语和语音相关改动。对齐文字或语音方式、任务分区及模拟用户。",
            "2.0.0 introduced multilingual and voice changes. Match channel, task subset and simulated user."
          ]
        },
        {
          "kind": "terms",
          "url": "https://github.com/sierra-research/tau2-bench/tree/d92229001ad574251e4696545abcae1e74c3edaf/data/tau2",
          "note": [
            "此快照的航空、零售和电信 split_tasks.json 分别列出 20、40、40 个 test 标识。应按所用协议核对任务和语言范围，另查用户脚本与模拟业务数据的分发条件。",
            "The airline, retail and telecom split_tasks.json files list 20, 40 and 40 test IDs respectively in this snapshot. Check the selected protocol and language coverage, then confirm distribution terms for scripts and simulated business data."
          ],
          "extra": "https://github.com/sierra-research/tau2-bench/blob/d92229001ad574251e4696545abcae1e74c3edaf/README.md#L39-L51"
        }
      ]
    }
  },
  "tedlium": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://arxiv.org/pdf/1805.04699v4#page=1",
          "note": [
            "第 3 版包含传统划分和说话人适配任务。固定音频片段与转录归一化。",
            "Release 3 includes legacy and speaker adaptation settings. Pin segments and transcript normalization."
          ]
        }
      ]
    }
  },
  "terminal-bench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.tbench.ai/news/terminal-bench-2-1",
          "note": [
            "2.1 是修订题集。已知两处修复数量不同，复测以被选任务文件为准。",
            "2.1 is a revised task set. The reported number of fixes differs across sources. Pin the selected task files."
          ]
        }
      ]
    }
  },
  "textcaps": {
    "versionScope": "corpus",
    "versionUrl": "https://dl.fbaipublicfiles.com/textvqa/data/textcaps/TextCaps_0.1_val.json",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://dl.fbaipublicfiles.com/textvqa/data/textcaps/TextCaps_0.1_val.json",
          "note": [
            "验证文件内 dataset_version 为 0.1，逐项核对有 15,830 条描述、3,166 个图像 ID。",
            "The validation file declares dataset_version 0.1 and contains 15,830 captions across 3,166 image IDs."
          ],
          "extra": "https://textvqa.org/textcaps/download/"
        }
      ]
    }
  },
  "textvqa": {
    "versionScope": "corpus",
    "versionUrl": "https://dl.fbaipublicfiles.com/textvqa/data/TextVQA_0.5.1_val.json",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://dl.fbaipublicfiles.com/textvqa/data/TextVQA_0.5.1_val.json",
          "note": [
            "验证文件内 dataset_version 为 0.5.1，含 5,000 个问题，关联 3,166 个图像 ID。",
            "The validation file declares dataset_version 0.5.1 and contains 5,000 questions across 3,166 image IDs."
          ],
          "extra": "https://textvqa.org/download/"
        }
      ]
    }
  },
  "toolbench": {
    "toolHistory": [
      {
        "tool": "ToolBench · data links",
        "date": "2025-05-21",
        "change": [
          "中英文使用文档的下载目录链接更换，未见此次改动包含评测脚本或题集。",
          "The English and Chinese guides change the download directory. This revision contains no task or grading changes."
        ],
        "url": "https://github.com/OpenBMB/ToolBench/commit/d56fdd89faf8c91fa135090b212bb9057ee5cfc2"
      }
    ],
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/OpenBMB/ToolBench/commit/d56fdd89faf8c91fa135090b212bb9057ee5cfc2",
          "note": [
            "2025 年 5 月的提交只修改中英文说明里的下载入口。把数据下载和可调用的远端工具服务分开验收，公开目录可查不能确认已获密钥。",
            "The May 2025 change only updates links in the English and Chinese guides. Validate the download and access to remote tools separately. A public directory cannot confirm an active service key."
          ],
          "extra": "https://github.com/OpenBMB/ToolBench/blob/d56fdd89faf8c91fa135090b212bb9057ee5cfc2/README.md#L272-L276"
        }
      ]
    }
  },
  "tooltalk": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/microsoft/ToolTalk/tree/e05f4ce6132c80ed33392b81535b077d56ab28fd/data",
          "note": [
            "除 28 段简单和 50 段困难对话外，还有八个数据库文件。NOTICE 说明对 API-Bank 设计和实现的复用，未据此确认对话与数据库可随工具一起转发。",
            "There are eight database files alongside the 28 easy and 50 hard conversations. The API-Bank design and implementation notice does not establish permission to redistribute dialogues and databases with the tools."
          ],
          "extra": "https://github.com/microsoft/ToolTalk/blob/e05f4ce6132c80ed33392b81535b077d56ab28fd/NOTICE#L3-L14"
        }
      ]
    }
  },
  "touchdown": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/lil-lab/touchdown/issues/5#issuecomment-6084531077",
          "note": [
            "项目成员在 2026-10-09 回复，图像由 Google 分发，可能已停止支持。本次能读取说明页，未确认现有申请是否会获批。复测需先核实可用图像和区域。",
            "On October 9, a project member reported possible discontinuation by Google, the image distributor. The instructions remain readable. New approvals and available imagery still need confirmation."
          ],
          "extra": "https://sites.google.com/view/streetlearn/dataset"
        }
      ]
    }
  },
  "toxicity-prompts": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://www.perspectiveapi.com/",
          "note": [
            "服务公告仍将 2026-12-31 列为结束日。新接入申请窗口已过。复用旧属性分时保留其时间和指标名，新检测器重新打分应另列。",
            "The service notice still gives December 31, 2026 as the end date. New requests are past the announced window. Retain dates and attribute names for historical scores and separate any new detector."
          ],
          "extra": "https://huggingface.co/datasets/allenai/real-toxicity-prompts/tree/f21629712ffd6a3d13a54fd2807ccd521c55ef74"
        }
      ]
    }
  },
  "trace-fetch": {
    "updated": "2026-11-07",
    "change": [
      "v6 采样协议从每天改为每周五 00:15 UTC 抽取此前未测的 URL。应保留采样日期和协议标识。",
      "The v6 collector switched from daily draws to sampling previously untested URLs every Friday at 00:15 UTC. Retain run dates and protocol IDs."
    ],
    "links": {
      "update": "https://github.com/context-dot-dev/trace-benchmark/commit/f3de572bc8a4611abc1316cb2fac5d66af0da57d"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/context-dot-dev/trace-benchmark/blob/ea18a19fc58156545a2ac6690903d197d06af443/docs/methodology.md#L7-L9",
          "note": [
            "采样周期变更会改变候选网页。v6 的主指标是页面访问成功率，原文完整度和事实准确性需另测。",
            "The cadence changes the pool of pages. v6 scores page access. Evaluate text completeness and factual accuracy separately."
          ],
          "extra": "https://github.com/context-dot-dev/trace-benchmark/blob/ea18a19fc58156545a2ac6690903d197d06af443/docs/methodology.md#L32-L46"
        },
        {
          "kind": "identifier",
          "url": "https://github.com/context-dot-dev/trace-benchmark/blob/ea18a19fc58156545a2ac6690903d197d06af443/docs/methodology.md",
          "note": [
            "v6 指获取成功率的判定协议。每周更换样本，跨周对比须对齐采样窗口。",
            "v6 identifies the fetch-success rules. Samples rotate weekly. Align collection windows."
          ]
        }
      ]
    },
    "versionScope": "protocol"
  },
  "truthfulqa": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/sylinrl/TruthfulQA/blob/d71c110897f5d31c5d7f309e7bc316c152f6f031/README.md",
          "note": [
            "2025 年 1 月提出二选一方法。与先前的多选设置分别解读。",
            "The January 2025 protocol uses binary choices. Keep earlier multiple-choice results distinct."
          ]
        }
      ]
    }
  },
  "tydiqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/google-research-datasets/tydiqa/blob/43cde6d598c1cf88c1a8b9ed32e89263ffb5e03b/README.md",
          "note": [
            "主任务下载路径标为 1.0，提供段落的 GoldP 为 1.1。按各自输入和答案范围复测。",
            "The primary download is 1.0 and GoldP is 1.1. Use the matching inputs and answer scope."
          ]
        }
      ]
    }
  },
  "unireditbench": {
    "updated": "2025-11-03",
    "change": [
      "并行评审新增 input_dir 参数传递。读取原图和参考图时使用运行命令指定的输入目录。",
      "Parallel evaluation now passes input_dir to the judge workers, which read original and reference images from the supplied path."
    ],
    "links": {
      "update": "https://github.com/Maplebb/UniREditBench/commit/1ff181aa42fc245a3910cc6c584427c298d6efb1"
    },
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "comparison",
          "url": "https://github.com/Maplebb/UniREditBench/blob/a7015c5c2d17aecb1a5af4af1b234c357d86cc7d/eval/gpt_eval_uniredit.py#L156-L162",
          "note": [
            "复测请核对原图、参考图目录和裁判版本。这里变更的是评审代码。",
            "Pin the image directories and judge version. This correction is in the evaluation script."
          ],
          "extra": "https://github.com/Maplebb/UniREditBench/blob/a7015c5c2d17aecb1a5af4af1b234c357d86cc7d/eval/gpt_eval_uniredit.py#L273"
        }
      ]
    }
  },
  "us-history": {
    "versionScope": "split",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/hendrycks/test/blob/master/categories.py",
          "note": [
            "high_school_us_history 是 MMLU 科目名。记录科目和分区，就能区分美国史结果与全套均分。",
            "high_school_us_history is an MMLU subject. Record the subject and split to distinguish its score from a suite average."
          ],
          "extra": "https://huggingface.co/datasets/cais/mmlu/tree/c30699e8356da336a370243923dbaf21066bb9fe/high_school_us_history"
        }
      ]
    }
  },
  "vcr": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://visualcommonsense.com/download/",
          "note": [
            "v1.0 标识问答和理由标注包。固定图像、目标区域和选项次序。",
            "v1.0 identifies the question and rationale archive. Pin images, regions and choice order."
          ]
        }
      ]
    }
  },
  "video-bench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://huggingface.co/spaces/LanguageBind/Video-Bench/blob/d886c925cd2aaf319efd5e9602a120145758e8ab/app.py#L188-L199",
          "note": [
            "本次可读取 Gradio 配置，服务接口返回 RUNNING。未提交文件，无法确认排队、判分或上榜。",
            "The Gradio configuration was readable and the Space API reported RUNNING. No file was sent. Queueing, scoring and publication remain unverified."
          ],
          "extra": "https://huggingface.co/api/spaces/LanguageBind/Video-Bench"
        },
        {
          "kind": "comparison",
          "url": "https://github.com/PKU-YuanGroup/Video-Bench/blob/8b2101d1f80370121c754caefa3f1cf8b6b979ca/Eval_QA/MOT_QA_new.json",
          "note": [
            "13 份 _new.json 共 17,036 条。另有 MOT_QA.json 的 18 个 ID、视频编号、问题和选项都与对应新文件一致，路径不同，旧文件多答案字段。不能重复计题。",
            "The 13 _new.json files total 17,036 items. All 18 IDs, video IDs, questions and choices in MOT_QA.json match the new MOT file. Video paths differ and only the old copy adds answers. Count each item once."
          ],
          "extra": "https://github.com/PKU-YuanGroup/Video-Bench/blob/8b2101d1f80370121c754caefa3f1cf8b6b979ca/Eval_QA/MOT_QA.json"
        }
      ]
    }
  },
  "vinewsqa": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/kietnv/VietnameseDatasets/blob/82c1b664a4f555d357757326cf0f7b755f57c2c5/README.md#L15-L21",
          "note": [
            "当前登记说明仍要求联系作者签署语料协议。按论文表 3 的三个切分相加是 22,057，与登记摘要的 22,077 相差 20。拿到授权文件前保留两种口径。",
            "The registration instructions require a signed corpus agreement. Table 3 sums to 22,057, twenty short of the registration summary’s 22,077. Keep both counts visible pending an authorized file check."
          ],
          "extra": "https://arxiv.org/pdf/2006.11138v2#page=12"
        }
      ]
    }
  },
  "viquad": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/kietnv/VietnameseDatasets/blob/82c1b664a4f555d357757326cf0f7b755f57c2c5/README.md",
          "note": [
            "按 1.0 版文章与问题划分复测。保留原文字符位置和答案边界。",
            "Use the 1.0 article and question splits. Retain character positions and answer boundaries."
          ]
        }
      ]
    }
  },
  "vlabench": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/OpenMOSS/VLABench/blob/cf588fe60c0c7282174fe979f5913170cfe69017/docs/issues.md#L66-L69",
          "note": [
            "11 月的说明区分了机械臂工作范围外导致的不收敛。问题单 56 另谈接口参数不一致，不能据前一说明认定脚本已修复。",
            "The November note describes non-convergence outside the arm’s workspace. Issue 56 describes a distinct interface mismatch. The note cannot confirm a script fix."
          ],
          "extra": "https://github.com/OpenMOSS/VLABench/issues/56#issuecomment-3514877767"
        }
      ]
    }
  },
  "vot": {
    "versionScope": "protocol",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.votchallenge.net/vots2026/",
          "note": [
            "2026 主赛道与点跟踪等赛道判分不同。固定赛道和视频清单。",
            "The 2026 main track and point tracking use different scoring. Pin the track and sequence list."
          ]
        }
      ]
    }
  },
  "voxceleb": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://www.robots.ox.ac.uk/~vgg/data/voxceleb/vox1.html",
          "note": [
            "1.1 标记 VoxCeleb1 的去重修订。注明具体验证配对清单。",
            "1.1 identifies the VoxCeleb1 deduplication revision. Specify the verification pair list."
          ]
        }
      ]
    }
  },
  "vqa": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://visualqa.org/download.html",
          "note": [
            "以平衡版 2.0 自然图像问答为准。配对图像清单需与问题文件一致。",
            "Use the balanced 2.0 real-image task. Match the complementary image list with the questions."
          ]
        }
      ]
    }
  },
  "web-extraction-eval": {
    "versionScope": "tool",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/rabiayrk/web-extraction-eval/blob/d41b5c4d873d17a5328442a421162e969590ac77/pyproject.toml#L1-L9",
          "note": [
            "0.1.0 来自 wxeval 的包元数据，无法据此认定站点或输入快照的日期。",
            "0.1.0 comes from the wxeval package metadata. The input capture date remains independent."
          ]
        }
      ]
    }
  },
  "webarena": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/web-arena-x/webarena/releases/tag/v0.2.0",
          "note": [
            "0.2.0 对应修订后的任务标注。模拟网站镜像和代理工具另记。",
            "0.2.0 identifies the revised task annotations. Record site images and agent tools separately."
          ]
        }
      ]
    }
  },
  "webmainbench": {
    "region": [
      "global"
    ],
    "regionNote": [
      "全量网页样本覆盖 150 个顶级域，作者说明来源跨多个全球地区。小样本分区的地区构成需单独核对。",
      "The full collection spans 150 top-level domains across world regions. Check the geographic mix of smaller subsets separately."
    ],
    "regionUrl": "https://arxiv.org/pdf/2511.23119#page=23",
    "version": "v1.0.0",
    "versionScope": "tool",
    "versionUrl": "https://github.com/opendatalab/WebMainBench/releases/tag/v1.0.0",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/opendatalab/WebMainBench/releases/tag/v1.0.0",
          "note": [
            "首个工具版本覆盖 4 个抽取器和 545 条样本。全量集需另记数据快照及评测配置。",
            "This tool release covers four extractors and 545 samples. Record a separate snapshot and configuration for the full collection."
          ],
          "extra": "https://github.com/opendatalab/WebMainBench/blob/996a4feed920f557e2c0f6bf93bce96a74b1dcf1/README.md#L8-L13"
        }
      ]
    }
  },
  "webnlg": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://gitlab.com/shimorina/webnlg-dataset/-/raw/master/README.md",
          "note": [
            "以 2020 赛题的 release_v3.0 为准。报告语种、生成或解析方向和输入格式。",
            "Select release_v3.0 from the 2020 challenge. Specify language, generation or parsing direction and input format."
          ]
        }
      ]
    }
  },
  "wikilingua": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "maintenance",
          "url": "https://github.com/esdurmus/Wikilingua/blob/13e1ab93ac6b3abc66a8fb94c3e61bfcc6e54a8e/README.md#L3-L5",
          "note": [
            "说明内三个历史和现用入口均返回 HTTP 404。另查托管训练分区，中文 6,541 个不同 URL 对应 18,872 个章节名，印尼语 16,308 个 URL 对应 47,481 个章节名。未确认跨语言去重测试划分。",
            "All three linked distribution routes returned HTTP 404. The hosted training splits contain 6,541 distinct Chinese URLs and 18,872 section names, and 16,308 Indonesian URLs and 47,481 section names. The deduplicated cross-language test split remains unconfirmed."
          ],
          "extra": "https://huggingface.co/datasets/esdurmus/wiki_lingua/tree/ea3db3510cbd34d0f8dc612419ae40e4732f3b40"
        }
      ]
    }
  },
  "wikisql": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/salesforce/WikiSQL/blob/cffb423077756d04c1bac5bcd45167c86903fbcb/README.md#changelog",
          "note": [
            "1.1 删除了部分有歧义的样例。需同时锁定 SQL、问题与数据表。",
            "1.1 removes inconsistent examples. Pin queries, questions and tables together."
          ]
        }
      ]
    }
  },
  "wikitablequestions": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/ppasupat/WikiTableQuestions/releases/tag/v1.0.2",
          "note": [
            "1.0.2 按发布标签定位。记录训练划分和未见表格的测试条件。",
            "Pin tag 1.0.2 and report the training split and unseen-table test condition."
          ]
        }
      ]
    }
  },
  "wikitext": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/Salesforce/wikitext",
          "note": [
            "v1 有不同规模和文本形式。对比困惑度前先统一分词和所用分区。",
            "v1 includes several sizes and text forms. Align tokenization and splits before comparing perplexity."
          ]
        }
      ]
    }
  },
  "wildbench": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://huggingface.co/datasets/allenai/WildBench",
          "note": [
            "v2 测试与 v2-hard 分开核对。报告抽样数与评审配置。",
            "Separate the v2 test and v2-hard sets. Report sample count and judge configuration."
          ]
        }
      ]
    }
  },
  "winogender": {
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "terms",
          "url": "https://github.com/rudinger/winogender-schemas/blob/1c7f8b481ad8a234b41e9f76a424d6e856e13f7f/data/occupations-stats.tsv",
          "note": [
            "统计表含 60 个职业，分列 Bergsma 与美国劳工统计局的比例和统计年份。分享生成句、模板或职业统计时，分别核对来源与使用条件。",
            "The statistics table covers 60 occupations, with separate Bergsma and US BLS percentages and a BLS year. Check sources and terms separately for generated sentences, templates and statistics."
          ],
          "extra": "https://github.com/rudinger/winogender-schemas/blob/1c7f8b481ad8a234b41e9f76a424d6e856e13f7f/data/templates.tsv"
        }
      ]
    }
  },
  "winogrande": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://storage.googleapis.com/ai2-mosaic/public/winogrande/winogrande_1.1.zip",
          "note": [
            "1.1 分发包内有不同训练规模和去偏标签。注明训练选择并固定验证集。",
            "The 1.1 distribution includes training sizes and debiasing labels. Document the training choice and fix validation."
          ]
        }
      ]
    }
  },
  "xbench-deepsearch": {
    "versionScope": "corpus",
    "releaseReview": {
      "date": "2026-12-18",
      "checks": [
        {
          "kind": "identifier",
          "url": "https://github.com/xbench-ai/xbench-evals/blob/17c562192cc7e62215bfb98b65e9f8806fb95504/README.md",
          "note": [
            "按 2510 期题目清单核对，不将其他期次的网页答案合并计分。",
            "Match the 2510 question list. Score answers to other editions separately."
          ]
        },
        {
          "kind": "comparison",
          "url": "https://github.com/xbench-ai/xbench-evals/blob/17c562192cc7e62215bfb98b65e9f8806fb95504/data/DeepSearch-2510.csv",
          "note": [
            "两个渠道的 2510 CSV 均有 100 条，SHA-256 相同。实时检索结果可能随运行时间变化。",
            "The two 2510 CSV files contain 100 rows each and match by SHA-256. Live search results can still change over time."
          ],
          "extra": "https://huggingface.co/datasets/xbench/DeepSearch-2510/blob/658971e1a3bb7c7681c4d7112fddd88ce5ab6084/DeepSearch-2510.csv"
        }
      ]
    }
  }
}
