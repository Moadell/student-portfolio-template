import portfolio from './data/portfolio.json'

// Files in public/ are served relative to Vite's configured base path.
function assetUrl(path) {
  if (!path) return ''
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

function SocialLinks({ links = [] }) {
  const visible = links.filter((link) => link.label && link.url)
  if (!visible.length) return null
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Social links">
      {visible.map((link) => (
        <li key={link.label}>
          <a className="underline decoration-accent-light underline-offset-4 hover:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-4" href={assetUrl(link.url)}>{link.label}</a>
        </li>
      ))}
    </ul>
  )
}

function SectionHeading({ children }) {
  return <h2 className="mb-8 text-sm font-bold tracking-[0.18em] uppercase md:mb-0"><span className="border-b-3 border-accent pb-2">{children}</span></h2>
}

function ResumeSection({ id, title, entries = [] }) {
  const visible = entries.filter((entry) => entry.title || entry.organization || entry.description)
  if (!visible.length) return null
  return (
    <section id={id} className="scroll-mt-6 border-b border-soft py-16 last:border-0">
      <div className="mx-auto grid max-w-5xl gap-5 px-6 md:grid-cols-[200px_1fr] md:gap-12">
        <SectionHeading>{title}</SectionHeading>
        <div className="space-y-10">
          {visible.map((entry, index) => (
            <article key={`${entry.title}-${index}`}>
              {entry.organization && <h3 className="text-2xl font-bold text-ink">{entry.organization}</h3>}
              {(entry.title || entry.period) && <p className="mt-2 font-display text-muted italic">{[entry.title, entry.period].filter(Boolean).join(' · ')}</p>}
              {entry.description && <p className="mt-4 leading-7 text-muted">{entry.description}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="overflow-hidden bg-paper shadow-sm">
      {project.image && <img className="aspect-[16/10] w-full object-cover" src={assetUrl(project.image)} alt={project.imageAlt || `Preview of ${project.title}`} loading="lazy" />}
      <div className="p-6">
        <h3 className="text-xl font-bold text-ink">{project.title}</h3>
        {project.description && <p className="mt-3 leading-7 text-muted">{project.description}</p>}
        {project.tech?.filter(Boolean).length > 0 && <p className="mt-4 text-sm font-bold text-muted">{project.tech.filter(Boolean).join(' · ')}</p>}
        {(project.demo || project.code) && <div className="mt-5 flex flex-wrap gap-5 text-sm font-bold text-accent">
          {project.demo && <a className="underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4" href={assetUrl(project.demo)}>View demo<span className="sr-only"> of {project.title}</span></a>}
          {project.code && <a className="underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4" href={assetUrl(project.code)}>View code<span className="sr-only"> for {project.title}</span></a>}
        </div>}
      </div>
    </article>
  )
}

export default function App() {
  const { profile, projects = [], skills = [], work = [], education = [], social = [] } = portfolio
  const hasAbout = Boolean(profile.bio || profile.address || profile.phone || profile.email || profile.cv || profile.photo)
  const visibleProjects = projects.filter((project) => project.title)
  const visibleSkills = skills.filter(Boolean)
  const hasWork = work.some((entry) => entry.title || entry.organization || entry.description)
  const hasEducation = education.some((entry) => entry.title || entry.organization || entry.description)
  const hasContact = Boolean(profile.email || social.some((link) => link.label && link.url))
  const navigation = [
    ['Home', 'home', true], ['About', 'about', hasAbout], ['Projects', 'projects', visibleProjects.length],
    ['Skills', 'skills', visibleSkills.length], ['Work', 'work', hasWork], ['Education', 'education', hasEducation],
    ['Contact', 'contact', hasContact],
  ].filter((item) => item[2])

  return (
    <div className="font-sans text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-paper focus:p-4 focus:text-ink">Skip to content</a>
      <header id="home" className="bg-darker text-paper">
        <nav aria-label="Main navigation" className="mx-auto max-w-5xl px-6 py-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs font-bold tracking-[0.14em] uppercase">
            {navigation.map(([label, id]) => <li key={id}><a className="hover:text-accent-light focus-visible:outline-2 focus-visible:outline-offset-4" href={`#${id}`}>{label}</a></li>)}
          </ul>
        </nav>
        <div className="mx-auto flex min-h-[430px] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center">
          <p className="mb-4 text-sm font-bold tracking-[0.2em] text-accent-light uppercase">{profile.role}</p>
          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
          {profile.tagline && <p className="mt-7 max-w-2xl font-display text-lg leading-8 text-light-text sm:text-xl">{profile.tagline}</p>}
          {hasAbout && <a href="#about" className="mt-10 rounded-full border border-light-text px-5 py-2 text-sm font-bold hover:bg-paper hover:text-darker focus-visible:outline-2 focus-visible:outline-offset-4">More about me <span aria-hidden="true">↓</span></a>}
        </div>
      </header>

      <main id="main">
        {hasAbout && <section id="about" className="scroll-mt-6 bg-dark py-20 text-light-text">
          <div className={`mx-auto grid max-w-5xl gap-8 px-6 md:gap-12 ${profile.photo ? 'md:grid-cols-[160px_1fr]' : ''}`}>
            {profile.photo && <img src={assetUrl(profile.photo)} alt={profile.photoAlt || `Portrait of ${profile.name}`} className="h-32 w-32 rounded-full object-cover" />}
            <div>
              <h2 className="text-2xl font-bold text-paper">About me</h2>
              {profile.bio && <p className="mt-5 max-w-3xl leading-8">{profile.bio}</p>}
              <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                {(profile.address || profile.phone || profile.email) && <div><h3 className="mb-3 text-lg font-bold text-paper">Contact details</h3><address className="space-y-1 not-italic">{profile.address && <p>{profile.address}</p>}{profile.phone && <p>{profile.phone}</p>}{profile.email && <p><a className="underline underline-offset-4 hover:text-accent-light" href={`mailto:${profile.email}`}>{profile.email}</a></p>}</address></div>}
                {profile.cv && <a href={assetUrl(profile.cv)} className="rounded bg-paper px-5 py-3 text-sm font-bold text-dark hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-4">View résumé</a>}
              </div>
            </div>
          </div>
        </section>}

        {visibleProjects.length > 0 && <section id="projects" className="scroll-mt-6 bg-soft py-20"><div className="mx-auto max-w-5xl px-6"><h2 className="mb-10 text-center text-sm font-bold tracking-[0.18em] text-muted uppercase">A few of my projects</h2><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{visibleProjects.map((project, index) => <ProjectCard key={`${project.title}-${index}`} project={project} />)}</div></div></section>}

        {visibleSkills.length > 0 && <section id="skills" className="scroll-mt-6 border-b border-soft bg-paper py-16"><div className="mx-auto grid max-w-5xl gap-5 px-6 md:grid-cols-[200px_1fr] md:gap-12"><SectionHeading>Skills</SectionHeading><ul className="flex flex-wrap gap-3">{visibleSkills.map((skill) => <li key={skill} className="bg-soft px-4 py-2 text-sm font-bold">{skill}</li>)}</ul></div></section>}
        <ResumeSection id="work" title="Work" entries={work} />
        <ResumeSection id="education" title="Education" entries={education} />

        {hasContact && <section id="contact" className="scroll-mt-6 bg-dark py-20 text-light-text"><div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-[200px_1fr] md:gap-12"><h2 className="text-sm font-bold tracking-[0.18em] text-paper uppercase">Get in touch</h2><div>{profile.contactMessage && <p className="font-display text-xl leading-8">{profile.contactMessage}</p>}{profile.email && <p className="mt-5"><a className="font-bold text-accent-light underline underline-offset-4 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a></p>}<div className="mt-7"><SocialLinks links={social} /></div></div></div></section>}
      </main>
      <footer className="bg-darker px-6 py-10 text-center text-sm text-light-text"><p>© {new Date().getFullYear()} {profile.name}. Design inspired by <a className="underline underline-offset-4 hover:text-accent-light" href="https://www.styleshout.com/">Styleshout</a>.</p><a className="mt-4 inline-block underline underline-offset-4 hover:text-accent-light" href="#home">Back to top ↑</a></footer>
    </div>
  )
}