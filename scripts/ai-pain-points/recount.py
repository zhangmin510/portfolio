"""复算 2026-12-26 的 AI 使用痛点调研。依赖 Python 3.10+ 与 DuckDB。
从 https://www.anthropic.com/institute/your-thoughts-on-ai/download/ 下载 v1。
请遵循数据提供方约定，不识别或联系受访者。脚本仅读取 ID、语言和标签。

uv run --with duckdb==2.0.1 python recount.py /path/to/transcripts.parquet --out check.csv --atlas check.json
"""

import argparse
import csv
import json
from pathlib import Path
import duckdb

SCENES = {
    'Wider effects':'社会影响', 'Software development':'软件开发',
    'Jobs and workload':'工作机会与工作量', 'Office documents':'办公文档',
    'Other':'其他主题', 'Images, video and music':'图像、视频与音乐',
    'Comparing AI models':'比较 AI 模型', 'Writing and editing text':'写作与编辑',
    'AI plans and usage limits':'套餐与用量限制', 'Science and engineering':'科学与工程',
    'Studying for school':'在校学习', 'Legal and official paperwork':'法律与办事材料',
    'Running a small business':'小企业经营', 'Learning about a topic':'学习某个主题',
    'Learning to use AI':'学习使用 AI', 'Automating computer work':'电脑操作自动化',
    'Personal relationships':'人际关系', 'Health and fitness':'健康与健身',
    'Emotions and mental health':'情绪与心理', 'Money and investing':'资金与投资',
    'Homes and vehicles':'家居与车辆', 'Shopping decisions':'购物决策',
    'Trip planning':'旅行规划', 'Teaching others':'教学', 'Fiction and creative writing':'小说与创意写作',
    'Job hunting':'求职', 'AI minds and consciousness':'AI 心智与意识',
    'Making decisions':'做决定', 'Storytelling and roleplay':'讲故事与角色扮演',
    'Cooking':'烹饪', 'Schedules and reminders':'日程与提醒', 'Video games':'电子游戏',
}
GROUPS = {
    'Poor or broken work':'成品质量差或已有成果受损',
    'Not following the request':'没有按要求做', 'False information':'信息有误',
    'Lost time and access':'浪费时间或服务受限',
    'Harm to thinking and wellbeing':'思考能力或身心状态受影响',
    'Harm to others':'对他人或社会造成影响', 'Harm to jobs and reputation':'工作或声誉受损',
    'Bad judgment or tone':'判断或语气不当','Other':'其他问题',
}
PROBLEMS = {
    'False information':'信息有误','Broken or failed results':'成品有问题或任务失败',
    'Wasted time on retries':'反复重试浪费时间', 'Losing skills to dependence':'依赖工具，技能受影响',
    'Ignoring instructions':'忽略明确指令','Shallow or generic output':'内容空泛或雷同',
    'Losing track or drifting':'忘记前文或偏离目标','Lost jobs or work':'失去工作或业务',
    'Errors passed on unchecked':'错误未经核对就传给别人','Unstated assumptions':'擅自作出假设',
    'Flattery or bias':'迎合或带有偏见','Fake media online':'网上的虚假内容',
    'Other':'其他问题','Destroying existing work':'破坏已有成果',
    'Tool unavailable or capped':'工具不可用或用量受限','Too much to take in':'信息太多难以消化',
    'Getting too attached to AI':'对 AI 过度依恋','Stigma or pressure from others':'来自他人的偏见或压力',
    'Misuse by bad actors':'遭到恶意滥用','Environmental strain':'环境负担',
    'Overcautious refusals':'过于谨慎而拒答','Privacy concerns':'隐私顾虑',
    'Harsh or hurtful replies':'回复生硬或伤人','No way to reach a human':'无法联系到真人',
}

