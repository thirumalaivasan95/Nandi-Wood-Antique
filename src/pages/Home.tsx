import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { CarvedArt } from '../components/CarvedArt'
import { BoxIcon, ChevronIcon, ChiselIcon, ClockIcon, HandsIcon, PencilIcon, PinIcon, ShieldIcon, SparkleIcon, TreeIcon, TruckIcon } from '../components/Icons'
import { CountUp, Reveal, SplitWords, Stagger, Tilt, staggerItem } from '../components/Motion'
import { BorderStrip, Diya, Gopurams, Kolam, LotusDivider, NandiEmblem } from '../components/Ornaments'
import { Petals } from '../components/Petals'
import { ProductRow } from '../components/ProductCard'
import { useI18n, type TKey } from '../i18n'
import { byTag, categories, inCategory, site } from '../lib/catalog'
import { LITE } from '../lib/device'

/* ---------------- Hero ---------------- */
function DoorLeaf() {
  return (
    <svg viewBox="0 0 100 280" preserveAspectRatio="none">
      <defs>
        <linearGradient id="leafG" x1="0" x2="1">
          <stop offset="0" stopColor="#fff1c4" />
          <stop offset="1" stopColor="#a47e2c" />
        </linearGradient>
      </defs>
      {[[10, 14, 54], [10, 76, 92], [10, 176, 92]].map(([x, y, h]) => (
        <rect key={y} x={x} y={y} width="80" height={h} rx="3" fill="none" stroke="#c9a24a" strokeOpacity="0.6" strokeWidth="1.4" />
      ))}
      <g transform="translate(50 122)" fill="none" stroke="#e4c06a" strokeOpacity="0.8">
        <circle r="24" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M0 0C5 -6 5 -14 0 -20C-5 -14 -5 -6 0 0Z" transform={`rotate(${i * 30})`} />
        ))}
      </g>
      {[40, 222].map((y) => [26, 50, 74].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill="url(#leafG)" />))}
      {[260, 30].map((y) => <rect key={y} x="8" y={y - 4} width="84" height="3" fill="#c9a24a" opacity="0.5" />)}
    </svg>
  )
}

function DoorReveal() {
  const delay = sessionStorage.getItem('ns-loaded') ? 0.5 : 2.1
  return (
    <motion.div className="door-stage" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: delay - 0.4 }}>
      <svg className="door-arch-crown" viewBox="0 0 120 60" aria-hidden>
        <path d="M10 60Q60 -10 110 60Z" fill="#5a3218" stroke="#c9a24a" strokeWidth="1.5" />
        <path d="M50 18Q60 4 70 18L68 26H52Z" fill="#e4c06a" />
        <circle cx="60" cy="6" r="4" fill="#e4c06a" />
      </svg>
      <div className="door-frame">
        <div className="door-inner">
          <div className="door-glow-art">
            <motion.div initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.6, delay: delay + 0.4 }} style={{ width: '78%' }}>
              <NandiEmblem style={{ width: '100%', filter: 'drop-shadow(0 0 40px rgba(255,200,100,.8))' }} />
            </motion.div>
          </div>
          <motion.div className="door-leaf left" initial={{ rotateY: 0 }} animate={{ rotateY: -108 }} transition={{ duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] }}>
            <DoorLeaf />
          </motion.div>
          <motion.div className="door-leaf right" initial={{ rotateY: 0 }} animate={{ rotateY: 108 }} transition={{ duration: 2.2, delay, ease: [0.65, 0, 0.35, 1] }}>
            <DoorLeaf />
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

function Hero() {
  return LITE ? <HeroBody /> : <HeroFx />
}

function HeroFx() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yFar = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const yMid = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const yFront = useTransform(scrollYProgress, [0, 1], ['0%', '34%'])
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const mx = useMotionValue(70)
  const my = useMotionValue(40)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const spot = useMotionTemplate`radial-gradient(520px circle at ${sx}% ${sy}%, rgba(255, 190, 100, 0.22), transparent 60%)`
  return (
    <HeroBody
      sectionRef={ref}
      fx={{ yFar, yMid, yFront, yText, fade, spot }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(((e.clientX - r.left) / r.width) * 100)
        my.set(((e.clientY - r.top) / r.height) * 100)
      }}
    />
  )
}

