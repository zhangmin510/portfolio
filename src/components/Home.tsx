import notes from '../data/notes.json'
import { useEffect, useRef, useState } from 'react'
import { LATEST_PANORAMAS, PANORAMA_FILES } from '../commands/filesystem'
import { PROFILE, PROJECTS, WEBSITES, localLink } from '../data/portfolio'
import Agreement from './Agreement'
import CopyLink from './CopyLink'
import Find from './Find'
import StudyPaths from './StudyPaths'
import Yearbook from './Yearbook'
import './Home.css'
import './Reading.css'

const shelves = [
  {
    heading: '学习与研究',
    slugs: [
      'eval-quest',
      'benchmark-explorer',
      'evalpapers',
      'evaltube',
      'evalfrontier',
    ],
  },
  {
    heading: '动手做实验',
    slugs: ['autoeval', 'weight-space', 'cube-guide', 'programmer-life'],
  },
  {
    heading: '看世界，也看变化',
    slugs: ['panoramas', 'china-civ', 'timecapsule', 'policy-radar'],
  },
]
const bySlug = new Map(WEBSITES.map((site) => [site.slug, site]))
const works = [
  {
    slug: 'eval-quest',
    image: 'eval-quest',
    alt: '评测探索局的闯关地图',
    summary:
      '第一次接触评测？从量尺开始，闯过 12 关，试着判断一次模型升级值不值。',
    question: '高了 6 分，就该换模型吗？',
    note: '平均分上涨时，原来答对的题仍可能答错。我把两次答题结果放在一起，让你分别数出进步和退步的题。做一次配对比较，再决定要不要换。',
    next: '去实验工坊试试配对比较',
    target: '#lab-paired',
  },
  {
    slug: 'benchmark-explorer',
    image: 'benchmarks',
    alt: '全球 AI 评测导航的任务检索页面',
    query: '#q=' + encodeURIComponent('中文检索重排'),
    summary:
      '想测中文检索重排？从这组候选基准开始，比一比任务、数据和使用条件。',
    question: '为什么从任务开始找基准？',
    note: '两个榜单都写着「检索」，一个让你找回文档，一个让你把候选文档排好序。我把任务和语言放在入口，再把标注、使用条件和出处放在一起，方便你判断能否直接拿来测。',
    next: '查看中文重排候选',
  },
  {
    slug: 'china-civ',
    image: 'china-civ',
    alt: '中华舆图的六角地形地图',
    summary: '换个视角看家乡。在同一幅地图上切换地形与人口，看看人们住在哪里。',
    question: '地图上的六角格能告诉你什么？',
    note: '山脉延伸到哪里，城市又聚在哪里？我用 25 公里六角格把不同图层对齐。它能帮你看出大片区域的差异，具体街区的人口分布还得看更细的数据。',
    next: '在地图上找到家乡',
  },
]

const selections = [
  {
    slug: 'celestron-90dx-guide',
    date: '2027-01-01',
    title: '一台 90 mm 望远镜，在上海能看到什么？',
    summary: '按月查 20 个目标的高度，再用模拟图看看它们在目镜里有多大。',
  },
  {
    slug: 'us-china-leadership-teams',
    date: '2027-01-01',
    title: '美中最高领导人，身边各有一套怎样的班底？',
    summary: '左右对照白宫幕僚和中共中央的办事机构，看一份文件怎样走到领导人面前。',
  },
  {
    slug: 'emerging-languages',
    date: '2026-12-26',
    title: '从 Rust、Bun 到 Anthropic 的 Rattle',
    summary: '看 Bun 为什么换了实现语言，再试试给一段算错了的程序写契约。',
  },
  {
    slug: 'ai-pain-points',
    date: '2026-12-26',
    title: 'AI 又做错了，这次怎么改？',
    summary: '从 18 个使用痛点找到处理办法，试着核对一张表、两版底稿和一条日程。',
  },
  {
    slug: 'personal-enterprise-context',
    date: '2026-12-26',
    title: '个人与企业上下文，AI 该用哪一条？',
    summary: '给同一封周报换个收件人，看个人偏好和公司权限怎样影响结果。',
  },
  {
    slug: 'ai-search-benchmark-paper',
    date: '2026-12-25',
    title: '查找 AI 搜索评测的选题空白',
    summary: '基准库增至 41 项，区分「找到一篇」和「找全一组」。',
  },
  {
    slug: 'human-ai-agreement',
    date: '2026-12-25',
    title: '六位模型评委都同意，人也会同意吗？',
    summary: '补入两项研究，讨论模型共识和人工偏好之间的差距。',
  },
]

