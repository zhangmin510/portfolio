// Access findings use the source cited by each benchmark's accessNote.
// Each row describes just one verified scope. No carryover between train, validation and test.
const open = 'open',
  partial = 'partial',
  apply = 'apply',
  withheld = 'private'
const split = (zh, en, questions, answers, extra = {}) => ({ scope: [zh, en], questions, answers, ...extra })
const dev = () => split('验证集', 'Validation', open, open)
const test = () => split('正式测试', 'Test', open, withheld)
export default {
  quarel: [split('原版训练、开发和测试集', 'Original train, dev and test', open, open)],
  booksum: [split('对齐与准备脚本', 'Alignment and preparation scripts', partial, undefined, { code: open })],
  biasbios: [split('原始网页重建', 'Web archive reconstruction', partial, undefined, { code: open })],
  wildguard: [split('wildguardtest 分类标签', 'wildguardtest classification labels', open, open)],
  math: [split('合并镜像，含原题和解答', 'Combined mirror with solutions', open, open)],
  apps: [split('训练与测试用例', 'Train and test cases', open, partial)],
  textvqa: [dev(), test()],
  textcaps: [dev(), test()],
  temporalbench: [split('受限数据仓库', 'Gated repository', apply)],
  tvqa: [
    split('训练和验证标注与特征', 'Train and validation labels and features', partial, open),
    split('测试特征', 'Test features', partial, withheld),
  ],
  proofwriter: [split('问答及证明', 'Questions, answers and proofs', open, open)],
  voxceleb: [split('验证清单，缺少音频', 'Verification lists without audio', partial)],
  jdocqa: [split('问答标注，文档另备', 'Annotations, documents separately', partial, open)],
  viquad: [split('UIT-ViQuAD 1.0', 'UIT-ViQuAD 1.0', apply)],
  vinewsqa: [split('健康新闻问答', 'Health news QA', apply)],
  indommlu: [split('论文原始 CSV', 'Original CSV', open, open)],
  fquad: [split('1.0 官方归档待确认', '1.0 archive unconfirmed', 'unknown')],
  ecthr: [split('ECHR-ACL2019 归档', 'ECHR-ACL2019 archive', open, open)],
  webnlg: [split('三元组与参考文本', 'Triples and references', open, open)],
  sick: [split('相似度与蕴含标签', 'Similarity and entailment', open, open)],
  mlsum: [split('非商业研究语料', 'Noncommercial research corpus', open, open, { code: open })],
  lambada: [split('开发集和测试集的末词', 'Final word, dev and test', open, open)],
  mlqa: [split('原版多语言问答', 'Original multilingual QA', open, open, { code: open, scorer: open })],
  wikilingua: [split('跨语言文档与摘要对', 'Cross-lingual document and summary pairs', open, open)],
  mustc: [split('语音和译文，当前入口待确认', 'Audio and transcripts, current access unverified', 'unknown')],
  tedlium: [split('第 3 版原始下载待确认', 'Original release 3 download unconfirmed', 'unknown')],
  ale: [split('模拟器与游戏环境', 'Emulator and game environment', undefined, undefined, { code: open })],
  crafter: [
    split('交互环境和计分脚本', 'Interactive environment and scorer', undefined, undefined, {
      code: open,
      scorer: open,
    }),
  ],
  tabarena: [split('评测套件', 'Evaluation package', undefined, undefined, { code: open })],
  nuscenes: [split('需注册的标注分区', 'Labeled splits after registration', apply, apply, { code: open })],
}