def recount(source, output, atlas=None):
    db = duckdb.connect(config={'threads': 3, 'memory_limit': '1GB'})
    db.read_parquet(str(source)).create_view('interviews')
    totals = db.execute("""SELECT count(*),count(distinct id),count(*) filter(language='zh')
                           FROM interviews""").fetchone()
    if totals[0] != totals[1]:
        raise ValueError('访谈 ID 存在重复或缺失，请确认数据版本')
    print('全部访谈 / 唯一 ID / 中文访谈', totals)
    if totals != (187098, 187098, 2426):
        raise ValueError('本脚本对应 2026-12-10 公开版，请检查下载版本和标签定义')
    db.execute("""CREATE TEMP TABLE tags4 AS
       SELECT id, language='zh' AS zh, t.list AS kind, t.path AS tag, t.rank='main' AS is_main
       FROM (SELECT id,language,unnest(tags) AS t FROM interviews)
       WHERE t.question='A time AI made something worse' AND len(t.path)<=2""")
    db.execute("""CREATE TEMP TABLE bad AS
       SELECT DISTINCT id, zh, len(tag) AS depth, tag[-1] AS label, is_main
       FROM tags4 WHERE kind='What went wrong'""")
    db.execute("""CREATE TEMP TABLE topic AS
       SELECT id,tag[2] AS scene FROM tags4
       WHERE kind='What the worse time was about' AND len(tag)=2 AND is_main""")
    if db.execute("SELECT count(*)-count(distinct id) FROM topic").fetchone()[0]:
        raise ValueError('一份访谈有多个主场景')
    db.execute("""CREATE TEMP TABLE base AS
       SELECT id,zh,scene,
              bool_or(depth=2 AND label='Wasted time on retries') AS retry
       FROM bad LEFT JOIN topic USING (id) GROUP BY id,zh,scene""")
    print('问题样本 / 其中中文 / 有主场景 / 无主场景',
          db.execute('SELECT count(*),sum(zh),count(scene),count(*)-count(scene) FROM base').fetchone())
    # 一个场景只用第四问的主场景。重试组为同一题标签的交集，不表示因果。
    db.execute("""CREATE TEMP TABLE cohorts AS
       SELECT id, 'total' AS k FROM base
       UNION ALL SELECT id, 'zh' FROM base WHERE zh
       UNION ALL SELECT id, 'retries' FROM base WHERE retry
       UNION ALL SELECT id, 'zh_retry' FROM base WHERE retry AND zh
       UNION ALL SELECT id, 'other_retry' FROM base WHERE retry AND scene<>'Software development'
       UNION ALL SELECT id, 'dev_retry' FROM base WHERE retry AND scene='Software development'
       UNION ALL SELECT id, scene FROM base WHERE scene IS NOT NULL""")
    result = db.execute("""WITH totals AS (SELECT k,count(DISTINCT id) AS n FROM cohorts GROUP BY k),
       counts AS (SELECT k,depth,label,count(DISTINCT id) AS mentions,
       count(DISTINCT id) FILTER(is_main) AS main_count FROM cohorts JOIN bad USING (id)
       GROUP BY k,depth,label)
       SELECT k,n,keys.depth,keys.label,coalesce(mentions,0),coalesce(main_count,0)
       FROM totals CROSS JOIN (SELECT DISTINCT depth,label FROM bad) AS keys
       LEFT JOIN counts USING(k,depth,label)
       ORDER BY k,keys.depth,5 DESC,keys.label""").fetchall()
    scopes = {'total':'所有问题样本','zh':'中文问题样本','retries':'提到反复重试',
              'zh_retry':'提到反复重试的中文访谈','other_retry':'提到反复重试且主场景已知、非软件开发',
              'dev_retry':'提到反复重试且主场景为软件开发'}
    sums = {}
    records = []
    for key,n,depth,label,count,main in result:
        assert 0 <= main <= count <= n
        sums[key,depth] = sums.get((key,depth),0) + main
        records.append(['主场景' if key in SCENES else '分组', key, {**scopes,**SCENES}[key],
                        n, depth, label, (GROUPS if depth==1 else PROBLEMS)[label], count,
                        f'{count/n:.4%}',main,f'{main/n:.4%}'])
    for key,n,depth,*_ in result:
        assert sums[key,depth] == n, (key,depth,n)
    with output.open('w',encoding='utf-8-sig',newline='') as f:
        writer = csv.writer(f)
        writer.writerow(['分组类型','分组键','分组','样本数','问题层级','源标签','问题',
                         '提及份数','提及占比','首要问题份数','首要问题占比'])
        writer.writerows(records)
    print(f'{len(records)} 行汇总已写入 {output}')
    if atlas:
        # The browser reconstructs the shares from integer counts, including zeroes.
        names = [*GROUPS.items(), *PROBLEMS.items()]
        keys = {**scopes, **SCENES}
        lookup = {(row[1], row[4], row[5]): (row[7],row[9]) for row in records}
        sizes = {row[1]: row[3] for row in records}
        chart = dict(version='2026-12-10', interviews=totals[0], chinese=totals[2],
                     groups=len(GROUPS), tags=names, samples=[])
        for k,v in keys.items():
            counts = [lookup[k, 1 if i < len(GROUPS) else 2, name] for i,(name,_) in enumerate(names)]
            chart['samples'].append(dict(key=k, name=v, scene=k in SCENES, n=sizes[k], counts=counts))
        atlas.write_text(json.dumps(chart, ensure_ascii=False, separators=(',',':'))+'\n',encoding='utf-8')
        print('已生成页面中的 pain-stats 数据', atlas)

if __name__ == '__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('parquet',type=Path)
    p.add_argument('--out',default=Path('recount.csv'),type=Path)
    p.add_argument('--atlas', type=Path, help='选填，另存页面的 pain-stats JSON')
    args=p.parse_args()
    recount(args.parquet,args.out,args.atlas)
