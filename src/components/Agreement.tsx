import { useRef, useState } from 'react'

export type PassCount = 50 | 95
const options: PassCount[] = [50, 95]

// With equal marginals and 10 disagreements, each rater alone passes five.
export function agreementExample(pass: PassCount) {
  const rate = pass / 100
  const expected = rate ** 2 + (1 - rate) ** 2
  const kappa = (0.9 - expected) / (1 - expected)
  return {
    accepted: pass - 5,
    rejected: 95 - pass,
    kappa: kappa.toFixed(3).replace('-', '−'),
  }
}

export default function Agreement() {
  const [pass, setPass] = useState<PassCount>(50)
  const method = useRef<HTMLDialogElement>(null)
  const { accepted, rejected, kappa } = agreementExample(pass)
  const experiment = `/panoramas/human-ai-agreement/?pass=${pass}#paradox`

  return (
    <article className="lab" aria-labelledby="try">
      <div className="row labbar">
        <span>
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          ~/lab/agreement
        </span>
        <span>教学示例</span>
      </div>
      <div className="labmain">
        <h2 id="try">人和 AI 的判断有 90% 一致，够吗？</h2>
        <p className="minor">每组看 100 条回答，换一组试试。</p>
        <div
          className="dist"
          role="group"
          aria-label="切换人工和 AI 各自的通过率"
        >
          {options.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={pass === n}
              onClick={() => setPass(n)}
            >
              各自通过 {n} 条
            </button>
          ))}
        </div>
        <div className="matrix">
          <div className="squares" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => {
              // A fixed permutation keeps the same ten disagreements in both views.
              const rank = (i * 37) % 100
              return (
                <i
                  key={i}
                  className={
                    rank < accepted ? 'match' : rank < 90 ? 'block' : 'mismatch'
                  }
                />
              )
            })}
          </div>
          <div className="legend">
            <p>
              <i className="marker match" />
              都通过 <b>{accepted}</b>
            </p>
            <p>
              <i className="marker block" />
              都拦下 <b>{rejected}</b>
            </p>
            <p>
              <i className="marker mismatch" />
              有分歧 <b>10</b>
            </p>
            <p className="kappa">
              Cohen’s κ <b>{kappa}</b>
            </p>
          </div>
        </div>
        <div className="readout" role="status" aria-atomic="true">
          人工拦下的 {100 - pass} 条里，AI{' '}
          {rejected === 0 ? (
            <>
              却<b>一条也没拦下</b>
            </>
          ) : (
            <>
              也拦下了 <b>{rejected} 条</b>
            </>
          )}
          。<span className="sr-only">一致率 90%，κ 为 {kappa}。</span>
        </div>
        <div className="labfoot">
          <button
            type="button"
            onClick={() => method.current?.showModal()}
            aria-haspopup="dialog"
          >
            怎么算的？
          </button>
          <a href={experiment}>去完整实验调参数 ↗</a>
        </div>
      </div>
      <dialog
        ref={method}
        aria-labelledby="why"
        onClick={(event) => {
          if (event.currentTarget === event.target) event.currentTarget.close()
        }}
      >
        <div className="row top">
          <h2 id="why">为什么 90% 一致还不够？</h2>
          <button
            className="x"
            aria-label="关闭说明"
            onClick={() => method.current?.close()}
          >
            ×
          </button>
        </div>
        <div className="info">
          <p>
            每个小格代表一条回答。两组都是 90 条判断相同，另外 10
            条里，人工单独放过 5 条，AI 单独放过 5 条。
          </p>
          <p>
            第一组，人工拦下 50 条，AI 和人一起拦下了 45
            条。第二组，双方各自拦下 5
            条，却连一条都没有重合。只看总一致率，很容易错过这个区别。
          </p>
          <p>
            如果双方各自按通过率 p 独立判断，预期一致率为{' '}
            <code>p² + (1 − p)²</code>。两组分别是 50% 和 90.5%。用{' '}
            <code>κ = (实际一致率 − 预期一致率) / (1 − 预期一致率)</code>{' '}
            扣除偶然一致的影响，分别得到 0.800 和 −0.053。
          </p>
          <p>
            这里用人工判断作对照，是否判对还需要独立依据。两组数据都是教学示例。
            <a href={experiment}>完整实验</a> ·{' '}
            <a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.cohen_kappa_score.html">
              公式说明
            </a>
          </p>
        </div>
      </dialog>
    </article>
  )
}
