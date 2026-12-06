import { useRef, useState } from 'react'
import type { ReactNode } from 'react'

const routes = [['Home','/'], ['Features','/features'], ['Portfolio Examples','/examples'], ['About','/about'], ['Pricing','/pricing']] as const
const path = location.pathname.replace(/\/+$/, '') || '/'
const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8'
const card = 'rounded-2xl bg-white p-6 sm:p-8'
const inset = 'mt-6 rounded-xl bg-[#eff1fd] p-5 text-sm'
const primary = 'inline-flex min-h-11 items-center justify-center rounded-xl bg-[#45626d] px-6 text-sm text-white hover:bg-[#304b56]'
const secondary = 'inline-flex min-h-11 items-center justify-center rounded-xl bg-white px-6 text-sm hover:bg-[#e9edf4]'
const muted = 'text-[#444c51] leading-relaxed'
const h2 = 'text-[28px] leading-tight'
const start = '/pricing#early-access'

function Action({children, href = start}: {children: ReactNode; href?: string}) { return <a className={primary} href={href}>{children}</a> }
function Img({file, alt, className = ''}: {file:string; alt:string; className?:string}) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`${className} grid place-items-center bg-[#e9edf4] p-2 text-sm`}>{alt}</div> : <img src={`/assets/${file}`} alt={alt} className={className} onError={() => setFailed(true)}/>
}
function Intro({title, children}: {title:string; children:ReactNode}) {
  return <div className="mx-auto max-w-[740px] text-center"><h1 className="text-[34px] leading-[1.13] tracking-[-.035em] sm:text-[42px]">{title}</h1><div className={`mx-auto mt-4 max-w-[655px] ${muted}`}>{children}</div></div>
}
function Heading({title, children}: {title:string; children: ReactNode}) {
  return <div className="mx-auto max-w-2xl text-center"><h2 className={h2}>{title}</h2><p className={`mt-2 ${muted}`}>{children}</p></div>
}
function CTA({title, children, label, examples, className = ''}: {title:string; children:ReactNode; label:string; examples?:boolean; className?:string}) {
  return <section className={`rounded-2xl px-6 py-12 text-center ${className}`}><h2 className={`mx-auto max-w-xl ${h2}`}>{title}</h2><div className={`mx-auto mt-2 max-w-lg ${muted}`}>{children}</div><div className="mt-6 flex flex-wrap justify-center gap-4"><Action>{label}</Action>{examples && <a className={secondary} href="/examples">Browse examples</a>}</div></section>
}
function Home() {
 return <>
  <section className="overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#deefeb_0%,transparent_43%),radial-gradient(circle_at_87%_32%,#f8efdf_0%,transparent_15%)] px-5 pb-20 pt-12">
   <Intro title="A portfolio you'll actually love sharing.">OrbitTree turns your links, projects, and story into a calm, beautiful portfolio in minutes. No complex builders, no code, no stress.</Intro>
   <div className="mt-8 text-center"><Action>Start your orbit — it’s free</Action><p className="mt-2 text-sm">Takes about 3 minutes · Free forever for early creators · No credit card required</p></div>
   <div className="relative mx-auto mt-16 max-w-[672px] rounded-2xl bg-white p-5 shadow-[0_16px_24px_-14px_#202b4155] sm:p-8">
    <div className="flex items-center justify-between"><span aria-hidden="true" className="flex gap-2">{['#ff0000','#ffff00','#008000'].map(c=><span key={c} className="size-3 rounded-full" style={{background:c}}/>)}</span><span className="rounded-full bg-[#e9edf5] px-3 py-1 text-xs">orbittree.com/eger</span></div>
    <div className="mt-10 flex items-center gap-5"><Img file="eddf2.png" alt="Egertton Molade" className="size-16 shrink-0 rounded-full object-cover sm:size-20"/><div><h2 className={h2}>Egertton Molade <span className="text-lg text-[#456c60]">✔</span></h2><p className="text-sm">Product Designer and Full Stack Developer · Lagos</p><p className={`mt-1 max-w-sm text-sm ${muted}`}>Designing humane software, reading architecture theory, building small web experiments.</p></div></div>
    <div className="my-7 flex flex-wrap gap-2 text-xs"><span className="rounded bg-[#bfe8d8] px-2 py-1">◉ Open to select client work</span><span className="rounded bg-[#e9edf5] px-2 py-1">◎ remote friendly</span></div>
    {[['Case Study: Kora Mobile Banking','End-to-end design for 400k active users'],['Selected Essays & Notes','Thoughts on quiet software and user agency'],['Get in touch','hello@egertton.design']].map(([title,copy],i)=><a className="mb-2 flex items-center gap-4 rounded-xl bg-[#eff1fd] p-4 hover:bg-[#e4e9f6]" key={title} href={i===2?'mailto:hello@egertton.design':'/examples'}><span className="rounded-xl bg-white p-2 text-[#45626d]">{['◇','◫','@'][i]}</span><span className="flex-1 text-sm"><strong>{title}</strong><br/>{copy}</span><span>→</span></a>)}
    <div className="mt-5 flex justify-center gap-8 text-sm text-[#444c51]"><a href="https://eger.design">◎ eger.design</a><a href="https://github.com/egerdev">↗ @egerdev</a></div>
    <div className="absolute -right-[135px] top-[150px] hidden w-[200px] rounded-xl bg-white p-4 text-sm shadow-lg lg:block"><strong>⚡ Setup speed</strong><p className="mt-1">Generated page in 2m 14s using only LinkedIn import.</p></div>
    <div className="absolute -left-[136px] bottom-16 hidden w-[187px] rounded-xl bg-white p-4 text-sm shadow-lg lg:block"><strong>✎ Calm Palette</strong><p className="mt-1">Zero loud banners, zero popups. Just your craft.</p></div>
   </div>
  </section>
  <section className={`${wrap} py-12`}>
   <Heading title="Three quiet steps to your best digital home.">No drag-and-drop fatigue. No broken mobile viewports. We built OrbitTree so you can publish and get back to creating.</Heading>
   <div className="mt-12 grid items-start gap-8 md:grid-cols-3">
    {[
     ['Tell us who you are','Share your work, links, or goals in simple guided steps. Paste a link or import your profile to get a head start.',<><p className="rounded-md bg-white p-2">♧ github.com/username</p><p className="mt-2 rounded-md bg-white p-2">✎ What I love building...</p></>],
     ['OrbitTree drafts your page','Our thoughtful assistant structures your site cleanly with calm aesthetics, legible typography, and tasteful hierarchy.',<div aria-hidden="true" className="space-y-2 rounded-lg bg-white p-3"><div className="h-2 w-1/2 rounded bg-[#bfe8d8]"/><div className="h-2 rounded bg-[#e1e5ef]"/><div className="h-2 w-3/4 rounded bg-[#eff1fd]"/></div>],
     ['Publish to your own orbit','Claim your username.orbittree.com or plug in your custom domain. Share it with recruiters, friends, and clients with pride.',<div className="py-3 text-center">◎ Live in 1-Click <p className="mx-auto mt-2 w-fit rounded-full bg-white px-3 py-1">yourname.orbittree.com</p></div>],
    ].map(([title,copy,preview],i)=><article className={card} key={String(title)}><span className={`inline-grid size-12 place-items-center rounded-xl text-[27px] ${['bg-[#bfe8d8]','bg-[#c7e7f2]','bg-[#ffdda7]'][i]}`}>{i+1}</span><h3 className={`mt-6 ${h2}`}>{title}</h3><p className={`mt-2 ${muted}`}>{copy}</p><div className={inset}>{preview}</div></article>)}
   </div>
   <figure className="mx-auto my-24 flex max-w-[960px] flex-col items-start gap-7 rounded-2xl bg-[#eff1fd] p-7 sm:flex-row sm:items-center sm:p-12"><Img file="88b84.png" alt="Amara" className="size-24 rounded-full object-cover sm:size-32"/><div><div className="text-[#755014]" aria-label="5 stars">★★★★★</div><blockquote className={h2}>“I spent three weekends fighting with WordPress before OrbitTree gave me something I was proud to send to recruiters in 5 minutes.”</blockquote><figcaption className="mt-3 text-sm">— Amara, CS Student at University of Ibadan</figcaption></div></figure>
   <CTA title="Your work deserves a home that doesn't look like a template warehouse." label="Claim your OrbitTree handle" className="bg-white">Join thousands of designers, writers, students, and engineers presenting themselves calmly to the world.</CTA>
  </section>
 </>
}