function WorkGallery() {
  const all = useRef<HTMLDialogElement>(null)
  return (
    <section className="band" id="works">
      <div className="row headline">
        <h2>
          <span className="num">01 /</span>精选作品
        </h2>
        <button
          type="button"
          onClick={() => all.current?.showModal()}
          aria-haspopup="dialog"
        >
          全部 {WEBSITES.length} 个入口 <span className="arrow">→</span>
        </button>
      </div>
      <div className="projects">
        {works.map((work) => {
          const site = bySlug.get(work.slug)!
          const href = localLink(site.href) + (work.query || '')
          return (
            <article key={work.slug}>
              <a className="work" href={href}>
                <figure>
                  <img
                    src={`/lab/${work.image}.webp`}
                    srcSet={`/lab/${work.image}-sm.webp 456w, /lab/${work.image}.webp 848w`}
                    sizes="(max-width: 800px) 90vw, (min-width: 1267px) 365px, 30vw"
                    width="848"
                    height="530"
                    loading="lazy"
                    decoding="async"
                    alt={work.alt}
                  />
                </figure>
                <h3>
                  {site.name} <span aria-hidden="true">↗</span>
                </h3>
                <p>{work.summary}</p>
              </a>
              <details className="case-note">
                <summary>{work.question}</summary>
                <p>{work.note}</p>
                <a href={href + (work.target || '')}>{work.next} →</a>
              </details>
            </article>
          )
        })}
      </div>
      <dialog
        ref={all}
        aria-labelledby="alltitle"
        onClick={(event) => {
          if (event.currentTarget === event.target) event.currentTarget.close()
        }}
      >
        <div className="row top">
          <h2 id="alltitle">按兴趣浏览 · {WEBSITES.length} 个入口</h2>
          <button
            className="x"
            aria-label="关闭作品目录"
            onClick={() => all.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="shelves">
          {shelves.map((group) => (
            <section className="shelf" key={group.heading}>
              <h3>{group.heading}</h3>
              {group.slugs.map((slug) => {
                const site = bySlug.get(slug)!
                return (
                  <a key={slug} href={localLink(site.href)}>
                    <strong>
                      {site.name} <span aria-hidden="true">↗</span>
                    </strong>
                    <small>{site.label}</small>
                  </a>
                )
              })}
            </section>
          ))}
        </div>
      </dialog>
    </section>
  )
}

function Notebook() {
  return (
    <section className="band notebook" id="notes" aria-labelledby="notes-title">
      <div className="row headline">
        <h2 id="notes-title">
          <span className="num">03 /</span>实验手记
        </h2>
        <a href="/notes/">全部手记与订阅 ↗</a>
      </div>
      <div className="note-grid">
        {notes.map((n) => (
          <a href={'/notes/' + n.slug + '/'} key={n.slug}>
            <small>
              {n.label}　/　约 {n.minutes} 分钟
            </small>
            <h3>{n.title}</h3>
            <p>{n.lead}</p>
            <span>阅读并动手试 →</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Updates() {
  return (
    <section className="band" id="recent">
      <div className="row headline">
        <h2>
          <span className="num">04 /</span>更新选读
        </h2>
        <a href="/panoramas/?view=updates">
          全部更新摘要 <span className="arrow">↗</span>
        </a>
      </div>
      {selections.map((pick) => {
        const page = PANORAMA_FILES.find((item) => item.slug === pick.slug)!
        // After a new release, show the current note until the next editorial selection.
        const selected = page.updatedAt === pick.date
        return (
          <a className="update" key={page.slug} href={page.href}>
            <time dateTime={page.updatedAt}>
              {page.updatedAt.replace(/-/g, '.')}
            </time>
            <span>
              <b>{selected ? pick.title : page.subtitle}</b>
              <small>{selected ? pick.summary : page.updateSummary}</small>
            </span>
            <span aria-hidden="true">↗</span>
          </a>
        )
      })}
      <details className="newest">
        <summary>最近上架的 {LATEST_PANORAMAS.length} 张全景图</summary>
        <div>
          {LATEST_PANORAMAS.map((page) => (
            <a key={page.slug} href={page.href}>
              {page.title} →
            </a>
          ))}
        </div>
      </details>
    </section>
  )
}

export interface HomeProps {
  openTerminal: (command?: string) => void
  shortcut: string
}

export default function Home({ openTerminal, shortcut }: HomeProps) {
  const [candidate, setCandidate] = useState(false)
  useEffect(
    () => setCandidate(document.documentElement.hasAttribute('data-candidate')),
    [],
  )
  return (
    <div className="lab-home" id="top">
      <a className="skip" href="#main">
        跳到正文
      </a>
      <header>
        <div className="container row">
          <a className="brand" href="#top" aria-label="张敏的主页">
            <svg
              width="27"
              height="25"
              viewBox="0 0 27 25"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
            >
              <path d="M2 4l9 8-9 8M13 20h13" />
            </svg>
            zhangmin<span>.name</span>
          </a>
          <nav aria-label="主导航">
            <a href="#works">精选作品</a>
            <a href="#paths">学习路线</a>
            <a href="#notes">手记</a>
            <a href="#recent">更新</a>
            <a href="#about">关于我</a>
            <Find />
            <button
              className="shell"
              onClick={() => openTerminal()}
              aria-haspopup="dialog"
              aria-keyshortcuts="Meta+k Control+k"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="1" y="2" width="16" height="14" rx="3" />
                <path d="m4 6 3 3-3 3m5 0h5" />
              </svg>
              终端 <kbd>{shortcut}</kbd>
            </button>
          </nav>
        </div>
      </header>
      <main className="container" id="main" tabIndex={-1}>
        <section className="intro" aria-label="关于本站与互动实验">
          <div>
            <p className="id">
              <b>我是张敏</b>
              <i>/</i> AI 工程师 <i>/</i>{' '}
              <a
                className="place"
                href="/china-civ/#place=whc-1334"
                title="在中华舆图里看杭州西湖"
                aria-label="杭州，在中华舆图里看西湖"
              >
                杭州 ↗
              </a>
            </p>
            <h1>
              AI 真的
              <br />
              变好了吗<span>？</span>
            </h1>
            <p className="copy">
              我做 AI
              评测工具，把分数背后的问题做成小实验。也用交互地图，带你从模型训练逛到家乡的山河。
            </p>
            <div className="cta">
              <a href="#works">
                看三件代表作 <span className="arrow">↓</span>
              </a>
              <a href="/panoramas/">
                全部 {PANORAMA_FILES.length} 张全景图{' '}
                <span className="arrow">↗</span>
              </a>
            </div>
          </div>
          <Agreement />
        </section>
        <WorkGallery />
        <StudyPaths />
        <Notebook />
        <Updates />
        <section className="band bio" id="about">
          <div>
            <p className="id">
              <span className="about-prompt">$</span> whoami
            </p>
            <h2>张敏 · {PROFILE.motto}</h2>
            <p>
              我在杭州做 AI
              评测工具，也写后端和分布式系统。日常碰到的小麻烦，我喜欢动手做个东西解决。比如让
              <a href={PROJECTS.find((p) => p.name === 'MeetingCopter')?.href}>
                直升机飞过屏幕
              </a>
              ，提醒自己开会，或者让
              <a
                href={PROJECTS.find((p) => p.name === 'obsidian-podium')?.href}
              >
                一篇笔记直接变成幻灯片
              </a>
              。
            </p>
            <p>
              每年留三个词。从 2020 年的「家」到 2026
              年的「认知」，我把记下来的六个年份做成了 50 秒的《年岁有词》。
            </p>
            <div className="links">
              <a href={PROFILE.github}>GitHub ↗</a>
              <button
                onClick={() => openTerminal('projects')}
                aria-haspopup="dialog"
              >
                项目与源码 →
              </button>
              <button
                onClick={() => openTerminal('留言')}
                aria-haspopup="dialog"
              >
                公开留言 →
              </button>
              <a href="/panoramas/feed.xml">订阅全景图 RSS ↗</a>
            </div>
          </div>
          <Yearbook />
        </section>
      </main>
      <footer>
        <div className="container row">
          <span>© 张敏 · zhangmin.name</span>
          {candidate && (
            <a
              data-live-link="true"
              className="preview-ref"
              href={PROFILE.website + '/'}
            >
              候选版 RC1 · 查看正式版 ↗
            </a>
          )}
          <div className="foot-actions">
            <CopyLink href="/" label="分享主页" />
            <a href="/panoramas/?saved=1">我的收藏</a>
            <a href="#top">回到顶部 ↑</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
