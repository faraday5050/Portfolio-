
import React, {useState} from 'react'
import {motion, AnimatePresence} from 'framer-motion'
import projects from './data/projects'

function Header({onToggleDark, dark}) {
  return (
    <header className="max-w-5xl mx-auto py-8 px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-indigo-600 flex items-center justify-center text-xl font-bold text-white">Y</div>
        <div>
          <h1 className="text-2xl font-extrabold text-white">Yahaya Eneojo Michael</h1>
          <p className="text-sm text-slate-200">Data Analyst</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <a className="text-sm px-3 py-2 bg-cyan-500 text-slate-900 rounded-lg font-semibold" href="#contact">Contact</a>
        <button aria-label="Toggle theme" onClick={onToggleDark} className="px-3 py-2 rounded-lg border border-white/10 text-white">
          {dark ? 'Light' : 'Dark'}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-8">
      <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="bg-white/5 rounded-2xl p-8">
        <h2 className="text-xl font-bold text-white">As a Data Analyst, I specialize in uncovering patterns, optimizing reporting processes, and supporting strategic decisions with actionable data insights.</h2>
        <p className="mt-3 text-slate-200">I work with spreadsheets, analytical models, and dashboarding tools to deliver clarity, improve decision-making, and enhance operational performance.</p>
        <div className="mt-6 flex gap-3">
          <a href="#projects" className="px-4 py-2 bg-cyan-500 text-slate-900 rounded-md font-semibold">View Projects</a>
          <a href="https://www.linkedin.com/in/eneojo-yahaya-b7b395243?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md text-white">LinkedIn</a>
        </div>
      </motion.div>
    </section>
  )
}

function Skills() {
  const tech = ['Excel (Pivot, Power Query)','SQL (Postgres, MySQL)','Power BI (DAX, Reports)','Python (pandas)']
  const soft = ['Communication','Collaboration','Teamwork','Attention to detail','Problem-solving','Critical thinking']
  return (
    <section className="max-w-5xl mx-auto px-6 py-6 grid md:grid-cols-2 gap-6">
      <motion.div initial={{opacity:0, x:-10}} whileInView={{opacity:1, x:0}} className="bg-white/5 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-white">Core Technical Skills</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tech.map(s=> <li key={s} className="bg-white/6 px-3 py-1 rounded-md text-sm">{s}</li>)}
        </ul>
      </motion.div>
      <motion.div initial={{opacity:0, x:10}} whileInView={{opacity:1, x:0}} className="bg-white/5 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-white">Soft Skills</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {soft.map(s=> <li key={s} className="bg-white/6 px-3 py-1 rounded-md text-sm">{s}</li>)}
        </ul>
      </motion.div>
    </section>
  )
}

function ProjectCard({proj, onOpen}) {
  return (
    <motion.article whileHover={{scale:1.02}} className="bg-white/4 p-4 rounded-xl">
      <h4 className="font-semibold text-white">{proj.title}</h4>
      <p className="text-sm text-slate-200 mt-2">{proj.summary}</p>
      <div className="mt-3 flex gap-2">
        <button onClick={()=>onOpen(proj)} className="px-3 py-1 bg-cyan-500 text-slate-900 rounded-md text-sm">Open</button>
        <a href={proj.code || '#'} className="px-3 py-1 border rounded-md text-sm">Code</a>
      </div>
    </motion.article>
  )
}

function Projects() {
  const [open, setOpen] = useState(null)
  return (
    <section className="max-w-5xl mx-auto px-6 py-6">
      <h3 className="text-xl font-bold text-white">Selected Projects</h3>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        {projects.map(p=> <ProjectCard key={p.id} proj={p} onOpen={setOpen} />)}
      </div>

      <AnimatePresence>
      {open && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/60 flex items-center justify-center p-6">
          <motion.div initial={{y:30}} animate={{y:0}} exit={{y:30}} className="bg-white/5 rounded-xl max-w-2xl w-full p-6">
            <h4 className="text-lg font-bold text-white">{open.title}</h4>
            <p className="mt-3 text-slate-200">{open.details}</p>
            <div className="mt-4 flex gap-3">
              <a className="px-4 py-2 bg-cyan-500 text-slate-900 rounded-md" href={open.view||'#'}>View</a>
              <button onClick={()=>setOpen(null)} className="px-4 py-2 border rounded-md text-white">Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-6">
      <div className="bg-white/5 p-6 rounded-xl">
        <h3 className="text-lg font-bold text-white">Contact</h3>
        <p className="mt-2 text-slate-200">I don't have a resume yet. To reach me directly, use LinkedIn or email.</p>
        <div className="mt-4 flex gap-3">
          <a href="mailto:yahaya@example.com" className="px-4 py-2 bg-cyan-500 text-slate-900 rounded-md">Email</a>
          <a href="https://www.linkedin.com/in/eneojo-yahaya-b7b395243?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noreferrer" className="px-4 py-2 border rounded-md text-white">LinkedIn</a>
          <a href="/resume.pdf" download className="px-4 py-2 border rounded-md text-white">Download Resume</a>
        </div>
      </div>
    </section>
  )
}

export default function App(){
  const [dark, setDark] = useState(true)
  React.useEffect(()=> {
    document.documentElement.classList.toggle('dark', dark)
  },[dark])
  return (
    <div className="min-h-screen text-white">
      <Header onToggleDark={()=>setDark(d=>!d)} dark={dark} />
      <Hero />
      <Skills />
      <Projects />
      <Contact />
      <footer className="max-w-5xl mx-auto px-6 py-6 text-sm text-slate-300">© {new Date().getFullYear()} Yahaya Eneojo Michael — Data Analyst</footer>
    </div>
  )
}