const steps = [
 ['1. Add your story','Add your projects, social links, or services without worrying about layout. We handle the formatting.'],
 ['2. Assisted first draft','AI organizes your content into a balanced, professional structure. You remain in complete control.'],
 ['3. Calm visual presets','Switch between handcrafted styles—from warm and minimal to expressive—that look finished even with just one project.'],
 ['4. Your link, your space','Claim username.orbittree.com and see plain-language visits and clicks without overwhelming analytics.'],
]
function Features() {
 const [preset,setPreset] = useState('Warm Botanical')
 const [decision,setDecision] = useState('')
 return <>
  <section className="bg-[radial-gradient(ellipse_at_top_left,#deefeb,transparent_45%),radial-gradient(ellipse_at_bottom_right,#e4eff9,transparent_35%)] px-5 py-[65px] text-center"><Intro title="How OrbitTree works for you">A simple loop designed to get your best work out into the world without<br className="hidden sm:block"/> the friction.</Intro><p className="mt-5 text-sm text-[#45626d]">◷ Ready in 4 minutes　 ◎ Adaptive layout</p></section>
  <section className="mx-auto grid max-w-[1120px] items-start gap-8 px-5 py-9 md:grid-cols-2">
   {steps.map(([title,copy],i)=><article className={card} key={title}><span className={`rounded-full px-3 py-1 text-sm ${['bg-[#d7eee5]','bg-[#d9eef5]','bg-[#ffebcc]','bg-[#d7eee5]'][i]}`}>Step 0{i+1}</span><h2 className={`mt-6 ${h2}`}>{title}</h2><p className={`mt-2 ${muted}`}>{copy}</p><div className={inset}>
    {i===0 && <div className="grid gap-3"><label htmlFor="project-title">◆ Composer Canvas</label><input id="project-title" className="min-h-11 rounded-lg bg-white px-3" placeholder="Add project title…"/><textarea aria-label="Project description" className="min-h-11 rounded-lg bg-white p-3" placeholder="Add a few words about what you made…"/><p>Interactive preview · This draft is not saved</p></div>}
    {i===1 && <><div className="rounded-lg bg-white p-3"><p className="text-[#456c60]">Assistant suggestion</p><p>“Made your project summary punchier and clearer for incoming collaborators.”</p></div><div className="mt-3 flex flex-wrap justify-end gap-2"><button type="button" className={secondary} onClick={()=>setDecision('Original kept in this preview.')}>Keep original</button><button type="button" className={primary} onClick={()=>setDecision('Suggestion accepted in this preview.')}>✓ Accept</button></div><p aria-live="polite">{decision}</p></>}
    {i===2 && <><div className="grid grid-cols-3 gap-2">{['Minimal','Warm Botanical','Studio'].map((name,j)=><button key={name} aria-pressed={preset===name} onClick={()=>setPreset(name)} className={`rounded-lg bg-white p-2 ${preset===name?'ring-2 ring-[#45626d]':''}`}><span className={`mb-1 block h-12 rounded-sm ${['bg-[#e3e6ee]','bg-[#c4e8d9]','bg-[#d1dce5]'][j]}`}/>{name}</button>)}</div><p className="mt-3" aria-live="polite">{preset} · Responsive canvas</p></>}
    {i===3 && <><p className="rounded-md bg-white p-3">∞ clara.orbittree.com <span className="float-right rounded bg-[#d7eee5] px-2">Live</span></p><p className="mt-3 rounded-md bg-white p-3">◉ 14 people viewed your projects <br/> Calm metrics · this week</p></>}
   </div></article>)}
  </section>
  <section className="bg-[#eff1fd] px-5 py-12"><Heading title="Built different than site builders">We removed every source of website setup fatigue so you can simply publish and share.</Heading><div className="mx-auto mt-8 grid max-w-[960px] gap-7 md:grid-cols-3">{[
   ['No drag-and-drop headaches','Never waste an afternoon aligning 1px margins or wrestling with broken mobile breakpoints. Content flows into perfect rhythm by design.'],
   ['No empty page syndrome','Start from your resume, LinkedIn, or just 3 sentences. OrbitTree drafts your structure so you’re editing, never starting from blank void.'],
   ['No hidden fees','Custom domains, fast hosting, and responsive design are included without surprise upsells or paywalled core essentials.'],
  ].map(([t,c],i)=><article key={t} className={card}><span className="rounded-lg bg-[#e7edf4] p-2">{['⌘','≋','▤'][i]}</span><h3 className={`mt-5 ${h2}`}>{t}</h3><p className={muted}>{c}</p></article>)}</div></section>
  <div className="mx-auto max-w-[1000px] px-5 py-18"><section className={`${card} grid items-center gap-8 md:grid-cols-2`}><Img file="e0910.png" alt="Illustrated workspace with a laptop and sketches" className="w-full rounded-xl object-cover"/><div><p className="text-sm text-[#456c60]">The Creator’s Pace</p><h2 className={`mt-2 ${h2}`}>Designed for deliberate, calm digital presence</h2><p className={`mt-2 ${muted}`}>Your online presence shouldn’t feel like a maintenance chore. OrbitTree sits quietly in the background, updating as you grow and keeping your best foot forward.</p><p className="mt-5 text-sm">◉ Used by 2,400+ independent creators</p></div></section><CTA title="Ready to see your draft?" label="Start your orbit →" examples className="mx-auto mt-18 max-w-[835px] bg-[#e9edf5]">Take four minutes to set up your story. No credit card required.</CTA></div>
 </>
}

