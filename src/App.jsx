import React, {useEffect, useRef, useState} from 'react'

const FEATURES = [
  {
    id:0,
    title:'TEXT HEADING DISPLAY',
    body:'• Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod.\n• Ut enim minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip.\n• Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.\n• Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.',
    bg:'linear-gradient(135deg,#ff6b6b,#ff9a9e,#ffd1dc)'
  },
  {
    id:1,
    title:'SIMPLE & FAST',
    body:'• Fast rendering and snappy animations.\n• Minimal bundle size and clean API.\n• Easy to extend and maintain.',
    bg:'linear-gradient(135deg,#6b8cff,#8fb1ff,#cfe0ff)'
  },
  {
    id:2,
    title:'SECURE',
    body:'• Secure defaults for data handling.\n• Best practices for authentication and authorization.',
    bg:'linear-gradient(135deg,#6ef3b7,#b7ffd6,#eafff0)'
  },
  {
    id:3,
    title:'CUSTOMIZABLE',
    body:'• Themes, layouts and plugins.\n• Configure behaviour with props and hooks.',
    bg:'linear-gradient(135deg,#d9b3ff,#f0d9ff,#fff5ff)'
  },
  {
    id:4,
    title:'RESPONSIVE',
    body:'• Mobile-first responsive design.\n• Works across devices and screen sizes.',
    bg:'linear-gradient(135deg,#ffb86b,#ffd9a8,#fff2df)'
  }
]

export default function App(){
  const [index,setIndex] = useState(0)
  const [sticky,setSticky] = useState(false)
  const sectionRef = useRef(null)
  const lockRef = useRef(false)

  const goTo = (i)=>{
    if(i<0) i=0
    if(i>FEATURES.length-1) i=FEATURES.length-1
    setIndex(i)
  }

  const prev = ()=> goTo(index-1)
  const next = ()=> goTo(index+1)

  useEffect(()=>{
    const el = sectionRef.current
    if(!el) return

    const obs = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting && e.intersectionRatio>0.12) setSticky(true)
      })
    },{threshold:[0.01,0.12,0.5]})

    obs.observe(el)
    return ()=>obs.disconnect()
  },[])

  useEffect(()=>{
    if(!sticky) return

    function onWheel(e){
      if(lockRef.current){
        e.preventDefault()
        return
      }
      const d = e.deltaY
      if(d>20){
        if(index<FEATURES.length-1){
          e.preventDefault()
          lockRef.current=true
          setIndex(i=>Math.min(i+1,FEATURES.length-1))
          setTimeout(()=>lockRef.current=false,420)
        }else setSticky(false)
      }else if(d<-20){
        if(index>0){
          e.preventDefault()
          lockRef.current=true
          setIndex(i=>Math.max(i-1,0))
          setTimeout(()=>lockRef.current=false,420)
        }else setSticky(false)
      }
    }

    window.addEventListener('wheel',onWheel,{passive:false})
    return ()=>window.removeEventListener('wheel',onWheel,{passive:false})
  },[sticky,index])

  useEffect(()=>{
    const onKey=(e)=>{
      if(!sticky) return
      if(e.key==='ArrowLeft'||e.key==='ArrowUp') prev()
      else if(e.key==='ArrowRight'||e.key==='ArrowDown') next()
    }
    window.addEventListener('keydown',onKey)
    return ()=>window.removeEventListener('keydown',onKey)
  },[sticky,index])

  return(
    <div>
      <header className="page-header">
        <h1>Internship Task By Ronak Bagri</h1>
        <h2>Check footer for details.</h2>
        <p>Scroll down to the Feature Showcase section. While it is in view it becomes sticky and the scroll will switch features (1 → 5). Click the right-side items or use the arrows below the text.</p>
      </header>

      <main>
        <section style={{height:'600px'}} className="spacer" aria-hidden="true" />

        <section
          className={`feature-section ${sticky?'fixed':''}`}
          ref={sectionRef}
          aria-label="Feature showcase section"
        >
          <div className="feature-inner">
            <div className="left">
              <div className="feature-label">Feature No. {index+1} -</div>
              <h2 className="feature-title">{FEATURES[index].title}</h2>

              <div className="feature-body" aria-live="polite">
                {FEATURES[index].body.split('\n').map((line,i)=>(
                  <p key={i} className="feature-p">{line}</p>
                ))}
              </div>

              <div className="arrows">
                <button onClick={prev} className="arrow" aria-label="previous">◀</button>
                <div className="arrow-sep" aria-hidden="true" />
                <button onClick={next} className="arrow" aria-label="next">▶</button>
              </div>
            </div>

            <div className="center" aria-hidden="true">
              <div className="phone-outer" role="img" aria-label={`Phone preview for feature ${index+1}`}>
                <div className="phone-screen" style={{background:FEATURES[index].bg}} />
                <div className="phone-notch"/>
              </div>
            </div>

            <aside className="right">
              <h3>Feature Showcase</h3>
              <ul className="feature-list">
                {FEATURES.map((f,i)=>(
                  <li key={f.id}
                      className={`feature-item ${i===index?'active':''}`}
                      onClick={()=>goTo(i)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e=>{
                        if(e.key==='Enter'||e.key===' ') goTo(i)
                      }}
                      aria-pressed={i===index}>
                    <div className="indicator"/>
                    <div className="feature-meta">
                      <div className="meta-title">Feature {i+1}</div>
                      <div className="meta-desc">{f.title.split('-').slice(-1)[0].trim()}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section style={{height:'1200px'}} className="spacer" aria-hidden="true"/>
      </main>

      <footer className="page-footer">
        <div className="footer-inner">
          <div className="footer-left">Made by <strong>Ronak Bagri</strong></div>
          <div className="footer-right">
            <a className="footer-link" href="https://www.linkedin.com/in/ronakbagri" target="_blank" rel="noopener noreferrer" title="Open LinkedIn profile (opens in new tab)">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4.98 3.5C4.98 4.6 4.15 5.5 3.04 5.5C1.93 5.5 1.1 4.6 1.1 3.5C1.1 2.4 1.93 1.5 3.04 1.5C4.15 1.5 4.98 2.4 4.98 3.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M1.5 8.99H4.6V21.5H1.5V8.99Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.5 8.99H11.48V10.31C11.96 9.46 13.13 8.2 15.36 8.2C19.12 8.2 19.5 10.84 19.5 14.14V21.5H16.43V14.98C16.43 13.2 16.41 10.95 14 10.95C11.57 10.95 11.13 12.84 11.13 14.85V21.5H8.5V8.99Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="footer-link-text">LinkedIn</span>
            </a>
            <a className="footer-link" href="mailto:ronakbagri9@gmail.com" title="Send an email">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M3 8.5L12 13.5L21 8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.4"/></svg>
              <span className="footer-link-text">ronakbagri9@gmail.com</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
