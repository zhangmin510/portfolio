// Curated joins for the public directory. Only catalog IDs are stored here.
// Publish includes credited collaborators on the listed edition or partition.
// A maintenance role records stewardship of a project or its tools, independently
// of the release's current status. Hosts may provide data or result pages.
// Evaluate covers the authors of reported experiments and leaderboard operators.
// For joint work this is a non-exhaustive index. See each resource's source
// links for the publication, repository, hosted files or evaluation protocol.
// URL points to the organization, a responsible lab, or a first-party project.
// An empty country array means that no location was assigned in this index.
const ids = (text) => (text ? text.split(' ') : [])

function entry(name, alias, country, url, { publish, maintain, host, evaluate }) {
  return {
    name,
    alias,
    country: ids(country),
    url,
    roles: {
      publish: ids(publish),
      maintain: ids(maintain),
      host: ids(host),
      evaluate: ids(evaluate),
    },
  }
}

export default [
  entry('OpenAI', ['开放人工智能'], 'US', 'https://openai.com/research/', {
    publish:
      'swe-bench-verified browsecomp humaneval mmlu-zh gsm8k simpleqa healthbench minif2f swe-lancer paperbench mle-bench truthfulqa',
    maintain: 'healthbench browsecomp swe-lancer paperbench mle-bench',
  }),
  entry('Anthropic', [], 'US', 'https://www.anthropic.com/research', {
    publish: 'gpqa',
  }),
  entry(
    'Google',
    ['谷歌', 'Google AI', 'Google Research', 'Google Brain', 'Google Search'],
    'US',
    'https://research.google/',
    {
      publish:
        'simpleqa-verified deepsearchqa ifeval fleurs boolq freshqa paws bigbench mbpp androidworld partiprompts speechcommands pubmedqa taskmaster arc-prize tydiqa nusax crafter',
      maintain: 'androidworld',
      host: 'rank-androidworld rank-agentbench',
    },
  ),
  entry('Google DeepMind', ['DeepMind', '谷歌深度思维'], 'GB US', 'https://deepmind.google/research/evals/', {
    publish:
      'simpleqa-verified deepsearchqa androidworld superglue glue narrativeqa pg19 deepmind-mathematics dm-control deepmind-lab alchemy melting-pot bsuite pgm longfact code-contests clrs',
    evaluate: 'rank-androidworld',
  }),
  entry(
    'Microsoft Research',
    ['微软研究院', 'Microsoft Research Asia', 'MSRA'],
    'US CN',
    'https://www.microsoft.com/en-us/research/',
    {
      publish:
        'cmmlu qmsum ocrbench piqa toxigen biasbios mathvista numglue code-search-net vqa temporalbench agieval',
    },
  ),
  entry(
    'Meta',
    ['Facebook AI', 'Meta AI', 'FAIR', 'Facebook AI Research'],
    'US',
    'https://ai.meta.com/research/',
    {
      publish:
        'fleurs abduction factscore scrolls anli dnli cola cruxeval clevr textvqa nocaps winoground textcaps superglue ambigqa holisticbias gaia mlqa',
    },
  ),
  entry(
    'Allen Institute for AI',
    ['AI2', '艾伦人工智能研究所'],
    'US',
    'https://allenai.org/evaluation-frameworks',
    {
      publish:
        'geneval hellaswag arc-ai2 openbookqa piqa winogrande socialiqa cosmosqa strategyqa commonsenseqa quartz qasc quoref drop ropes quarel abduction triviaqa quac musique qasper scifact factscore scrolls swag toxicity-prompts toxigen wildguard mathqa scienceqa lila wildbench rewardbench appworld alfred okvqa vcr blink proofwriter entailmentbank ambigqa',
      evaluate: 'rank-quac',
    },
  ),
  entry('Sierra', ['Sierra Research', 'Sierra AI'], 'US', 'https://github.com/sierra-research/tau2-bench', {
    publish: 'tau2-bench',
    maintain: 'tau2-bench',
    evaluate: 'rank-tau2-bench',
  }),
  entry('Hugging Face', ['HuggingFace', 'HF'], 'US FR', 'https://huggingface.co/', {
    publish: 'booksum gaia mteb',
    host: 'swe-bench-verified widesearch mmmu gpqa ceval t2reranking govreport deepresearch-bench deepresearch-bench-ii webwalkerqa deepsearchqa aa-omniscience t2retrieval longbench us-history swe-bench germanquad chartqa fleurs libero deepresearch-board c-safeqa mmt-bench mme-realworld visulogic chinaheritaqa cc-ocr docgenome chartbench mlvu omnibench codearena-alibaba unireditbench hellaswag arc-ai2 openbookqa piqa winogrande socialiqa cosmosqa commonsenseqa quartz qasc quoref drop ropes abduction triviaqa qasper multi-news snli wikitext toxicity-prompts wildguard math apps winoground temporalbench gaia kmmlu haerae kobest jaquad indommlu arabicmmlu piaf assin lexglue multieurlex swissjudge mlsum xsum wikilingua rank-gaia rank-open-asr',
    evaluate: 'rank-open-asr',
  }),
  entry('Salesforce Research', ['Salesforce AI Research'], 'US SG', 'https://www.salesforceairesearch.com/', {
    publish: 'osworld chartqa wikisql sparc booksum summ-eval wikitext',
  }),
  entry('Cohere', ['Cohere For AI'], 'CA', 'https://cohere.com/research', {
    publish: 'gpqa mteb',
  }),
  entry('Artificial Analysis', ['AA'], 'US AU', 'https://artificialanalysis.ai/', {
    publish: 'aa-omniscience aa-search aa-intelligence aa-multilingual',
    maintain: 'artificial-analysis aa-intelligence aa-search aa-multilingual aa-omniscience',
    host: 'aa-search-board aa-model-board aa-multilingual-board',
    evaluate: 'aa-multilingual-board aa-search-board aa-model-board',
  }),
  entry('OpenRouter', ['Open Router'], 'US', 'https://openrouter.ai/benchmarks', {
    maintain: 'openrouter',
    host: 'widesearch-openrouter',
    evaluate: 'widesearch-openrouter',
  }),
  entry('Kaggle', ['Kaggle Benchmarks'], 'US', 'https://www.kaggle.com/benchmarks', {
    maintain: 'kaggle',
    host: 'deepsearchqa',
  }),
  entry('BenchmarkList', ['Benchmark List'], '', 'https://benchmarklist.com/benchmarks/', {
    maintain: 'benchmarklist',
  }),
  entry('AI Singapore', ['AISG', '新加坡人工智能计划'], 'SG', 'https://aisingapore.org/', {
    publish: 'sea-helm',
    maintain: 'sea-helm sea-lion',
    host: 'sea-helm-id',
    evaluate: 'sea-helm-id',
  }),
  entry('SWE-bench Team', ['SWE-bench'], 'US', 'https://github.com/SWE-bench/SWE-bench', {
    publish: 'swe-bench-verified swe-bench swe-bench-multilingual',
    maintain: 'swe-bench swe-bench-verified swe-bench-multilingual',
    host: 'swe-bench-board',
    evaluate: 'swe-bench-board',
  }),
  entry('ARC Prize Foundation', ['ARC Prize'], 'US', 'https://arcprize.org/', {
    host: 'rank-arc-prize',
    evaluate: 'rank-arc-prize',
  }),
  entry('LMSYS Org', ['LMSYS'], 'US', 'https://lmsys.org/', {
    publish: 'mt-bench',
    host: 'rank-mt-bench',
    evaluate: 'rank-mt-bench',
  }),
  entry('Center for AI Safety', ['CAIS', '人工智能安全中心'], 'US', 'https://safe.ai/', {
    publish: 'hle',
    evaluate: 'rank-hle',
  }),
  entry('Scale AI', ['Scale'], 'US', 'https://scale.com/', {
    publish: 'hle',
  }),
  entry('Abacus.AI', ['Abacus AI'], 'US', 'https://abacus.ai/', {
    publish: 'livebench',
    host: 'rank-livebench',
    evaluate: 'rank-livebench',
  }),
  entry('MTEB', ['Massive Text Embedding Benchmark'], '', 'https://github.com/embeddings-benchmark/mteb', {
    maintain: 'mteb',
    host: 'rank-mteb',
    evaluate: 'rank-mteb',
  }),
  entry('EvalPlus', ['EvalPlus Team'], '', 'https://github.com/evalplus/evalplus', {
    evaluate: 'rank-evalplus',
  }),
  entry('MMMU Team', ['MMMU'], '', 'https://mmmu-benchmark.github.io/', {
    maintain: 'mmmu',
    evaluate: 'rank-mmmu',
  }),
  entry('OpenCompass', ['司南', 'Open Compass'], 'CN', 'https://github.com/open-compass/opencompass', {
    publish: 'mmbench ccbench',
    maintain: 'opencompass mmbench-video needlebench lawbench mathbench',
    host: 'compasshub compassrank mmbench-history',
    evaluate: 'compassrank mmbench-history',
  }),
  entry(
    '上海人工智能实验室',
    [
      'Shanghai AI Laboratory',
      'Shanghai AI Lab',
      '上海AI实验室',
      'Shanghai Artificial Intelligence Laboratory',
    ],
    'CN',
    'https://www.shlab.org.cn/',
    {
      publish:
        'mmbench hellobench l-eval needlebench halluqa flames c-safeqa lawbench mmstar mmt-bench visulogic omnidocbench docgenome chartx mvbench mmbench-video mathbench mathvision mathverse robotwin vbench opencompass compasshub',
      maintain: 'opencompass',
      evaluate: 'compassrank mmbench-history',
    },
  ),
  entry('SuperCLUE', ['中文大模型测评基准'], 'CN', 'https://www.superclueai.com/homepage', {
    publish: 'superclue-index',
    maintain: 'superclue superclue-index',
    host: 'superclue-board',
    evaluate: 'superclue-board',
  }),
  entry('SkyEval', ['晓天衡宇', 'SKYEVAL'], 'CN', 'https://skyeval.com/', {
    publish: 'skyeval-index',
    maintain: 'skyeval skyeval-index',
    host: 'skyeval-board',
    evaluate: 'skyeval-board',
  }),
  entry(
    '北京智源人工智能研究院',
    ['BAAI', 'Beijing Academy of Artificial Intelligence', '智源'],
    'CN',
    'https://www.baai.ac.cn/',
    {
      publish: 't2reranking c-mteb t2retrieval mlvu air-bench-ir robomind',
    },
  ),
  entry(
    '阿里巴巴',
    [
      'Alibaba',
      'Alibaba Group',
      '阿里',
      '通义',
      'Tongyi Lab',
      'Alibaba Cloud',
      'Alibaba Taobao & Tmall Group',
    ],
    'CN',
    'https://www.alibabacloud.com/en/',
    {
      publish:
        'browsecomp-zh webwalkerqa writingbench chinese-simpleqa cmexam cblue cc-ocr air-bench deveval codearena-alibaba cgodial mucgec',
    },
  ),
  entry(
    'ByteDance Seed',
    ['字节跳动 Seed', '字节跳动', 'ByteDance', '字节跳动 Seed 团队'],
    'CN',
    'https://seed.bytedance.com/',
    {
      publish: 'widesearch supergpqa',
      evaluate: 'widesearch-official',
    },
  ),
  entry('百度', ['Baidu'], 'CN', 'https://www.baidu.com/', {
    publish: 'dureader dureader-retrieval sesql',
  }),
  entry(
    '腾讯',
    ['Tencent', 'Tencent AI Lab', 'Tencent Youtu Lab', 'Tencent WeChat'],
    'CN',
    'https://www.tencent.com/',
    {
      publish: 'clongeval mme seed-bench we-math',
      evaluate: 'rank-seed-bench',
    },
  ),
  entry(
    '华为',
    [
      'Huawei',
      'Huawei Cloud',
      'Huawei Noah’s Ark Lab',
      'Huawei GTS',
      'Huawei Group Finance',
      '华为诺亚方舟实验室',
    ],
    'CN',
    'https://www.huawei.com/',
    {
      publish: 'followbench cold cfinbench codereval fcgec',
    },
  ),
  entry('智谱 AI', ['Zhipu AI', '智谱', 'Z.ai'], 'CN', 'https://github.com/zai-org', {
    publish: 'govreport longbench alignbench longbench-write naturalcodebench imagereward',
  }),
  entry('xbench', ['xbench AI'], 'CN', 'https://github.com/xbench-ai/xbench-evals', {
    publish: 'xbench-deepsearch',
    maintain: 'xbench-deepsearch',
  }),
  entry('M-A-P', ['MAP', 'Multimodal Art Projection'], '', 'https://github.com/multimodal-art-projection', {
    publish: 'cmmmu omnibench supergpqa codeeditorbench',
    evaluate: 'rank-supergpqa rank-cmmmu rank-omnibench',
  }),
  entry(
    '中国科学院',
    ['Chinese Academy of Sciences', 'CAS', 'Institute of Software, CAS', '中国科学院软件研究所'],
    'CN',
    'https://www.cas.cn/',
    {
      publish: 'rgb cail2018',
    },
  ),
  entry(
    '清华大学',
    ['Tsinghua University', 'Tsinghua', '清华', 'Tsinghua University Shenzhen'],
    'CN',
    'https://www.tsinghua.edu.cn/',
    {
      publish:
        'ceval govreport longbench libero native-chinese-reader chid alignbench longbench-write lv-eval infinitebench needlebench chef safetybench cold lexeval cail2018 chartbench olympiadbench naturalcodebench codeif agentbench toolbench agentboard androidlab embodiedeval dexart t2i-compbench imagereward crosswoz emobench',
      evaluate: 'rank-olympiadbench rank-longbench rank-agentbench rank-infinitebench',
    },
  ),
  entry(
    '北京大学',
    ['Peking University', 'Peking University Shenzhen', '北大', 'PKU'],
    'CN',
    'https://www.pku.edu.cn/',
    {
      publish:
        'browsecomp-zh native-chinese-reader cfbench safetybench c-safeqa cail2018 cmexam vl-rewardbench video-mme tempcompass video-bench codereval deveval androidlab robomind imgedit drop',
    },
  ),
  entry(
    '上海交通大学',
    ['Shanghai Jiao Tong University', 'SJTU', '上海交大'],
    'CN',
    'https://www.sjtu.edu.cn/',
    {
      publish:
        'ceval cmmlu writingbench felm q-bench illusionbench docgenome chartx worldsense magicdata-ramc scieval codeapex codearena-alibaba dexart hps-v2 bigcodebench',
      evaluate: 'rank-ceval rank-cmmlu',
    },
  ),
  entry('复旦大学', ['Fudan University', 'Fudan'], 'CN', 'https://www.fudan.edu.cn/', {
    publish:
      'gaokao-bench l-eval qmsum halluqa flames fineval chinese-text-recognition agentgym vlabench unireditbench logiqa afriqa masakhanews',
    evaluate: 'rank-gaokao-bench',
  }),
  entry('浙江大学', ['Zhejiang University', 'ZJU', '浙大'], 'CN', 'https://www.zju.edu.cn/', {
    publish:
      'mmbench dialogsum cblue mmt-bench docgenome mmbench-video air-bench sciknoweval codescope agentboard unireditbench fcgec',
  }),
  entry('中国人民大学', ['Renmin University of China', 'RUC', '人大'], 'CN', 'https://www.ruc.edu.cn/', {
    publish: 't2reranking c-mteb t2retrieval bamboo halueval pope toolbench crud-rag charactereval',
  }),
  entry(
    '中国科学技术大学',
    ['USTC', '中国科大', 'University of Science and Technology of China'],
    'CN',
    'https://www.ustc.edu.cn/',
    {
      publish: 'deepresearch-bench deepresearch-bench-ii mmstar visulogic crud-rag vizwiz',
      evaluate: 'rank-mmstar',
    },
  ),
  entry('南京大学', ['Nanjing University', 'NJU', '南大'], 'CN', 'https://github.com/open-compass/LawBench', {
    publish: 'lawbench mme mme-realworld video-mme omnibench mathbench vbench',
    evaluate: 'rank-video-mme',
  }),
  entry('北京航空航天大学', ['Beihang University', 'BUAA', '北航'], 'CN', 'https://www.buaa.edu.cn/', {
    publish: 'hellobench mathbench olympiadbench codeif',
  }),
  entry(
    '北京邮电大学',
    ['BUPT', 'Beijing University of Posts and Telecommunications', '北邮'],
    'CN',
    'https://github.com/We-Math/We-Math',
    {
      publish: 'mlvu we-math imagereward charactereval',
      evaluate: 'rank-we-math',
    },
  ),
  entry(
    '哈尔滨工业大学',
    ['Harbin Institute of Technology', 'Harbin Institute of Technology Shenzhen', 'HIT', '哈工大'],
    'CN',
    'https://www.hit.edu.cn/',
    {
      publish: 'cmrc2018 clongeval lcsts videovista',
    },
  ),
  entry('苏州大学', ['Soochow University', 'SUDA'], 'CN', 'https://www.suda.edu.cn/', {
    publish: 'sesql risawoz mucgec',
  }),
  entry('中山大学', ['Sun Yat-sen University', 'SYSU'], 'CN', 'https://www.sysu.edu.cn/', {
    publish: 'chinaheritaqa geoqa unigeo',
  }),
  entry('香港大学', ['HKU', 'University of Hong Kong', '港大'], 'HK', 'https://www.hku.hk/', {
    publish:
      'osworld-verified osworld l-eval mmt-bench vl-rewardbench video-mme mvbench unigeo robotwin t2i-compbench emobench',
    maintain: 'osworld-verified',
    evaluate: 'rank-osworld',
  }),
  entry(
    '香港科技大学',
    ['HKUST', 'Hong Kong University of Science and Technology', '港科大'],
    'HK',
    'https://hkust.edu.hk/',
    {
      publish: 'ceval followbench felm cmmmu mme-realworld codeeditorbench agentboard indonlu nusax',
    },
  ),
  entry(
    '香港科技大学（广州）',
    ['HKUST Guangzhou', 'HKUST (Guangzhou)', 'HKUST-GZ'],
    'CN',
    'https://www.hkust-gz.edu.cn/',
    {
      publish: 'browsecomp-zh followbench cmexam chartbench',
      evaluate: 'rank-browsecomp-zh',
    },
  ),
  entry(
    '香港中文大学',
    ['CUHK', 'Chinese University of Hong Kong', '港中文'],
    'HK',
    'https://www.cuhk.edu.hk/',
    {
      publish:
        'mmbench clongeval cold mmstar mmbench-video mathbench mathvision mathverse vbench hps-v2 temporalbench',
      evaluate: 'rank-mathverse rank-mathvision',
    },
  ),
  entry(
    '中国科学院大学',
    ['UCAS', 'University of Chinese Academy of Sciences'],
    'CN',
    'https://github.com/chen700564/RGB',
    {
      publish: 'rgb mme-realworld',
    },
  ),
  entry(
    '中国科学院深圳先进技术研究院',
    ['Shenzhen Institute of Advanced Technology', 'SIAT'],
    'CN',
    'https://www.siat.ac.cn/',
    {
      publish: 'mvbench codearena-alibaba',
    },
  ),
  entry(
    '华中科技大学',
    ['HUST', 'Huazhong University of Science and Technology'],
    'CN',
    'https://www.hust.edu.cn/',
    {
      publish: 'ocrbench medqa',
      evaluate: 'rank-ocrbench',
    },
  ),
  entry('四川大学', ['Sichuan University', '川大'], 'CN', 'https://www.scu.edu.cn/', {
    publish: 'chaystack chlogic',
  }),
  entry('同济大学', ['Tongji University'], 'CN', 'https://www.tongji.edu.cn/', {
    publish: 'codeeditorbench',
  }),
  entry('科大讯飞', ['iFLYTEK'], 'CN', 'https://www.iflytek.com/', {
    publish: 'cmrc2018 c-safeqa',
  }),
  entry(
    '北京希尔贝壳科技',
    ['Beijing Shell Shell Technology', 'AISHELL', '希尔贝壳'],
    'CN',
    'https://www.openslr.org/33/',
    {
      publish: 'aishell-1 wenetspeech m2met',
    },
  ),
  entry('小米', ['Xiaomi', 'Xiaomi AI Lab'], 'CN', 'https://www.mi.com/', {
    publish: 'cmath',
  }),
  entry('华东师范大学', ['East China Normal University', 'ECNU'], 'CN', 'https://www.ecnu.edu.cn/', {
    publish: 'gaokao-bench cmm-math',
  }),
  entry('厦门大学', ['Xiamen University', 'XMU'], 'CN', 'https://www.xmu.edu.cn/', {
    publish: 'mme video-mme',
  }),
  entry(
    'Stanford University',
    ['Stanford', '斯坦福大学', '斯坦福', 'Stanford CRFM', 'Stanford Tatsu Lab'],
    'US',
    'https://crfm.stanford.edu/helm/',
    {
      publish:
        'sea-helm squad hotpotqa coqa quac wikitablequestions snli alpacaeval mt-bench clevr gqa legalbench casehold contractnli financebench helm terminal-bench longfact lexglue',
      maintain: 'helm',
      host: 'rank-helm',
      evaluate: 'rank-helm rank-alpacaeval rank-squad rank-coqa rank-terminal-bench',
    },
  ),
  entry(
    'UC Berkeley',
    ['University of California, Berkeley', '加州大学伯克利分校', '伯克利'],
    'US',
    'https://www.berkeley.edu/',
    {
      publish:
        'mmlu us-history bfcl agentbench unireditbench math arena-hard mt-bench livecodebench apps textcaps egoschema cuad',
      host: 'rank-bfcl',
      evaluate: 'rank-bfcl rank-livecodebench',
    },
  ),
  entry('Carnegie Mellon University', ['CMU', '卡内基梅隆大学'], 'US', 'https://www.cmu.edu/', {
    publish:
      'osworld fleurs felm piqa hotpotqa toxigen biasbios proofnet mt-bench webarena visualwebarena alfworld okvqa vizwiz pubmedqa finqa kmmlu masakhapos superb',
    evaluate: 'rank-webarena rank-hotpotqa',
  }),
  entry('University of Washington', ['UW', '华盛顿大学'], 'US', 'https://www.washington.edu/', {
    publish:
      'geneval vl-rewardbench hellaswag piqa winogrande socialiqa cosmosqa quoref drop abduction boolq triviaqa quac qasper scifact factscore swag toxicity-prompts toxigen wildguard mathqa mathvista wildbench rewardbench concode alfworld alfred okvqa vcr blink superglue glue ambigqa afriqa',
  }),
  entry('University of Chicago', ['UChicago', '芝加哥大学'], 'US', 'https://cs.uchicago.edu/', {
    publish: 'mmlu us-history swe-bench math apps legalbench',
  }),
  entry('Princeton University', ['Princeton', '普林斯顿大学'], 'US', 'https://www.cs.princeton.edu/', {
    publish: 'swe-bench intercode',
  }),
  entry('New York University', ['NYU', '纽约大学'], 'US', 'https://cs.nyu.edu/home/index.html', {
    publish:
      'gpqa bbq native-chinese-reader quality mnli dnli cola blimp crows-pairs livebench superglue glue',
  }),
  entry('Massachusetts Institute of Technology', ['MIT', '麻省理工学院'], 'US', 'https://www.mit.edu/', {
    publish: 'toxigen stereoset cruxeval livecodebench medqa bigcodebench',
  }),
  entry('Columbia University', ['Columbia', '哥伦比亚大学'], 'US', 'https://www.cs.columbia.edu/', {
    publish: 'mmlu us-history livebench wikilingua',
  }),
  entry('Yale University', ['Yale', '耶鲁大学'], 'US', 'https://www.yale.edu/', {
    publish: 'ifeval qmsum toolbench spider sparc cosql booksum summ-eval multi-news proofnet',
    evaluate: 'rank-spider',
  }),
  entry('Harvard University', ['Harvard', '哈佛大学'], 'US', 'https://www.harvard.edu/', {
    publish: 'cmexam',
  }),
  entry(
    'University of Illinois Urbana-Champaign',
    ['UIUC', '伊利诺伊大学厄巴纳香槟分校'],
    'US',
    'https://siebelschool.illinois.edu/',
    {
      publish: 'mmlu ragtruth us-history l-eval codescope cosmosqa longfact',
      evaluate: 'rank-scicode',
    },
  ),
  entry(
    'University of California, Los Angeles',
    ['UCLA', '加州大学洛杉矶分校'],
    'US',
    'https://www.ucla.edu/',
    {
      publish: 'qmsum longmemeval winobias mathvista scienceqa',
      evaluate: 'rank-mathvista',
    },
  ),
  entry(
    'University of California, San Diego',
    ['UC San Diego', 'UCSD', '加州大学圣地亚哥分校'],
    'US',
    'https://ucsd.edu/',
    {
      publish: 'dexart longmemeval mt-bench repositorybench',
    },
  ),
  entry(
    'University of California, Santa Barbara',
    ['UC Santa Barbara', 'UCSB', '加州大学圣塔芭芭拉分校'],
    'US',
    'https://www.ucsb.edu/',
    {
      publish: 'codescope bold finqa convfinqa taskmaster',
    },
  ),
  entry('Ohio State University', ['Ohio State', 'OSU', '俄亥俄州立大学'], 'US', 'https://www.osu.edu/', {
    publish: 'mmmu agentbench mind2web temporalbench',
    evaluate: 'rank-mind2web-2',
  }),
  entry('University of Michigan', ['UMich', '密歇根大学'], 'US', 'https://www.si.umich.edu/', {
    publish: 'emobench cosql',
  }),
  entry(
    'University of Texas at Austin',
    ['UT Austin', '得克萨斯大学奥斯汀分校'],
    'US',
    'https://www.utexas.edu/',
    {
      publish: 'libero vizwiz',
    },
  ),
  entry(
    'University of North Carolina at Chapel Hill',
    ['UNC Chapel Hill', '北卡罗来纳大学教堂山分校'],
    'US',
    'https://arxiv.org/abs/2402.17753',
    {
      publish: 'robotwin locomo anli tvqa dalle-eval',
    },
  ),
  entry('University of Pittsburgh', ['Pitt', '匹兹堡大学'], 'US', 'https://www.pitt.edu/', {
    publish: 'minif2f pubmedqa',
    evaluate: 'rank-pubmedqa',
  }),
  entry(
    'University of Massachusetts Amherst',
    ['UMass Amherst', '马萨诸塞大学阿默斯特分校'],
    'US',
    'https://www.umass.edu/',
    {
      publish: 'quac factscore freshqa',
    },
  ),
  entry('Cornell University', ['Cornell', '康奈尔大学'], 'US', 'https://www.cornell.edu/', {
    publish: 'cosql livecodebench touchdown nlvr2 bigcodebench wikilingua',
  }),
  entry('University of Maryland', ['UMD', '马里兰大学'], 'US', 'https://www.umd.edu/', {
    publish: 'chinaheritaqa livebench nlvr2',
  }),
  entry('University of Southern California', ['USC', '南加州大学'], 'US', 'https://www.usc.edu/', {
    publish: 'locomo livebench',
  }),
  entry('University of Pennsylvania', ['UPenn', '宾夕法尼亚大学'], 'US', 'https://www.upenn.edu/', {
    publish: 'strategyqa blink',
  }),
  entry(
    'University of Wisconsin–Madison',
    ['UW–Madison', '威斯康星大学麦迪逊分校'],
    'US',
    'https://www.wisc.edu/',
    {
      publish: 'temporalbench',
    },
  ),
  entry('Brown University', ['Brown', '布朗大学'], 'US', 'https://www.brown.edu/', {
    publish: 'hans',
  }),
  entry('University of Waterloo', ['Waterloo', '滑铁卢大学'], 'CA', 'https://uwaterloo.ca/', {
    publish: 'mmmu osworld codeeditorbench afriqa',
  }),
  entry('University of Toronto', ['多伦多大学'], 'CA', 'https://www.utoronto.ca/', {
    publish: 'tau2-bench cifar10 crafter',
  }),
  entry('Mila', ['Quebec AI Institute', '魁北克人工智能研究所'], 'CA', 'https://mila.quebec/en', {
    publish: 'hotpotqa stereoset taskmaster indicxtreme afrobench babyai',
  }),
  entry('University of Oxford', ['Oxford', '牛津大学'], 'GB', 'https://www.cs.ox.ac.uk/', {
    publish:
      'truthfulqa oxford-pets flowers102 oxford5k paris6k fgvc-aircraft voxceleb vggsound lrs2 hpatches kobest',
  }),
  entry('University of Cambridge', ['Cambridge', '剑桥大学'], 'GB', 'https://www.cam.ac.uk/', {
    publish: 'chef feverous averitec',
  }),
  entry('University of Edinburgh', ['爱丁堡大学'], 'GB', 'https://www.ed.ac.uk/', {
    publish: 'ceval dureader-retrieval dialogsum webnlg xsum',
  }),
  entry('University College London', ['UCL', '伦敦大学学院'], 'GB', 'https://nlp.cs.ucl.ac.uk/', {
    publish: 'afriqa afrisenti masakhanews masakhapos afrobench qangaroo mlqa',
  }),
  entry('Queen Mary University of London', ['QMUL', '伦敦玛丽女王大学'], 'GB', 'https://www.qmul.ac.uk/', {
    publish: 'omnibench bigcodebench',
  }),
  entry('University of Manchester', ['曼彻斯特大学'], 'GB', 'https://www.manchester.ac.uk/', {
    publish: 'cmmmu codeeditorbench',
  }),
  entry('ETH Zürich', ['ETH Zurich', '苏黎世联邦理工学院'], 'CH', 'https://ethz.ch/en.html', {
    publish: 'davis motchallenge eth3d div2k fquad',
    evaluate: 'rank-davis',
  }),
  entry(
    'TU Darmstadt',
    ['Technische Universität Darmstadt', '达姆施塔特工业大学'],
    'DE',
    'https://www.tu-darmstadt.de/',
    {
      publish: 'beir cityscapes',
    },
  ),
  entry('Saarland University', ['萨尔大学'], 'DE', 'https://www.uni-saarland.de/', {
    publish: 'masakhaner-sw lawbench',
  }),
  entry(
    'Technical University of Munich',
    ['TU Munich', 'TUM', '慕尼黑工业大学'],
    'DE',
    'https://www.tum.de/',
    {
      publish: 'motchallenge tum-rgbd',
      evaluate: 'rank-motchallenge',
    },
  ),
  entry('University of Copenhagen', ['哥本哈根大学'], 'DK', 'https://www.ku.dk/', {
    publish: 'chinaheritaqa lexglue multieurlex swissjudge',
  }),
  entry('University of Oslo', ['奥斯陆大学'], 'NO', 'https://www.uio.no/', {
    publish: 'norbench norquad norec',
  }),
  entry('Tel Aviv University', ['特拉维夫大学'], 'IL', 'https://english.tau.ac.il/', {
    publish: 'strategyqa commonsenseqa scrolls',
  }),
  entry(
    'Mohamed bin Zayed University of Artificial Intelligence',
    ['MBZUAI', '穆罕默德·本·扎耶德人工智能大学'],
    'AE',
    'https://github.com/mbzuai-nlp',
    {
      publish: 'browsecomp-zh cmmlu geoqa mt-bench indommlu nusax arabicmmlu',
    },
  ),
  entry('National University of Singapore', ['NUS', '新加坡国立大学'], 'SG', 'https://www.nus.edu.sg/', {
    publish: 'sea-helm mmbench felm',
  }),
  entry('Nanyang Technological University', ['NTU', '南洋理工大学'], 'SG', 'https://www.ntu.edu.sg/', {
    publish: 'mmbench chartqa chid q-bench vbench seaeval',
    evaluate: 'rank-vbench',
  }),
  entry('Waseda University', ['早稻田大学'], 'JP', 'https://www.waseda.jp/', {
    publish: 'jcommonsenseqa cmmmu',
  }),
  entry('University of Melbourne', ['墨尔本大学'], 'AU', 'https://github.com/haonan-li/CMMLU', {
    publish: 'cmmlu indolem indommlu arabicmmlu',
  }),
  entry(
    'Monash University',
    ['Monash', '蒙纳士大学'],
    'AU',
    'https://github.com/bigcode-project/bigcodebench',
    {
      publish: 'bigcodebench',
      evaluate: 'rank-bigcodebench',
    },
  ),
  entry('Masakhane', ['Masakhane NLP', '非洲语言自然语言处理社区'], '', 'https://www.masakhane.io/', {
    publish: 'masakhaner-sw afriqa masakhanews masakhapos afrobench',
  }),
  entry('University of Pretoria', ['比勒陀利亚大学'], 'ZA', 'https://www.cs.up.ac.za/', {
    publish: 'masakhaner-sw',
  }),
  entry('Makerere University', ['马凯雷雷大学'], 'UG', 'https://www.mak.ac.ug/', {
    publish: 'masakhaner-sw',
  }),
  entry('deepset', ['deepset AI'], 'DE', 'https://www.deepset.ai/', {
    publish: 'germanquad',
  }),
  entry('CLUE Team', ['CLUE', '中文语言理解测评基准'], 'CN', 'https://github.com/CLUEbenchmark/CLUE', {
    publish: 'clue fewclue',
    maintain: 'clue fewclue',
  }),
  entry('香港中文大学（深圳）', ['CUHK Shenzhen', 'CUHK-SZ'], 'CN', 'https://www.cuhk.edu.cn/', {
    publish: 'cmb hps-v2',
  }),
  entry(
    '360 AI Research',
    ['360 人工智能研究院'],
    'CN',
    'https://github.com/chuanruihu/Level-Navi-Agent-Search',
    {
      publish: 'web24',
    },
  ),
  entry('Johns Hopkins University', ['JHU', '约翰斯·霍普金斯大学'], 'US', 'https://www.cs.jhu.edu/', {
    publish: 'winogender hans',
  }),
  entry('NVIDIA', ['英伟达'], 'US', 'https://research.nvidia.com/', {
    publish: 'ruler livebench',
  }),
  entry('FiscalNote Research', ['FiscalNote'], 'US', 'https://github.com/FiscalNote/BillSum', {
    publish: 'billsum',
  }),
  entry('Microsoft', ['微软'], 'US', 'https://github.com/microsoft/ToolTalk', {
    publish: 'tooltalk',
  }),
  entry('Chan Zuckerberg Initiative', ['CZI'], 'US', 'https://chanzuckerberg.com/', {
    publish: 'medmentions',
  }),
  entry('Northwestern University', ['西北大学（美国）'], 'US', 'https://www.northwestern.edu/', {
    publish: 'codah',
  }),
  entry('Computer Vision Center', ['CVC'], 'ES', 'https://www.cvc.uab.es/', {
    publish: 'docvqa infographicvqa',
    evaluate: 'rank-docvqa',
  }),
  entry('Karlsruhe Institute of Technology', ['KIT', '卡尔斯鲁厄理工学院'], 'DE', 'https://www.kit.edu/', {
    publish: 'kitti',
    evaluate: 'rank-kitti',
  }),
  entry('University of Ljubljana', ['卢布尔雅那大学'], 'SI', 'https://www.uni-lj.si/', {
    publish: 'vot',
  }),
  entry(
    'Max Planck Institute for Intelligent Systems',
    ['MPI-IS', '马普智能系统研究所'],
    'DE',
    'https://sintel.is.tue.mpg.de/',
    {
      publish: 'sintel',
      evaluate: 'rank-sintel',
    },
  ),
  entry(
    'Max Planck Institute for Informatics',
    ['MPI for Informatics', '马普信息学研究所'],
    'DE',
    'https://www.mpi-inf.mpg.de/',
    {
      publish: 'mpii-pose',
    },
  ),
  entry('University of Freiburg', ['弗赖堡大学'], 'DE', 'https://uni-freiburg.de/', {
    publish: 'flyingchairs sceneflow calvin',
  }),
  entry('University of Bonn', ['波恩大学'], 'DE', 'https://www.uni-bonn.de/', {
    publish: 'bonn-rgbd',
  }),
  entry(
    'Institute of Mathematics of the Romanian Academy',
    ['IMAR'],
    'RO',
    'https://vision.imar.ro/human3.6m/description.php',
    {
      publish: 'human36m',
    },
  ),
  entry('OnelineAI', ['HAERAE'], 'KR', 'https://github.com/HAE-RAE/hae-rae-bench', {
    publish: 'haerae',
  }),
  entry('Upstage', ['Upstage AI'], 'KR', 'https://www.upstage.ai/', {
    publish: 'klue',
  }),
  entry('LG AI Research', ['LG 人工智能研究院'], 'KR', 'https://www.lgresearch.ai/', {
    publish: 'korquad',
  }),
  entry('Skelter Labs', [], 'KR', 'https://www.skelterlabs.com/', {
    publish: 'jaquad',
  }),
  entry(
    'Nara Institute of Science and Technology',
    ['NAIST', '奈良先端科学技术大学院大学'],
    'JP',
    'https://www.naist.jp/',
    {
      publish: 'jdocqa',
    },
  ),
  entry(
    'Vietnam National University Ho Chi Minh City',
    ['VNU-HCM', '胡志明市国家大学'],
    'VN',
    'https://vnuhcm.edu.vn/',
    {
      publish: 'viquad vinewsqa',
    },
  ),
  entry('VinAI Research', ['VinAI'], 'VN', 'https://www.vinai.io/', {
    publish: 'phoner',
  }),
  entry(
    'UBC NLP',
    ['University of British Columbia NLP', '英属哥伦比亚大学自然语言处理组'],
    'CA',
    'https://github.com/UBC-NLP',
    {
      publish: 'orca-ar nadi',
    },
  ),
  entry('AI4Bharat', [], 'IN', 'https://ai4bharat.iitm.ac.in/', {
    publish: 'indicxtreme indicsuperb',
  }),
  entry(
    'Indian Institute of Technology Kharagpur',
    ['IIT Kharagpur'],
    'IN',
    'https://github.com/hate-alert/HateXplain',
    {
      publish: 'hatexplain',
    },
  ),
  entry('Alexandra Institute', ['Alexandra Instituttet'], 'DK', 'https://alexandra.dk/', {
    publish: 'scandeval',
  }),
  entry('Språkbanken Text', [], 'SE', 'https://spraakbanken.gu.se/', {
    publish: 'superlim',
  }),
  entry('Allegro AI', ['Allegro'], 'PL', 'https://klejbenchmark.com/', {
    publish: 'klej',
  }),
  entry('Wrocław University of Science and Technology', ['Wrocław Tech'], 'PL', 'https://pwr.edu.pl/', {
    publish: 'polemo',
  }),
  entry('AI Forever', ['ai-forever'], 'RU', 'https://github.com/ai-forever', {
    publish: 'mera',
  }),
  entry('reciTAL', ['reciTAL AI'], 'FR', 'https://arxiv.org/abs/2007.00968', {
    publish: 'piaf mlsum',
  }),
  entry(
    'Université Grenoble Alpes',
    ['格勒诺布尔阿尔卑斯大学'],
    'FR',
    'https://www.univ-grenoble-alpes.fr/',
    {
      publish: 'flue',
    },
  ),
  entry(
    'NILC',
    ['Núcleo Interinstitucional de Linguística Computacional'],
    'BR',
    'https://sites.google.com/view/assin2/',
    {
      publish: 'assin',
    },
  ),
  entry('Athens University of Economics and Business', ['AUEB'], 'GR', 'https://www.aueb.gr/', {
    publish: 'lexglue multieurlex ecthr',
  }),
  entry('University of Bern', ['伯尔尼大学'], 'CH', 'https://www.unibe.ch/', {
    publish: 'swissjudge lextreme',
  }),
  entry('University of Trento', ['特伦托大学'], 'IT', 'https://www.unitn.it/', {
    publish: 'sick lambada mustc',
  }),
  entry(
    'Sorbonne Université',
    ['Sorbonne University', '索邦大学'],
    'FR',
    'https://www.sorbonne-universite.fr/',
    {
      publish: 'mlsum',
    },
  ),
  entry('Maluuba Research', ['Maluuba'], 'CA', 'https://github.com/Maluuba/newsqa', {
    publish: 'newsqa',
  }),
  entry('University of Sheffield', ['谢菲尔德大学'], 'GB', 'https://www.sheffield.ac.uk/', {
    publish: 'ecthr fever',
  }),
  entry('Tampere University', ['坦佩雷大学'], 'FI', 'https://arxiv.org/abs/1910.09387', {
    publish: 'clotho',
  }),
  entry('SigSep', ['Signal Separation'], 'FR', 'https://sigsep.github.io/', {
    publish: 'musdb',
  }),
  entry('Universitat Pompeu Fabra', ['UPF'], 'ES', 'https://mtg.github.io/mtg-jamendo-dataset/', {
    publish: 'mtg-jamendo',
  }),
  entry('Warsaw University of Technology', ['华沙理工大学'], 'PL', 'https://www.pw.edu.pl/', {
    publish: 'esc50',
  }),
  entry('Fondazione Bruno Kessler', ['FBK'], 'IT', 'https://aclanthology.org/N19-1202/', {
    publish: 'sick mustc',
  }),
  entry(
    'LIUM',
    ["Laboratoire d'Informatique de l'Université du Mans"],
    'FR',
    'https://lium.univ-lemans.fr/',
    {
      publish: 'tedlium',
    },
  ),
  entry('University of Zurich', ['UZH', '苏黎世大学'], 'CH', 'https://www.uzh.ch/', {
    publish: 'uzh-fpv',
  }),
  entry('Imperial College London', ['伦敦帝国理工学院'], 'GB', 'https://github.com/stepjam/RLBench', {
    publish: 'hpatches rlbench',
  }),
  entry('University of Alberta', ['阿尔伯塔大学'], 'CA', 'https://arxiv.org/abs/1207.4708', {
    publish: 'ale',
  }),
  entry(
    'Intel Labs',
    ['英特尔研究院'],
    'US',
    'https://www.intel.com/content/www/us/en/research/overview.html',
    {
      publish: 'carla',
    },
  ),
  entry('Amazon Web Services', ['AWS', '亚马逊云科技'], 'US', 'https://aws.amazon.com/', {
    publish: 'tabarena',
  }),
  entry('Zalando Research', ['Zalando'], 'DE', 'https://github.com/zalandoresearch/fashion-mnist', {
    publish: 'fashion-mnist',
  }),
  entry('Ruhr University Bochum', ['波鸿鲁尔大学'], 'DE', 'https://www.ruhr-uni-bochum.de/', {
    publish: 'gtsrb',
  }),
  entry('UMC Utrecht', ['University Medical Center Utrecht'], 'NL', 'https://www.umcutrecht.nl/', {
    publish: 'drive-retina camelyon',
  }),
  entry('Radboudumc', ['Radboud University Medical Center'], 'NL', 'https://www.radboudumc.nl/', {
    publish: 'camelyon',
  }),
  entry('Simula', ['Simula Research Laboratory'], 'NO', 'https://www.simula.no/', {
    publish: 'kvasir-seg',
  }),
  entry('Czech Technical University in Prague', ['CTU', '捷克布拉格理工大学'], 'CZ', 'https://www.cvut.cz/', {
    publish: 'bop',
  }),
  entry('nuTonomy', ['nuScenes'], 'US SG', 'https://www.nuscenes.org/', {
    publish: 'nuscenes',
  }),
  entry('Laude Institute', [], 'US', 'https://www.laude.org/', {
    publish: 'terminal-bench',
    evaluate: 'rank-terminal-bench',
  }),
  entry('Farama Foundation', ['Farama'], 'US', 'https://farama.org/', {
    maintain: 'ale',
  }),
  entry(
    'DeepResearch Bench Team',
    ['DeepResearch Bench'],
    'CN',
    'https://github.com/Ayanami0730/deep_research_bench',
    {
      maintain: 'deepresearch-bench deepresearch-bench-ii',
      evaluate: 'deepresearch-board',
    },
  ),
  entry('GAIA Benchmark', ['GAIA'], '', 'https://huggingface.co/spaces/gaia-benchmark/leaderboard', {
    maintain: 'gaia',
    evaluate: 'rank-gaia',
  }),
  entry('MMLU Team', ['MMLU'], 'US', 'https://github.com/hendrycks/test', {
    evaluate: 'rank-mmlu',
  }),
  entry('Cityscapes Team', ['Cityscapes'], 'DE', 'https://www.cityscapes-dataset.com/', {
    host: 'rank-cityscapes',
    evaluate: 'rank-cityscapes',
  }),
  entry('MLVU Team', ['MLVU'], 'CN', 'https://github.com/JUNJIE99/MLVU', {
    maintain: 'mlvu',
    evaluate: 'rank-mlvu',
  }),
  entry('RoboTwin Team', ['RoboTwin'], '', 'https://github.com/RoboTwin-Platform/RoboTwin', {
    maintain: 'robotwin',
  }),
  entry('OmniDocBench Team', ['OmniDocBench'], 'CN', 'https://github.com/opendatalab/OmniDocBench', {
    maintain: 'omnidocbench',
  }),
  entry('OpenBMB', ['OpenBMB Community'], 'CN', 'https://github.com/OpenBMB', {
    maintain: 'infinitebench olympiadbench toolbench',
    evaluate: 'rank-infinitebench',
  }),
  entry('THU-KEG', ['THUDM', '清华大学知识工程实验室', 'THUKEG'], 'CN', 'https://github.com/THUDM', {
    maintain: 'longbench alignbench androidlab agentbench',
    evaluate: 'rank-agentbench rank-longbench',
  }),
]