const categories = ['All','Tech & Design','Content Creators','Coaches','Musicians','Students']
const profiles = [
 ['Egertton Molade','Product Designer/Full-stack developer','Focused on enterprise simplicity, accessible design tokens, and frictionless experiences.','eger','Tech & Design','Tech & Design','Lagos, NG'],
 ['Chizara Nwanya','Chef & Recipe Creator','Sharing slow recipes, mindful mornings, and kitchen essentials from my London flat.','zara','Content Creators','Food Creators','Oyo, NG'],
 ['Elamosi Charles','UGC Creator & Strategist','Translating digital products into authentic, organic creator content that converts','elamosicreates','Content Creators','UGC Strategist','Lagos, NG'],
 ['Damien Uzama','Career & Leadership Coach','Guiding senior technical founders and design leads through career transitions.','damiencoach','Coaches','Coaches','Benin, NG'],
 ['Praise C. Okechukwu','Afrobeats Artist & Producer','Blending Naija rhythms with UK garage and grime influences.','wavestar','Musicians','Musicians','Lon, UK'],
 ['Damilola Aderigbe','Computer Science Student','Undergraduate researcher focusing on distributed consensus algorithms.','dami','Students','Students','Ibadan, NG'],
]
function Examples() {
 const [filter, setFilter] = useState('All')
 const [selected,setSelected] = useState<string[] | null>(null)
 const detail = useRef<HTMLDialogElement>(null)
 return <>
  <section className="bg-[#f5f3ef] py-20 sm:py-[110px]"><Intro title="See what people make with OrbitTree">Every orbit is unique, calm, and finished—whether you have ten years of work or your very first project.</Intro>
  <div className="mt-10 flex flex-wrap justify-center gap-3 px-5" role="group" aria-label="Filter portfolios">{categories.map(c=><button key={c} aria-pressed={c===filter} onClick={()=>setFilter(c)} className={c===filter?primary:secondary}>{c}</button>)}</div>
  <div className={`${wrap} mt-14 grid items-start gap-7 sm:grid-cols-2 lg:grid-cols-3`}>
   {profiles.map((p,i)=>{const [name,role,copy,domain,category,badge,city]=p; if(filter!=='All'&&filter!==category)return null
    return <article key={name} className="rounded-2xl bg-white p-6 shadow-[0_8px_22px_#10182808]">
     <div className="overflow-hidden rounded-xl bg-[#eff1fd] text-sm">
      {(i===1||i===4) && <Img file={i===1?'225d3.png':'7bb90.png'} alt={i===1?'Fresh bread on a kitchen table':'Illustrated portrait for MCBH'} className="h-32 w-full object-cover"/>}
      <div className="space-y-2 p-4"><div className="flex justify-between gap-2"><span>{['🔴 🟡 🟢','Recipes & notes','● Open for Q3 Collabs','Executive Mentorship','Music & shows','◇ University of Ibadan ’25'][i]}</span><span>{city}</span></div>
      <p className="rounded-md bg-white p-3">{['Design Systems Core · Fintech Mobile App UI Kit','The Sunday Loaf (Newsletter) · 12k reads','Zaron · Tara · Flutterwave','“Damien gave me the quiet confidence to transition into a VP of Engineering role.”','EP: MCBH · Out Now','neuro-mesh-rs · 340 ★'][i]}</p>
      <p className="rounded-md bg-[#e0e5ee] p-2">{['14 Micro-flows · PayRoll v5.2','Favorite Kitchen Staples (2024)','Book Brand Consult · 30 min','Book an Intro Session','London Tour — Barbican · Nov 18','Seeking Spring 2025 Internship'][i]}</p></div>
     </div>
     <h2 className={`mt-5 ${h2}`}><button className="flex min-h-11 w-full items-center justify-between gap-2 text-left hover:text-[#45626d]" onClick={()=>{setSelected(p);detail.current?.showModal()}}>{name}<span aria-hidden="true" className="text-lg">↗</span></button></h2><p className="text-sm text-[#45626d]">{role}</p><p className={`mt-3 ${muted}`}>{copy}</p><div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs"><span>∞ {domain}.orbittree.com</span><span className="rounded-full bg-[#e9edf5] px-3 py-1">{badge}</span></div>
    </article>
   })}
  </div></section>
  <dialog ref={detail} aria-labelledby="portfolio-title" className="m-auto w-[min(90vw,520px)] rounded-2xl bg-white p-8 backdrop:bg-[#121e2a88]"><h2 id="portfolio-title" className={h2}>{selected?.[0]}</h2><p className="mt-2 text-[#45626d]">{selected?.[1]}</p><p className={`mt-4 ${muted}`}>{selected?.[2]}</p><p className="mt-4 text-sm">Portfolio example · {selected?.[3]}.orbittree.com</p><form method="dialog" className="mt-6"><button className={primary}>Close preview</button></form></dialog>
  <section className="bg-white px-5 py-20 text-center"><span className="inline-grid size-14 place-items-center rounded-2xl bg-[#bfe8d8] text-2xl">⏱</span><h2 className={`mt-6 ${h2}`}>Every example above took under 10 minutes to create from scratch.</h2><p className={`mx-auto mt-3 max-w-xl ${muted}`}>No design software required. No hosting stress. Pick your primary links, add a touch of personality, and publish to your custom sub-orbit instantly.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><Action>Build your own portfolio — Free</Action><a className={secondary} href="/features">Explore all features</a></div></section>
 </>
}

function About(){
 return <div className="mx-auto max-w-[1120px] px-5 pb-12 pt-12">
  <section className="mx-auto max-w-[960px]"><div className="flex flex-wrap items-end justify-between gap-6"><h1 className="max-w-[630px] text-[38px] leading-none tracking-[-.04em] sm:text-[48px]">The internet shouldn’t feel like a chore to exist on.</h1><div className="w-64 text-xs tracking-wider">READING TIME: 3 MINS<div className="mt-2 h-1 bg-[#e1e5ed]"><div className="h-full w-1/3 bg-[#45626d]"/></div></div></div><p className={`mt-7 max-w-3xl ${muted}`}>We built OrbitTree because traditional website builders were made for designers and developers, while link-in-bio tools felt cramped and disposable.</p></section>
  <section className="mt-16 grid gap-7 md:grid-cols-[3fr_2fr]"><figure className="relative min-h-72 overflow-hidden rounded-2xl"><Img file="9fb8c.png" alt="Quiet studio with an open sketchbook on a sunlit desk" className="absolute inset-0 size-full object-cover"/><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-12 text-white"><span className="text-xs tracking-wider">OUR STUDIO CANVAS</span><p>Creating calm digital sanctuaries, one page at a time.</p></figcaption></figure><article className={card}><span className="inline-grid size-10 place-items-center rounded-xl bg-[#bfe8d8]">⌂</span><h2 className={`mt-6 ${h2}`}>A humane pace for modern craft</h2><p className={`mt-3 ${muted}`}>Every feature in OrbitTree is weighed by its cognitive tax. If an element creates urgency, synthetic noise, or visual friction, it doesn’t make the cut.</p><p className="mt-8 text-sm">◉ Designed without haste<br/>Independent since day one</p></article></section>
  <section className="mx-auto mt-24 max-w-[960px]"><h2 className={h2}>Guiding architecture for human presence</h2><div className="mt-12 space-y-12">{[
   ['Simplicity is respect','You shouldn’t have to spend a weekend learning grid systems or CSS just to share what you do. We take care of the layout so you can focus on your work.','Layout Automation','Zero Layout Fatigue','Adaptive rhythm and organic baseline grids'],
   ['AI that assists, never replaces','We don’t believe in magic that generates generic fluff. OrbitTree’s AI helps overcome the dread of an empty page, drafts your thoughts, and leaves you in total control.','Gentle Spark Prompt','“Help me phrase my architectural thesis into three distinct statements about daylight.”','Author agency preserved · 100% editable'],
   ['Calm by design','No popups, no dark patterns, no flashing notification counters. Just a peaceful space on the web that feels like a quiet gallery for your work.','Noise vs Tranquility Index','98% Quiet','Zero pop-up overlays · Zero intrusive analytics'],
  ].map(([t,c,a,b,d],i)=><article key={t} className="grid gap-4 md:grid-cols-[64px_1.25fr_1fr] md:gap-6"><span className="text-4xl text-[#68747b]">0{i+1}</span><div><h3 className={h2}>{t}</h3><p className={`mt-3 ${muted}`}>{c}</p></div><div className={`rounded-xl p-6 text-sm ${i===1?'bg-white':'bg-[#e9edf5]'}`}><strong>{a}</strong><p className="mt-2 text-[#345d50]">{b}</p>{i===2?<svg viewBox="0 0 280 38" className="mt-3 w-full" aria-hidden="true"><path d="M0 20 C42 20 80 2 112 11 S160 40 202 29 S260 19 280 18" fill="none" stroke="#456c60" strokeWidth="2"/></svg>:i===0?<div className="mt-3 h-3 rounded-full bg-[#d9dfea]"/>:null}<p className="mt-4">{d}</p></div></article>)}</div>
   <div className="mt-20 grid gap-5 sm:grid-cols-2"><Img file="43135.png" alt="Illustration of a creator working at a computer" className="aspect-[1.83] w-full rounded-xl object-cover"/><Img file="dd77d.png" alt="Illustration of a creator recording at her desk" className="aspect-[1.83] w-full rounded-xl object-cover"/></div>
   <blockquote className="mx-auto mt-20 max-w-[830px] rounded-2xl bg-gradient-to-br from-white via-white to-[#e5f4ee] p-8 shadow-sm sm:p-12"><p className="text-xs tracking-wider text-[#345d50]">A LETTER FROM THE TEAM</p><p className="mt-2 text-2xl">“Built with care for students, freelancers, artists, and independent thinkers everywhere.”</p><p className="mt-4 text-sm">The OrbitTree Team　·　NG</p></blockquote>
   <CTA title="Ready for a more deliberate presence?" label="Join our early creator cohort" className="mx-auto mt-16 max-w-[830px] bg-[#e9edf5]">We onboard 50 new creators every month to preserve individual support and thoughtful pacing.</CTA>
  </section>
 </div>
}

const faqs = [
 ['Will it stay free for me?','Yes! Anyone who signs up during our early launch period keeps their core portfolio free forever. Your account will never be forcibly downgraded or billed for core portfolio capabilities.'],
 ['Will there be paid features later?','We will eventually introduce optional advanced tools—such as connecting custom apex domains (.com, .studio) and expanded video media hosting—for members who request enterprise capacity. Your fundamental core portfolio remains completely free.'],
 ['Can I take my content with me?','Always. Your data and projects belong to you. OrbitTree offers one-click full archive exports in universal JSON and formatted Markdown, ensuring you are never held captive.'],
]
function Pricing({open}: {open:()=>void}){
 return <div className="bg-[radial-gradient(ellipse_at_50%_0%,#eaf2f9,transparent_45%)] px-5 pb-14 pt-24">
  <div className="mx-auto max-w-[520px]"><Intro title="OrbitTree is completely free right now.">No hidden charges, no trial countdowns, no credit card required. We are focused entirely on helping creators build peaceful, deliberate digital homes.</Intro></div>
  <section id="early-access" className="mx-auto mt-8 max-w-[576px] scroll-mt-8 overflow-hidden rounded-xl bg-white shadow-[0_12px_24px_#2337470d]"><div className="h-1.5 bg-gradient-to-r from-[#a5d7c2] to-[#456c60]"/><div className="p-6 text-center sm:p-10"><h2 className="tracking-[.12em] text-[#345d50]">EARLY CREATOR ACCESS</h2><p className="mt-2"><strong className="text-[64px] leading-none">$0</strong> <span className="text-sm">USD</span></p><p className="mt-2 text-[#345d50]">forever for your early orbit</p><p className="mt-1 text-sm">Guaranteed grandfathered terms for early platform adopters</p>
  <ul className="my-8 space-y-3 rounded-xl bg-[#f5f6fc] p-5 text-left">{['Your personalized username.orbittree.com address','Unlimited projects, custom links, and rich narrative sections','Thoughtful, unobtrusive AI drafting assistant','All calm design presets, tactile palettes, and serif pairings','Privacy-first visitor impressions (no hyperactive tracking)','Unconditional right to export or delete your content anytime'].map(x=><li key={x} className="flex gap-3"><span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full bg-[#bfe8d8] text-sm text-[#345d50]">✓</span><span>{x}</span></li>)}</ul><button className={`${primary} w-full`} onClick={open}>Claim your free orbit →</button><p className="mt-3 text-sm">◷ Takes 2 minutes · No payment details needed</p></div></section>
  <section className="mx-auto mt-12 grid max-w-[770px] items-center gap-6 rounded-2xl bg-[#f1f2fa] p-7 sm:grid-cols-[1fr_2.5fr] sm:p-9"><Img file="9f4f4.png" alt="Laptop and a cup on a sunlit desk" className="w-full rounded-lg object-cover"/><div><p className="text-xs tracking-wide text-[#345d50]">OUR PLEDGE TO CREATORS</p><h2 className={`mt-2 ${h2}`}>No dark<br/> patterns. Ever.</h2><p className={`mt-2 ${muted}`}>We believe the modern web deserves calmer corners. We do not sell user behavioral data, inject third-party ads onto your custom portfolio, or lock your creations behind artificial expiration clocks.</p></div></section>
  <section className="mx-auto mt-12 max-w-[672px]"><Heading title="Frequently Asked Questions">Plain answers to common questions about our launch.</Heading><div className="mt-6 space-y-3">{faqs.map(([q,a])=><details key={q} open className="group rounded-xl bg-white px-6 shadow-sm"><summary className="flex min-h-[68px] cursor-pointer list-none items-center justify-between gap-4 py-3 font-medium">{q}<span aria-hidden="true" className="group-open:rotate-180">⌄</span></summary><p className={`pb-6 ${muted}`}>{a}</p></details>)}</div></section>
  <div className={`mx-auto mt-20 max-w-lg text-center ${muted}`}>Crafted with care to help your work speak for itself in a quiet, undisturbed sanctuary.<br/><a href="/examples" className="inline-flex min-h-11 items-center text-sm hover:underline">Explore live portfolios ↗</a></div>
 </div>
}

export default function App() {
 const [menu,setMenu] = useState(false)
 const [notice,setNotice] = useState('Sign In')
 const dialog = useRef<HTMLDialogElement>(null)
 const current = routes.find(([,url])=>url===path)
 document.title = !current ? 'Page not found | OrbitTree' : path==='/' ? 'OrbitTree — Your work, your identity, your orbit' : `${current[0]} | OrbitTree`
 const show = (title:string)=>{setNotice(title);dialog.current?.showModal()}
 return <div className="min-h-dvh bg-[#f5f6fc] text-[#161d26]">
  <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">Skip to content</a>
  <header className="border-b border-[#edf0f6]"><div className={`${wrap} flex min-h-20 flex-wrap items-center gap-5`}><a href="/" className="inline-flex min-h-11 items-center text-[28px] tracking-[-.04em]">OrbitTree</a>
   <nav id="navigation" aria-label="Main navigation" className={`${menu?'flex':'hidden'} order-last w-full flex-col pb-3 lg:order-none lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-5 lg:pb-0`}>{routes.map(([label,url])=><a key={url} href={url} aria-current={url===path?'page':undefined} className="inline-flex min-h-11 items-center text-sm text-[#444c51] hover:text-[#161d26] hover:underline aria-[current=page]:font-medium aria-[current=page]:text-[#161d26]">{label}</a>)}</nav>
   <div className="ml-auto flex items-center gap-3"><button className="hidden min-h-11 px-3 text-sm hover:underline sm:block" onClick={()=>show('Sign In')}>Sign In</button><a href={start} className={`${primary} hidden sm:inline-flex`}>Start Your Orbit</a><button className="grid size-11 place-items-center rounded-full bg-[#304b56] text-white hover:bg-[#45626d]" aria-label="Account information" onClick={()=>show('Your OrbitTree account')}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2Z"/></svg></button><button className="min-h-11 px-2 text-sm lg:hidden" aria-expanded={menu} aria-controls="navigation" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'}</button></div>
  </div></header>
  <main id="content">{path==='/'?<Home/>:path==='/features'?<Features/>:path==='/examples'?<Examples/>:path==='/about'?<About/>:path==='/pricing'?<Pricing open={()=>show('Claim your free orbit')}/>:<div className="p-20 text-center"><h1 className={h2}>Page not found</h1><a className="mt-4 inline-block underline" href="/">Return home</a></div>}</main>
  <footer className="mt-16 border-t border-[#edf0f6]"><div className={`${wrap} py-10`}><div className="flex flex-wrap justify-between gap-5"><div><a href="/" className="inline-flex min-h-11 items-center text-[28px] tracking-[-.04em]">OrbitTree</a><p className={muted}>Your work, your identity, your orbit.</p></div><nav className="flex flex-wrap gap-x-6 text-sm" aria-label="Footer navigation">{[routes[1],['Examples','/examples'],routes[4],routes[3]].map(([label,url])=><a key={url} className="inline-flex min-h-11 items-center hover:underline" href={url}>{label}</a>)}</nav></div><div className="mt-8 flex flex-wrap items-center justify-between gap-x-5 text-sm text-[#444c51]"><p>© {new Date().getFullYear()} OrbitTree. Designed for deliberate, calm digital presence.</p><div className="flex gap-5">{['Privacy','Terms'].map(t=><button className="min-h-11 hover:underline" key={t} onClick={()=>show(t)}>{t}</button>)}</div></div></div></footer>
  <dialog ref={dialog} aria-labelledby="notice-title" className="m-auto w-[min(90vw,480px)] rounded-2xl bg-white p-8 backdrop:bg-[#121e2a88]"><h2 id="notice-title" className={h2}>{notice}</h2><p className={`mt-4 ${muted}`}>{notice==='Privacy'?'This marketing site does not submit or store the information you enter in interactive previews.':notice==='Terms'?'This site showcases OrbitTree. Account registration and portfolio publishing are not available through this site.':'Account sign-in and registration aren’t available on this marketing site. You can still browse examples and try the interactive feature previews.'}</p><form method="dialog" className="mt-6 flex flex-wrap gap-3"><button className={primary}>Close</button>{!['Privacy','Terms'].includes(notice)&&<a className={secondary} href="/examples">Browse examples</a>}</form></dialog>
 </div>
}
