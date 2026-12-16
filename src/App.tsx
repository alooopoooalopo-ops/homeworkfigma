import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const title = 'تسجيل فرصة عمل ومؤهلات للعمل في شركة'
const pages = [
  ['home', 'الرئيسية'], ['jobs', 'فرص العمل'], ['qualifications', 'المؤهلات'], ['apply', 'التقديم'], ['contact', 'تواصل معنا'],
] as const
type Page = typeof pages[number][0] | 'login' | 'signup'
const jobs = [
  { id: 'design', title: 'مصمم واجهات وتجربة مستخدم', department: 'التصميم والإبداع', location: 'الرياض', type: 'دوام كامل', icon: 'design', tone: 'bg-[#e7efd9]', summary: 'صمّم تجارب رقمية واضحة وسهلة الاستخدام، وشارك في تطوير منتجات تُحدث فرقًا.' },
  { id: 'code', title: 'مطوّر واجهات أمامية', department: 'التقنية والبرمجة', location: 'عن بُعد', type: 'دوام كامل', icon: 'code', tone: 'bg-[#e9eaf5]', summary: 'حوّل التصاميم إلى واجهات ويب متجاوبة بالتعاون مع فريق التصميم والمنتج.' },
  { id: 'people', title: 'أخصائي موارد بشرية', department: 'الموارد البشرية', location: 'جدة', type: 'دوام جزئي', icon: 'people', tone: 'bg-[#f3e9da]', summary: 'ساهم في استقطاب المواهب وتطوير تجربة الموظفين في بيئة عمل تُقدّر التعاون.' },
]
const slides = [
  { file: 'team', caption: 'فريق واحد، طموح مشترك', alt: 'فريق عمل يتعاون في مكتب مفتوح' },
  { file: 'meeting', caption: 'مساحة لتبادل الأفكار', alt: 'زملاء يتناقشون حول طاولة اجتماعات' },
  { file: 'workspace', caption: 'بيئة تدعم تطوّرك', alt: 'موظفون يعملون معًا في مكتب' },
]
const icons: Record<string, ReactNode> = {
  logo: <><path d="M5 19 19 5M7 5h12v12"/><path d="M5 12V5h7" opacity=".55"/></>,
  left: <path d="m14 6-6 6 6 6"/>, right: <path d="m10 6 6 6-6 6"/>,
  arrow: <path d="M20 12H4m7-7-7 7 7 7"/>, diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  bag: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12h18m-11 0v2h4v-2"/></>,
  design: <><path d="m13 4 7 7-7 9-9 1 1-9 8-8Zm-9 17 7-7"/><circle cx="12" cy="13" r="2"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>,
  people: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 5a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2"/></>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  check: <path d="m5 12 4 4L19 6"/>, file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  play: <path d="m9 5 11 7-11 7z"/>, pause: <path d="M9 5v14m6-14v14"/>,
}
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{icons[name]}</svg>
}
const wrap = 'mx-auto w-full max-w-[1336px] px-5 sm:px-10 lg:px-16'
const primary = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-xl bg-brand px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#17392b]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand hover:bg-[#f0f4e9]'
const field = 'block min-h-12 w-full rounded-xl border border-line bg-white px-3 py-2 text-[16px] text-ink placeholder:text-muted'
function currentPage(): Page {
  const hash = window.location.hash.slice(1)
  return pages.find(([key]) => key === hash)?.[0] ?? (hash === 'login' || hash === 'signup' ? hash : 'home')
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 font-semibold text-sm text-brand"><span className="size-2 rounded-full bg-[#638343]" />{children}</span>
}
function Brand() {
  return <a href="#home" className="inline-flex min-h-11 shrink-0 items-center gap-2.5" aria-label="مسار — الرئيسية"><span className="grid size-10 place-items-center rounded-xl bg-brand text-lime"><Icon name="logo" size={23} /></span><span className="text-[27px] font-bold leading-none tracking-tight">مسار<span className="text-[#638343]">.</span></span></a>
}
function Label({ children, text }: { children: ReactNode; text: string }) {
  return <label className="grid min-w-0 gap-1.5 text-sm font-semibold text-ink">{text}{children}</label>
}
function HeroGallery() {
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState<string[]>([])
  const [playing, setPlaying] = useState(false)
  const change = (step: number) => setIndex((existing) => (existing + step + slides.length) % slides.length)
  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => change(1), 6500)
    return () => window.clearInterval(timer)
  }, [playing])
  const slide = slides[index]
  return <section aria-label="صور بيئة العمل" className="relative isolate mx-auto w-full max-w-xl self-center pb-3 pl-3 lg:max-w-none">
    <div className="absolute inset-0 top-7 right-8 rounded-[26px] bg-[#dfe7d3] lg:top-9 lg:right-12" aria-hidden="true" />
    <div className="relative aspect-[1.48] overflow-hidden rounded-[25px] bg-brand sm:aspect-[1.6] lg:aspect-[1.43]">
      {failed.includes(slide.file) ? <div role="img" aria-label={slide.alt} className="absolute inset-0 grid place-content-center text-center text-lime"><span className="mx-auto mb-3"><Icon name="people" size={56} /></span><span>صور بيئة العمل غير متاحة</span></div> : <img key={slide.file} src={`${import.meta.env.BASE_URL}images/${slide.file}.jpg`} alt={slide.alt} onError={() => setFailed((old) => [...old, slide.file])} className="absolute inset-0 size-full object-cover" />}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#10251e] via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-4 pb-4 text-white sm:px-5">
        <div aria-live={playing ? 'off' : 'polite'}><p className="text-sm font-medium text-[#f1f5e9]">بيئة العمل</p><p className="text-base font-semibold sm:text-lg">{slide.caption}</p></div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button onClick={() => setPlaying(!playing)} aria-label="التشغيل التلقائي للصور" aria-pressed={playing} className="grid size-11 place-items-center rounded-full border border-white/55 bg-[#17372b] text-white hover:bg-brand"><Icon name={playing ? 'pause' : 'play'} size={17} /></button>
          {[-1, 1].map((step) => <button key={step} onClick={() => { setPlaying(false); change(step) }} aria-label={step === 1 ? 'الصورة التالية' : 'الصورة السابقة'} className="grid size-11 place-items-center rounded-full border border-white/55 bg-[#17372b] text-white hover:bg-brand"><Icon name={step === 1 ? 'left' : 'right'} size={18} /></button>)}
        </div>
      </div>
    </div>
    <div className="absolute top-4 left-7 rounded-full bg-[#f6f8ed] px-3 py-1 text-sm font-semibold text-brand" dir="ltr">{String(index + 1).padStart(2, '0')} / 0{slides.length}</div>
  </section>
}
function JobCard({ job, open }: { job: typeof jobs[number]; open: () => void }) {
  return <article className="flex h-full flex-col rounded-[20px] border border-line bg-white p-5 sm:p-6">
    <div className="mb-4 flex items-center justify-between gap-2"><span className={`grid size-12 place-items-center rounded-[14px] text-brand ${job.tone}`}><Icon name={job.icon} size={22} /></span><span className="rounded-full bg-[#f0f4e8] px-3 py-1 text-sm font-medium text-brand">{job.type}</span></div>
    <p className="mb-1 text-sm font-medium text-muted">{job.department}</p>
    <h3 className="mb-2 text-xl font-bold text-ink">{job.title}</h3>
    <p className="mb-4 grow text-[15px] leading-7 text-muted">{job.summary}</p>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2"><span className="inline-flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={17} />{job.location}</span><button className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline" onClick={open}>عرض التفاصيل <Icon name="arrow" size={17} /></button></div>
  </article>
}
type Detail = { lead: string; points: string[] }
type Modal = { id: string; title: string; detail?: Detail; failed?: boolean }
type Integrations = Window & {
  jQuery?: { getJSON: (url: string) => PromiseLike<Record<string, Detail>> }
  Toastify?: (options: { text: string; duration: number; gravity: string; position: string; style: Record<string, string> }) => { showToast: () => void }
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [search, setSearch] = useState({ query: '', location: '' })
  const [chosen, setChosen] = useState('')
  const [profile, setProfile] = useState<{ name: string; email: string } | null>(null)
  const [signedIn, setSignedIn] = useState(false)
  const [receipt, setReceipt] = useState<{ name: string; job: string } | null>(null)
  const [toast, setToast] = useState('')
  const [modal, setModal] = useState<Modal | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const request = useRef(0)
  const timer = useRef<number | undefined>(undefined)
  const main = useRef<HTMLElement>(null)
  const modalTrigger = useRef<HTMLElement | null>(null)
  const closeControl = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    function navigate() {
      setPage(currentPage())
      setMenu(false)
      window.scrollTo(0, 0)
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }
    window.addEventListener('hashchange', navigate)
    return () => { window.removeEventListener('hashchange', navigate); window.clearTimeout(timer.current) }
  }, [])
  useEffect(() => {
    const label = pages.find(([key]) => key === page)?.[1] ?? (page === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب')
    document.title = `مسار | ${page === 'home' ? title : label}`
  }, [page])
  useLayoutEffect(() => {
    if (modal && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
      closeControl.current?.focus()
    }
  }, [modal])
  function notify(text: string) {
    const toastify = (window as Integrations).Toastify
    if (toastify) toastify({ text, duration: 4300, gravity: 'bottom', position: 'left', style: { background: '#214b39', color: '#fff', borderRadius: '12px', direction: 'rtl', maxWidth: 'calc(100vw - 32px)' } }).showToast()
    else {
      setToast(text)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setToast(''), 4300)
    }
  }
  async function openModal(id: string, label: string) {
    if (!dialog.current?.open) modalTrigger.current = document.activeElement as HTMLElement
    const token = ++request.current
    setModal({ id, title: label })
    try {
      const url = `${import.meta.env.BASE_URL}data/details.json`
      const jq = (window as Integrations).jQuery
      const data = jq ? await jq.getJSON(url) : await fetch(url).then((res) => {
        if (!res.ok) throw new Error('Details unavailable')
        return res.json() as Promise<Record<string, Detail>>
      })
      if (!data[id]) throw new Error('Details missing')
      if (token === request.current) setModal({ id, title: label, detail: data[id] })
    } catch { if (token === request.current) setModal({ id, title: label, failed: true }) }
  }
  const results = jobs.filter((job) => (!search.location || job.location === search.location) && `${job.title} ${job.department} ${job.summary}`.includes(search.query))
  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearch({ query: query.trim(), location })
    if (page !== 'jobs') window.location.hash = 'jobs'
  }
  function clearSearch() { setQuery(''); setLocation(''); setSearch({ query: '', location: '' }) }
  const searchBox = <form role="search" aria-label="البحث عن فرص العمل" onSubmit={submitSearch} className="grid gap-3 rounded-[20px] border border-line bg-white p-3 shadow-[0_10px_30px_#233e2610] sm:grid-cols-[minmax(0,1.2fr)_minmax(0,.75fr)_auto] sm:p-4">
    <label className="flex min-w-0 items-center gap-3 rounded-xl bg-[#f5f7f1] px-4 text-brand"><Icon name="search" /><span className="sr-only">المسمى الوظيفي أو المجال</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="المسمى الوظيفي أو المجال" className="min-h-12 w-full min-w-0 bg-transparent text-[15px] text-ink placeholder:text-muted" /></label>
    <label className="flex min-w-0 items-center gap-3 rounded-xl bg-[#f5f7f1] px-4 text-brand"><Icon name="pin" /><span className="sr-only">موقع العمل</span><select value={location} onChange={(e) => setLocation(e.target.value)} className="min-h-12 w-full min-w-0 bg-transparent text-[15px] text-ink"><option value="">جميع المواقع</option>{['الرياض', 'جدة', 'عن بُعد'].map((item) => <option key={item}>{item}</option>)}</select></label>
    <button className={`${primary} sm:min-w-40`} type="submit">ابحث عن فرصة <Icon name="arrow" size={17} /></button>
  </form>
  const jobGrid = (items: typeof jobs) => <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map((job) => <JobCard key={job.id} job={job} open={() => void openModal(job.id, job.title)} />)}</div>
  function heading(tag: string, name: string, description: string) {
    return <div className="mb-8 max-w-2xl"><Eyebrow>{tag}</Eyebrow><h1 className="mt-3 mb-3 text-4xl leading-tight font-bold text-ink sm:text-5xl">{name}</h1><p className="text-base leading-8 text-muted sm:text-lg">{description}</p></div>
  }
  return <>
    <header className="relative z-10 border-b border-line bg-[#fcfdf9]">
      <div className={`${wrap} flex min-h-[76px] flex-wrap items-center justify-between gap-x-4 md:flex-nowrap`}>
        <Brand />
        <button className="grid size-11 place-items-center rounded-xl border border-line text-brand md:hidden" aria-label={menu ? 'إغلاق القائمة' : 'فتح القائمة'} aria-controls="site-nav" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        <nav id="site-nav" aria-label="القائمة الرئيسية" className={`${menu ? 'flex' : 'hidden'} order-last w-full flex-col gap-1 pb-3 md:order-0 md:flex md:w-auto md:flex-row md:gap-2 md:pb-0`}>
          {pages.map(([key, label]) => <a href={`#${key}`} onClick={() => { setMenu(false); if (key === 'jobs') clearSearch() }} aria-current={page === key ? 'page' : undefined} key={key} className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold ${page === key ? 'bg-[#eaf0e1] text-brand' : 'text-muted hover:bg-[#f0f4e9]'}`}>{label}</a>)}
          <a className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-semibold text-brand md:hidden" href="#login" onClick={() => setMenu(false)}><Icon name="user" size={17} />{signedIn ? 'حسابي التجريبي' : 'تسجيل الدخول'}</a>
        </nav>
        <a href="#login" className={`${secondary} hidden md:inline-flex`}><Icon name="user" size={17} />{signedIn ? 'حسابي التجريبي' : 'تسجيل الدخول'}</a>
      </div>
    </header>
    <main ref={main} tabIndex={-1} className="min-h-[64vh] outline-none">
      {page === 'home' && <>
        <section className={wrap}>
          <div className="grid gap-8 pt-10 pb-7 md:grid-cols-2 md:items-center lg:gap-16 lg:pt-12 lg:pb-8">
            <div className="py-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d8e4ce] bg-[#edf2e4] px-3.5 py-1.5 text-sm font-semibold text-brand"><span className="size-2 rounded-full bg-[#638343]" /> بوابة التوظيف والمواهب</span>
              <h1 className="mt-4 mb-4 max-w-[15em] text-[clamp(2.3rem,4.1vw,4.05rem)] leading-[1.19] font-bold tracking-[-.035em] text-ink">تسجيل فرصة عمل <span className="block text-[#416846]">ومؤهلات للعمل في شركة</span></h1>
              <p className="mb-6 max-w-[30rem] text-[17px] leading-8 text-muted">اكتشف الوظائف المناسبة لمهاراتك، وتعرّف على المؤهلات المطلوبة، وقدّم طلبك في خطوات واضحة.</p>
              <div className="flex flex-wrap gap-3"><a className={`${primary} min-h-12`} href="#jobs" onClick={clearSearch}>استكشف فرص العمل <Icon name="arrow" size={18} /></a><a className={`${secondary} min-h-12`} href="#qualifications">عرض المؤهلات <Icon name="diagonal" size={17} /></a></div>
            </div>
            <HeroGallery />
          </div>
          {searchBox}
        </section>
        <section className={`${wrap} pt-10 pb-12`} aria-labelledby="latest">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
            <div><Eyebrow>الفرص المتاحة</Eyebrow><h2 id="latest" className="mt-1 text-3xl leading-tight font-bold sm:text-[35px]">أحدث فرص العمل</h2></div>
            <a href="#jobs" onClick={clearSearch} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand hover:underline">عرض جميع الوظائف <Icon name="arrow" size={18} /></a>
          </div>
          {jobGrid(jobs)}
        </section>
      </>}
      {page === 'jobs' && <section className={`${wrap} py-12`}>
        {heading('الوظائف', 'فرص العمل المتاحة', 'ابحث حسب المسمى الوظيفي أو موقع العمل، واطّلع على التفاصيل قبل التقديم.')}
        {searchBox}
        <div className="my-4 flex min-h-11 flex-wrap items-center justify-between gap-2"><p aria-live="polite" className="font-semibold text-muted">عدد الفرص: {results.length}</p>{(search.query || search.location) && <button onClick={clearSearch} className={secondary}>مسح البحث</button>}</div>
        {results.length ? jobGrid(results) : <p className="rounded-2xl border border-line bg-white p-6 text-muted">لم نجد فرصًا مطابقة. جرّب موقعًا آخر أو كلمة بحث مختلفة.</p>}
      </section>}
      {page === 'qualifications' && <section className={`${wrap} py-12`}>
        {heading('دليل التقديم', 'المؤهلات للعمل في شركة', 'تعرّف على المهارات المتوقعة لكل مجال، وما يمكنك تجهيزه قبل بدء طلبك.')}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="rounded-[20px] border border-line bg-white p-5 sm:p-7">
            <h2 className="mb-4 text-xl font-bold">المؤهلات حسب الوظيفة</h2>
            <table className="table table-striped align-middle mb-0 text-sm sm:text-base"><thead><tr><th scope="col">المجال</th><th scope="col">المؤهلات والمهارات</th></tr></thead><tbody>
              {[
                ['التصميم والإبداع', 'ملف أعمال يوضح مهارات التصميم وتجربة المستخدم، وإلمام بأداة Figma.'],
                ['التقنية والبرمجة', 'معرفة بـ HTML وCSS وJavaScript، وأمثلة على واجهات متجاوبة.'],
                ['الموارد البشرية', 'دراسة في الموارد البشرية أو إدارة الأعمال، ومهارات التواصل والتنظيم.'],
              ].map(([name, description]) => <tr key={name}><th scope="row">{name}</th><td>{description}</td></tr>)}
            </tbody></table>
          </div>
          <aside className="rounded-[20px] border border-line bg-[#edf2e4] p-5 sm:p-7"><h2 className="mb-3 text-xl font-bold">قبل أن تتقدّم</h2><ol className="mb-5 list-decimal space-y-2 ps-5 text-muted"><li>حدّث سيرتك الذاتية.</li><li>راجع متطلبات الوظيفة التي اخترتها.</li><li>جهّز رابطًا لأعمالك إن وُجد.</li></ol><button className={secondary} onClick={() => void openModal('guide', 'دليل تجهيز طلب التقديم')}><Icon name="file" />فتح دليل التقديم</button></aside>
        </div>
      </section>}
      {page === 'apply' && <section className={`${wrap} py-12`}>
        {heading('نموذج التقديم', 'تسجيل فرصة عمل', 'اختر الوظيفة وسجّل المؤهلات التي ترغب في إبرازها. هذا نموذج تعليمي لا يرسل الطلب إلى أي جهة.')}
        <form className="grid max-w-3xl gap-5 rounded-[20px] border border-line bg-white p-5 sm:p-8" onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const job = jobs.find((item) => item.id === chosen)
          if (!job) return
          setReceipt({ name: String(data.get('name')).trim(), job: job.title })
          notify('تم تسجيل الطلب لهذه الجلسة فقط.')
        }}>
          <Label text="الفرصة الوظيفية"><select required value={chosen} onChange={(e) => { setChosen(e.target.value); setReceipt(null) }} className={field}><option value="">اختر فرصة عمل</option>{jobs.map((job) => <option key={job.id} value={job.id}>{job.title}</option>)}</select></Label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Label text="الاسم الكامل"><input name="name" autoComplete="name" defaultValue={signedIn ? profile?.name : ''} className={field} required minLength={3} pattern=".*\S.*" /></Label>
            <Label text="البريد الإلكتروني"><input name="email" type="email" dir="ltr" autoComplete="email" defaultValue={signedIn ? profile?.email : ''} className={field} required /></Label>
          </div>
          <Label text="المؤهلات والخبرات"><textarea name="qualifications" className={field} rows={4} minLength={10} required placeholder="اذكر مؤهلك وأهم مهاراتك أو خبراتك ذات الصلة." /></Label>
          <Label text="رابط الأعمال أو السيرة الذاتية (اختياري)"><input name="portfolio" dir="ltr" type="url" placeholder="https://" className={field} /></Label>
          <button type="submit" className={`${primary} justify-self-start`}>تسجيل الطلب <Icon name="arrow" /></button>
          {receipt && <p role="status" className="rounded-xl bg-[#edf2e4] p-4 text-brand">تم تسجيل طلب «{receipt.job}» باسم {receipt.name} في هذه الجلسة فقط؛ لم يُرسل إلى شركة.</p>}
        </form>
      </section>}
      {page === 'contact' && <section className={`${wrap} py-12`}>
        {heading('التواصل', 'تواصل معنا', 'هل لديك سؤال حول الوظائف أو المؤهلات؟ يمكنك تجربة نموذج التواصل أدناه.')}
        <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <form className="grid gap-4 rounded-[20px] border border-line bg-white p-5 sm:p-8" onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); notify('تم التحقق من الرسالة. لم تُرسل لأنها رسالة تجريبية.') }}>
            <Label text="الاسم الكامل"><input className={field} name="name" autoComplete="name" minLength={3} required /></Label>
            <Label text="البريد الإلكتروني"><input className={field} name="email" type="email" dir="ltr" autoComplete="email" required /></Label>
            <Label text="رسالتك"><textarea className={field} name="message" rows={4} minLength={10} required /></Label>
            <button type="submit" className={`${primary} justify-self-start`}>تجربة إرسال الرسالة <Icon name="arrow" /></button>
          </form>
          <aside className="self-start rounded-[20px] border border-line bg-[#edf2e4] p-6">
            <h2 className="mb-2 text-xl font-bold">شارك بوابة مسار</h2><p className="mb-4 text-muted">أرسل رابط البوابة لمن يبحث عن فرص عمل.</p>
            <div className="flex gap-2">{[
              ['LinkedIn', 'fa-linkedin-in', 'https://www.linkedin.com/sharing/share-offsite/?url='],
              ['X', 'fa-x-twitter', 'https://x.com/intent/tweet?url='],
              ['WhatsApp', 'fa-whatsapp', 'https://wa.me/?text='],
            ].map(([name, icon, url]) => <a key={name} href={`${url}${encodeURIComponent(window.location.href.split('#')[0])}`} target="_blank" rel="noreferrer" aria-label={`مشاركة عبر ${name} (يفتح في نافذة جديدة)`} className="grid size-11 place-items-center rounded-xl bg-brand text-white hover:bg-[#17392b]"><i className={`fa-brands ${icon}`} aria-hidden="true" /></a>)}</div>
          </aside>
        </div>
      </section>}
      {(page === 'login' || page === 'signup') && <section className={`${wrap} py-12`}>
        {heading('حساب تجريبي', signedIn ? 'حسابي التجريبي' : page === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب', 'هذه الواجهة للتجربة فقط. لا تُخزّن كلمات المرور ولا يُستخدم الحساب للمصادقة الحقيقية.')}
        {signedIn ? <div className="grid max-w-lg gap-4 rounded-[20px] border border-line bg-white p-6"><p className="text-lg font-semibold">مرحبًا، {profile?.name}</p><p dir="ltr" className="text-right text-muted">{profile?.email}</p><button className={`${secondary} justify-self-start`} onClick={() => { setSignedIn(false); notify('تم تسجيل الخروج من الحساب التجريبي.') }}>تسجيل الخروج</button></div> :
          <form key={page} className="grid max-w-lg gap-4 rounded-[20px] border border-line bg-white p-5 sm:p-8" onSubmit={(e) => {
            e.preventDefault()
            const data = new FormData(e.currentTarget)
            const email = String(data.get('email')).trim().toLowerCase()
            if (page === 'login' && (!profile || profile.email !== email)) { notify('أنشئ حسابًا تجريبيًا في هذه الجلسة أولًا، ثم استخدم بريده.'); return }
            if (page === 'signup') setProfile({ name: String(data.get('name')).trim(), email })
            setSignedIn(true)
            e.currentTarget.reset()
            notify(page === 'signup' ? 'تم إنشاء الحساب التجريبي لهذه الجلسة.' : 'تم الدخول إلى الحساب التجريبي.')
            window.location.hash = 'login'
          }}>
            {page === 'signup' && <Label text="الاسم الكامل"><input name="name" autoComplete="name" className={field} minLength={3} pattern=".*\S.*" required /></Label>}
            <Label text="البريد الإلكتروني"><input name="email" autoComplete="email" type="email" dir="ltr" className={field} required /></Label>
            <Label text="كلمة مرور تجريبية (٨ أحرف على الأقل)"><input name="password" autoComplete={page === 'signup' ? 'new-password' : 'current-password'} type="password" dir="ltr" minLength={8} className={field} required /></Label>
            <button type="submit" className={primary}>{page === 'login' ? 'الدخول التجريبي' : 'إنشاء الحساب التجريبي'}</button>
            <a href={page === 'login' ? '#signup' : '#login'} className="inline-flex min-h-11 items-center justify-center text-sm font-bold text-brand underline underline-offset-4">{page === 'login' ? 'إنشاء حساب' : 'العودة إلى تسجيل الدخول'}</a>
          </form>}
      </section>}
    </main>
    <footer className="border-t border-line bg-[#edf1e6]">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6`}><Brand /><p className="text-sm text-muted">مسار · نموذج تعليمي لبوابة توظيف عربية</p><a href="#contact" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand">تواصل معنا <Icon name="arrow" size={17} /></a></div>
    </footer>
    <dialog ref={dialog} aria-labelledby="detail-heading" onClose={() => { request.current++; setModal(null); modalTrigger.current?.focus() }} className="m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg rounded-[22px] border border-line bg-white p-5 text-ink backdrop:bg-[#152a22]/65 sm:p-7">
      {modal && <><header className="mb-4 flex items-start justify-between gap-3"><h2 id="detail-heading" className="pt-2 text-2xl leading-tight font-bold">{modal.title}</h2><button ref={closeControl} aria-label="إغلاق النافذة" className="grid size-11 shrink-0 place-items-center rounded-xl border border-line text-brand" onClick={() => dialog.current?.close()}><Icon name="close" /></button></header>
        {modal.detail ? <><p className="mb-4 text-muted">{modal.detail.lead}</p><ul className="mb-6 list-disc space-y-2 ps-5 text-ink">{modal.detail.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <a href="#apply" onClick={() => { if (modal.id !== 'guide') { setChosen(modal.id); setReceipt(null) } dialog.current?.close() }} className={primary}>ابدأ التقديم <Icon name="arrow" /></a></> : modal.failed ?
          <div role="status" className="grid gap-3 text-muted"><p>تعذّر تحميل التفاصيل.</p><button className={`${secondary} justify-self-start`} onClick={() => void openModal(modal.id, modal.title)}>إعادة المحاولة</button></div> :
          <p role="status" className="text-muted">جارٍ تحميل التفاصيل…</p>}
      </>}
    </dialog>
    <div role="status" className={toast ? 'fixed inset-x-4 bottom-4 z-30 w-fit max-w-[calc(100%-2rem)] rounded-xl bg-brand px-5 py-3 text-white shadow-lg' : 'sr-only'}>{toast}</div>
  </>
}
