import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BadgeCheck, BookOpen, Check, ChevronLeft, ChevronRight, Compass, Gauge, GraduationCap, Lock, MonitorSmartphone, Play, RefreshCcw, ShieldCheck, Sparkles, Trophy, X } from 'lucide-react'
import heroImage from './assets/course-hero.png'
import './App.css'

const course = {
  "slug": "gemini-ai-course",
  "title": "Gemini AI Mastery",
  "hero": "Master Gemini, Google AI Pro, and Ultra workflows.",
  "accent": "#1f6f9f",
  "soft": "#e8f4fb",
  "track": "Gemini",
  "sources": [
    [
      "Gemini subscriptions",
      "https://gemini.google/subscriptions/",
      "Google AI Pro and Ultra plan framing."
    ],
    [
      "Gemini API docs",
      "https://ai.google.dev/gemini-api/docs",
      "Gemini model and developer workflow documentation."
    ],
    [
      "Gemini app",
      "https://gemini.google.com/",
      "Consumer Gemini app surface."
    ]
  ],
  "lessons": [
    [
      "Gemini Command Center",
      "Learn Gemini for writing, planning, coding help, image understanding, and Google-connected workflows.",
      "Give Gemini task, context, source priority, and output format. Use it for drafting, analysis, learning, multimodal inspection, and planning. Verify high-stakes claims."
    ],
    [
      "Prompt Workshop",
      "Build prompts that make Gemini useful inside real work.",
      "Strong prompts define role, goal, audience, constraints, examples, and final format. Ask for uncertainty when facts matter."
    ],
    [
      "Deep Research Lab",
      "Turn messy questions into grounded research plans.",
      "Ask for search strategy, source criteria, evidence tables, contradictions, and next questions before final synthesis."
    ],
    [
      "Google Workspace Flow",
      "Use Gemini around docs, sheets, slides, and mail responsibly.",
      "Separate extraction from transformation. Review private data rules before uploading or connecting work content."
    ],
    [
      "Gemini Coding Drill",
      "Delegate code explanations, test plans, and implementation sketches.",
      "Give repo context, expected behavior, edge cases, and verification commands. Never accept code without running tests."
    ],
    [
      "Pro vs Ultra Advisor",
      "Choose plan level based on workload and limits.",
      "Pro fits steady advanced use. Ultra fits heavy users needing highest access and premium limits. Always confirm current pricing."
    ],
    [
      "Capstone",
      "Create a 7-day Gemini operating loop.",
      "Combine prompt templates, research workflows, Workspace routines, and review checkpoints."
    ]
  ]
}
const key = course.slug + '-progress-v1'

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(key)) || {} } catch { return {} }
}

export default function App() {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(loadProgress)
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const lesson = course.lessons[active]
  const doneCount = course.lessons.filter((_, index) => progress[index]?.done).length
  const xp = Object.values(progress).reduce((sum, item) => sum + (item.xp || 0), 0)
  const percent = Math.round((doneCount / course.lessons.length) * 100)

  useEffect(() => localStorage.setItem(key, JSON.stringify(progress)), [progress])

  function claim(points = 100) {
    setProgress((current) => ({ ...current, [active]: { done: true, xp: Math.max(current[active]?.xp || 0, points) } }))
  }

  return (
    <main style={{ '--accent': course.accent, '--soft': course.soft }}>
      <section className="hero">
        <img src={heroImage} className="hero-img" alt="" />
        <div className="hero-layer">
          <div className="hero-copy">
            <span className="eyebrow"><GraduationCap size={16} /> Interactive AI Course</span>
            <h1>{course.hero}</h1>
            <p>A full gamified course with missions, quizzes, sliders, badges, XP, source checks, plan strategy, and progress saved on this device.</p>
            <div className="actions">
              <button className="primary" onClick={() => setActive(0)}><Play size={18} /> Start course</button>
              <button className="secondary" onClick={() => setSourcesOpen(true)}><ShieldCheck size={18} /> Official sources</button>
            </div>
          </div>
          <div className="stats">
            <Stat label="Level" value={doneCount + 1} />
            <Stat label="XP" value={xp} />
            <Stat label="Complete" value={percent + '%'} />
          </div>
        </div>
      </section>

      <section className="course">
        <aside className="map">
          <div className="map-head">
            <div><span className="eyebrow tiny">Course Map</span><h2>{course.lessons.length} missions</h2></div>
            <button className="icon" aria-label="Reset progress" title="Reset progress" onClick={() => setProgress({})}><RefreshCcw size={18} /></button>
          </div>
          <div className="meter"><span style={{ width: percent + '%' }} /></div>
          <div className="tabs">
            {course.lessons.map((item, index) => (
              <button className={'tab ' + (index === active ? 'active ' : '') + (progress[index]?.done ? 'done' : '')} key={item[0]} onClick={() => setActive(index)}>
                <span>{progress[index]?.done ? <Check size={18} /> : index + 1}</span>
                <strong>{item[0]}<small>{course.track} - {8 + index} min</small></strong>
              </button>
            ))}
          </div>
        </aside>

        <article className="stage">
          <header className="lesson-head">
            <div className="big">{active + 1}</div>
            <div><span className="eyebrow tiny">{course.track} mission</span><h2>{lesson[0]}</h2><p>{lesson[1]}</p></div>
            {progress[active]?.done && <span className="done"><BadgeCheck size={16} /> Complete</span>}
          </header>
          <div className="learn">
            <section className="panel"><h3><BookOpen size={18} /> Core idea</h3><p>{lesson[2]}</p></section>
            <section className="panel"><h3><Compass size={18} /> Playbook</h3><p><Sparkles size={16} /> Ask for assumptions, constraints, examples, and a reviewable final artifact.</p><p><Sparkles size={16} /> Separate exploration, drafting, critique, and final delivery.</p><p><Sparkles size={16} /> Verify facts, plan limits, sources, and high-stakes claims.</p></section>
          </div>
          <Challenge active={active} claim={claim} />
          <div className="nav">
            <button className="secondary" disabled={active === 0} onClick={() => setActive(active - 1)}><ChevronLeft size={18} /> Previous</button>
            <button className="primary" disabled={active === course.lessons.length - 1} onClick={() => setActive(active + 1)}>Next mission <ChevronRight size={18} /></button>
          </div>
        </article>
      </section>

      <section className="badges">
        <div><span className="eyebrow tiny">Badges</span><h2>Proof of practice</h2></div>
        <div className="badge-grid">
          {course.lessons.map((lessonItem, index) => (
            <div className={'badge ' + (progress[index]?.done ? 'earned' : '')} key={lessonItem[0]}>
              {progress[index]?.done ? <Trophy size={20} /> : <Lock size={20} />}
              <span>{lessonItem[0]}</span>
            </div>
          ))}
        </div>
      </section>

      {sourcesOpen && <Sources onClose={() => setSourcesOpen(false)} />}
    </main>
  )
}