type HeroFxValues = { yFar: MotionValue<string>; yMid: MotionValue<string>; yFront: MotionValue<string>; yText: MotionValue<string>; fade: MotionValue<number>; spot: MotionValue<string> }

function HeroBody({ sectionRef, fx, onPointerMove }: { sectionRef?: RefObject<HTMLElement | null>; fx?: HeroFxValues; onPointerMove?: (e: PointerEvent<HTMLElement>) => void }) {
  const { t } = useI18n()
  const delay = sessionStorage.getItem('ns-loaded') ? 0.2 : 1.8

  return (
    <section ref={sectionRef} className="hero" onPointerMove={onPointerMove}>
      <Kolam className="hero-kolam" />
      <motion.div className="hero-layer" style={{ y: fx?.yFar }}><Gopurams className="hero-gopurams" layer="far" /></motion.div>
      <motion.div className="hero-layer" style={{ y: fx?.yMid }}><Gopurams className="hero-gopurams" layer="mid" /></motion.div>
      {fx && <motion.div className="hero-spot" style={{ background: fx.spot }} />}
      <Petals count={LITE ? 12 : 34} />
      <motion.div className="container hero-inner" style={{ y: fx?.yText, opacity: fx?.fade }}>
        <div>
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.8 }}>
            {t('heroEyebrow')}
          </motion.span>
          <h1><SplitWords text={t('heroTitle')} delay={delay + 0.1} /></h1>
          <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: delay + 0.6, duration: 0.9 }}>
            {t('heroSub')}
          </motion.p>
          <motion.div className="hero-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: delay + 0.8, duration: 0.9 }}>
            <a href="#categories" className="btn btn-gold">{t('ctaShop')} <ChevronIcon size={16} /></a>
            <Link to="/custom-order" className="btn btn-outline">{t('ctaCustom')}</Link>
          </motion.div>
          <motion.div className="hero-trust" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: delay + 1.1, duration: 1 }}>
            {site.stats.slice(0, 3).map((s) => (
              <div key={s.key}>
                <b className="gold-text"><CountUp to={s.value} suffix={s.suffix} /></b>
                <span>{t(s.key as TKey)}</span>
              </div>
            ))}
          </motion.div>
        </div>
        <DoorReveal />
      </motion.div>
      <motion.div className="hero-layer" style={{ y: fx?.yFront, zIndex: 2 }}><Gopurams className="hero-gopurams" layer="front" /></motion.div>
      <div className="hero-floor" />
      <div className="hero-diya">
        <Diya /><Diya size={64} /><Diya />
      </div>
    </section>
  )
}

/* ---------------- Sections ---------------- */
function PromiseStrip() {
  const { t } = useI18n()
  const items: [ReactNode, TKey][] = [
    [<TruckIcon size={26} />, 'promiseShipping'],
    [<ShieldIcon size={26} />, 'promiseWarranty'],
    [<BoxIcon size={26} />, 'promisePacking'],
    [<HandsIcon size={26} />, 'promiseDirect'],
  ]
  return (
    <div className="promise">
      <div className="container promise-grid">
        {items.map(([icon, key]) => <div key={key} className="promise-item">{icon}{t(key)}</div>)}
      </div>
    </div>
  )
}

function SectionHead({ eyebrow, title, sub }: { eyebrow?: string; title: string; sub?: string }) {
  return (
    <Reveal className="section-head">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      <LotusDivider color="currentColor" />
      {sub && <p>{sub}</p>}
    </Reveal>
  )
}

function Categories() {
  const { t, pick } = useI18n()
  return (
    <section id="categories" className="section section-light">
      <div className="container">
        <SectionHead eyebrow={t('allCategories')} title={t('shopByCategory')} sub={t('shopByCategorySub')} />
        <Stagger className="cat-grid">
          {categories.map((c) => (
            <motion.div key={c.slug} variants={staggerItem}>
              <Tilt max={7}>
                <Link to={`/category/${c.slug}`} className="niche">
                  <div className="niche-frame">
                    <span className="niche-count">{inCategory(c.slug).length} {t('pieces')}</span>
                    <div className="niche-art"><CarvedArt motif={c.motif} seed={c.slug} label={pick(c.name)} /></div>
                  </div>
                  <h3>{pick(c.name)}</h3>
                  <span className="shop">{t('shopNow')} ›</span>
                </Link>
              </Tilt>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function CustomBanner() {
  const { t } = useI18n()
  return (
    <section className="section section-light" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="custom-banner">
          <Kolam className="kolam-deco" />
          <div style={{ position: 'relative' }}>
            <span className="eyebrow">{t('customEyebrow')}</span>
            <h2>{t('customTitle')}</h2>
            <p>{t('customText')}</p>
            <ul className="check-list">
              <li>{t('anySize')}</li>
              <li>{t('yourTimber')}</li>
              <li>{t('handFinished')}</li>
              <li>{t('stageUpdates')}</li>
            </ul>
            <Link to="/custom-order" className="btn btn-gold">{t('ctaCustom')} <ChevronIcon size={16} /></Link>
          </div>
          <Tilt max={10} style={{ position: 'relative', aspectRatio: '5/6', maxWidth: 360, width: '100%', justifySelf: 'center', borderRadius: 20, overflow: 'hidden', boxShadow: 'var(--shadow-lift)' }}>
            <CarvedArt motif="pillar" seed="custom-pillar" label="Custom carving" />
          </Tilt>
        </Reveal>
      </div>
    </section>
  )
}

function RowSection({ title, eyebrow, items, href, light = true }: { title: string; eyebrow: string; items: ReturnType<typeof byTag>; href: string; light?: boolean }) {
  const { t } = useI18n()
  return (
    <section className={`section ${light ? 'section-light' : ''}`} style={{ paddingTop: light ? 40 : undefined }}>
      <div className="container">
        <Reveal className="section-head row">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
          </div>
          <Link to={href} className="see-all">{t('seeAll')} <ChevronIcon size={14} /></Link>
        </Reveal>
        <ProductRow items={items} />
      </div>
    </section>
  )
}

function useCountdown(target: string) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(i)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return [Math.floor(diff / 864e5), Math.floor(diff / 36e5) % 24, Math.floor(diff / 6e4) % 60, Math.floor(diff / 1e3) % 60]
}

function Deals() {
  const { t } = useI18n()
  const parts = useCountdown(site.dealEndsAt)
  const labels: TKey[] = ['days', 'hrs', 'mins', 'secs']
  return (
    <section className="section section-light" style={{ paddingTop: 40 }}>
      <div className="container">
        <Reveal className="deals-head">
          <div style={{ display: 'grid', gap: 8 }}>
            <span className="eyebrow">{t('tagDeal')}</span>
            <h2 style={{ fontSize: 'clamp(32px,4.4vw,54px)' }}>{t('limitedDeals')}</h2>
          </div>
          <div className="countdown" aria-live="polite">
            <span className="label">{t('dealsEndIn')}</span>
            {parts.map((v, i) => (
              <div key={labels[i]} className="cd-box">
                <motion.b key={v} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{String(v).padStart(2, '0')}</motion.b>
                <span>{t(labels[i])}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <ProductRow items={byTag('deal')} />
      </div>
    </section>
  )
}

function Craft() {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 50%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  const steps: [ReactNode, TKey, TKey][] = [
    [<TreeIcon size={42} />, 'step1Title', 'step1Text'],
    [<PencilIcon size={42} />, 'step2Title', 'step2Text'],
    [<ChiselIcon size={42} />, 'step3Title', 'step3Text'],
    [<SparkleIcon size={42} />, 'step4Title', 'step4Text'],
  ]
  return (
    <section className="section craft">
      <BorderStrip className="border-strip" />
      <div className="container" style={{ paddingTop: 50 }}>
        <SectionHead eyebrow={t('heritageEyebrow')} title={t('craftTitle')} sub={t('craftSub')} />
        <div className="craft-steps" ref={ref}>
          <svg className="craft-line" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden>
            <path d="M0 20 Q125 0 250 20 T500 20 T750 20 T1000 20" fill="none" stroke="rgba(201,162,74,.2)" strokeWidth="2" strokeDasharray="4 6" />
            <motion.path d="M0 20 Q125 0 250 20 T500 20 T750 20 T1000 20" fill="none" stroke="#e4c06a" strokeWidth="2.5" style={{ pathLength: draw }} />
          </svg>
          {steps.map(([icon, title, text], i) => (
            <Reveal key={title} className="craft-step" delay={i * 0.15}>
              <motion.div className="craft-medal" whileHover={{ rotate: 8, scale: 1.06 }}>
                {icon}
                <span className="num">{i + 1}</span>
              </motion.div>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Heritage() {
  const { t } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rot = useTransform(scrollYProgress, [0, 1], [-25, 25])
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  return (
    <section className="section section-light heritage">
      <div className="container heritage-grid">
        <div className="heritage-art" ref={ref}>
          <motion.div className="ring" style={LITE ? undefined : { rotate: rot }}><Kolam /></motion.div>
          <motion.div className="emblem" style={LITE ? undefined : { y }}><NandiEmblem /></motion.div>
        </div>
        <Reveal>
          <span className="eyebrow">{t('heritageEyebrow')}</span>
          <h2>{t('heritageTitle')}</h2>
          <p>{t('heritageText')}</p>
          <div className="stats">
            {site.stats.map((s) => (
              <div key={s.key} className="stat">
                <b><CountUp to={s.value} suffix={s.suffix} /></b>
                <span>{t(s.key as TKey)}</span>
              </div>
            ))}
          </div>
          <Link to="/about" className="see-all" style={{ marginTop: 28 }}>{t('about')} <ChevronIcon size={14} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  const { t } = useI18n()
  const half = Math.ceil(site.testimonials.length / 2)
  const rows = [site.testimonials.slice(0, half), site.testimonials.slice(half)]
  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="★★★★★" title={t('testimonialsTitle')} sub={t('testimonialsSub')} />
      </div>
      {rows.map((row, r) => (
        <div key={r} className={`marquee ${r ? 'reverse' : ''}`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="marquee-track" aria-hidden={dup === 1}>
              {[...row, ...row].map((q, i) => (
                <blockquote key={i} className="quote" style={{ margin: 0 }}>
                  <div className="stars" style={{ marginBottom: 10 }}>★★★★★</div>
                  <p>{q.text}</p>
                  <footer>
                    <span className="avatar">{q.name[0]}</span>
                    <span><b>{q.name}</b><small>{q.place}</small></span>
                  </footer>
                </blockquote>
              ))}
            </div>
          ))}
        </div>
      ))}
    </section>
  )
}

function Visit() {
  const { t } = useI18n()
  return (
    <section className="section" style={{ paddingTop: 20 }}>
      <div className="container">
        <Reveal className="visit">
          <div className="visit-text">
            <span className="eyebrow">Madurai · மதுரை</span>
            <h2 className="gold-text">{t('visitTitle')}</h2>
            <p>{t('visitText')}</p>
            <div className="visit-info">
              <div><PinIcon size={20} />{site.address}</div>
              <div><ClockIcon size={20} />{site.hours}</div>
            </div>
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className="btn btn-gold">{t('getDirections')} <ChevronIcon size={16} /></a>
          </div>
          <div className="visit-art">
            <CarvedArt motif="mandapam" seed="visit" label="Workshop" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useI18n()
  return (
    <>
      <Hero />
      <PromiseStrip />
      <Categories />
      <CustomBanner />
      <RowSection eyebrow={t('tagNew')} title={t('newArrivals')} items={byTag('new')} href="/search?tag=new" />
      <RowSection eyebrow={t('tagBest')} title={t('bestSellers')} items={byTag('best')} href="/search?tag=best" />
      <Deals />
      <Craft />
      <Heritage />
      <Testimonials />
      <Visit />
    </>
  )
}