function Challenge({ active, claim }) {
  const [choice, setChoice] = useState(null)
  const [sliders, setSliders] = useState([30, 25, 20])
  const [checks, setChecks] = useState([false, false, false, false])
  const sliderScore = sliders.reduce((a, b) => a + b, 0)
  const allChecks = useMemo(() => checks.every(Boolean), [checks])

  if (active % 3 === 0) {
    const correct = choice === 1
    return <section className="challenge"><span className="label">Checkpoint</span><h3>Which workflow is strongest?</h3><div className="options">
      {['Ask a vague one-line question.', 'Give context, goal, constraints, source priority, and output format.', 'Ask for the longest answer possible.'].map((item, index) => <button className={'option ' + (choice === index ? 'selected ' : '') + (choice !== null && index === 1 ? 'correct' : '')} onClick={() => setChoice(index)} key={item}><b>{String.fromCharCode(65 + index)}</b>{item}</button>)}
    </div>{choice !== null && <Feedback good={correct}>{correct ? 'Good. Strong AI work starts with context and a reviewable target.' : 'Try the option that makes the answer easier to inspect and reuse.'}</Feedback>}<Claim disabled={!correct} onClick={() => claim(120)} /></section>
  }

  if (active % 3 === 1) {
    return <section className="challenge"><span className="label">Control panel</span><h3>Tune the workflow until it is production ready.</h3><div className="sliders">{['Context quality', 'Verification', 'Output clarity'].map((name, index) => <label key={name}><span>{name}: {sliders[index]}</span><input type="range" min="0" max="40" value={sliders[index]} onChange={(event) => setSliders(sliders.map((value, i) => i === index ? Number(event.target.value) : value))} /></label>)}</div><Feedback good={sliderScore >= 90}>Readiness score: {sliderScore}. Aim for 90 or higher.</Feedback><Claim disabled={sliderScore < 90} onClick={() => claim(140)} /></section>
  }

  return <section className="challenge"><span className="label">Capstone tiles</span><h3>Complete the operating loop.</h3><div className="tiles">{['Prompt template', 'Source check', 'Plan fit check', 'Reusable output'].map((item, index) => <button className={'tile ' + (checks[index] ? 'checked' : '')} key={item} onClick={() => setChecks(checks.map((value, i) => i === index ? !value : value))}>{checks[index] ? <Check size={18} /> : <Gauge size={18} />}{item}</button>)}</div>{allChecks && <Feedback good>Your loop is ready to run for a week.</Feedback>}<Claim disabled={!allChecks} onClick={() => claim(160)} /></section>
}

function Stat({ label, value }) { return <div className="stat"><span>{label}</span><strong>{value}</strong></div> }
function Feedback({ good = false, children }) { return <div className={'feedback ' + (good ? 'good' : 'warn')}><p>{children}</p></div> }
function Claim({ disabled, onClick }) { return <button className="claim" disabled={disabled} onClick={onClick}>Claim XP <ArrowRight size={18} /></button> }

function Sources({ onClose }) {
  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Official sources"><div className="modal"><div className="modal-head"><h2>Official Sources</h2><button className="icon" aria-label="Close sources" onClick={onClose}><X size={20} /></button></div><p>Course facts are grounded in official provider pages checked on May 17, 2026.</p><div className="sources">{course.sources.map(([label, url, note]) => <a href={url} target="_blank" rel="noreferrer" key={url}><MonitorSmartphone size={18} /><span><strong>{label}</strong><small>{note}</small></span></a>)}</div></div></div>
}
