import { useEffect, useRef, useState } from 'react'
import RecipesPage, { RecipeDetailPage } from './RecipesPage.jsx'
import { fallbackSocialPosts, normalizeSocialPost, SOCIAL_FEED_ENDPOINT } from './socialData.js'
import { ArrowIcon, SiteFooter, SiteHeader, navItems } from './SiteChrome.jsx'
import LoadingSplash from './LoadingSplash.jsx'
import { assetPath, siteBase, sitePath } from './paths.js'

const products = [
  { name: 'Ovos vermelhos', quantity: '12 unidades', image: assetPath('/assets/egg-red-12.png'), featured: false },
  { name: 'Ovos brancos', quantity: '12 unidades', image: assetPath('/assets/egg-white-12.png'), featured: true },
  { name: 'Ovos vermelhos', quantity: '20 unidades', image: assetPath('/assets/egg-red-20.png'), featured: false },
  { name: 'Ovos brancos', quantity: '20 unidades', image: assetPath('/assets/egg-white-20.png'), featured: false },
]

const recipes = [
  { image: assetPath('/assets/recipe-1.png'), title: 'Ovo frito perfeito', meta: 'Preparo: 00m · Cozimento: 00m · Serve: 01' },
  { image: assetPath('/assets/recipe-2.png'), title: 'Barquinho de ovos', meta: 'Preparo: 00m · Cozimento: 00m · Serve: 02' },
  { image: assetPath('/assets/recipe-3.png'), title: 'Ovos beneditinos', meta: 'Preparo: 00m · Cozimento: 00m · Serve: 02' },
]

const benefits = [
  { icon: '01-mais-nutrientes', title: 'Mais nutrientes', detail: 'naturais (vitaminas D, E, ômega-3, betacaroteno).', block: true },
  { icon: '04-proteina', title: 'Proteína', detail: 'de alta qualidade para energia e saúde.' },
  { icon: '02-gemas-saborosas', title: 'Gemas', detail: 'mais saborosas e intensas.' },
  { icon: '05-bem-estar', title: 'Galinhas', detail: 'criadas com bem-estar e liberdade.' },
  { icon: '03-producao-etica', title: 'Produção', detail: 'mais ética e sustentável.' },
  { icon: '06-seguranca-alimentar', title: 'Maior segurança', detail: 'alimentar.' },
]

const awardSlides = [
  {
    image: assetPath('/assets/hero.png'),
    imageClass: 'illustrated-hero',
    imagePosition: 'center',
    kicker: 'Sunny Eggs · Fazenda Pouso Alegre',
    title: ['Sunny Eggs, ovos frescos', 'todos os dias'],
    copy: 'Uma história feita de cuidado, sabor e respeito por quem produz e por quem escolhe Sunny Eggs.',
  },
  {
    image: assetPath('/assets/hero-free-range.png'),
    imageClass: 'free-range-hero',
    imagePosition: 'center',
    kicker: 'Bem-estar animal',
    title: ['Galinhas livres, cuidado', 'em cada etapa'],
    copy: 'Galinhas livres para voar, ciscar e se relacionar naturalmente: cuidado que se transforma em ovos de qualidade.',
  },
  {
    image: assetPath('/assets/premio-bruxelas.png'),
    imageClass: 'award-product',
    imagePosition: 'center',
    kicker: 'Reconhecimento internacional · Bruxelas 2026',
    title: ['Sunny Eggs é premiada', 'em Bruxelas'],
    copy: 'Um reconhecimento internacional para uma história construída com cuidado, respeito ao bem-estar animal e responsabilidade em cada etapa.',
  },
]

const purchasePartners = [
  { name: 'Bretas', detail: 'Ovos brancos · 12 unidades', href: 'https://www.bretas.com.br/ovos-sunny-eggs-bco-c--12-unid/p' },
  { name: "Sam's Club", detail: 'Linha Sunny Eggs · bandejas maiores', href: 'https://www.samsclub.com.br/produto/ovos-brancos-grande-pet-sunny-eggs-20-unidades-79233' },
  { name: 'Mercado Malunga', detail: 'Ovos vermelhos · linha Jumbo', href: 'https://deliverymalunga.com.br/p/ovo-jumbo-verm-sunny-eggs-10un' },
]

const sunnyAssetPaths = [
  assetPath('/assets/sunny-eggs-logo.svg'), assetPath('/assets/sunny-eggs-footer-logo.svg'), assetPath('/assets/hero.png'), assetPath('/assets/hero-free-range.png'),
  assetPath('/assets/egg-display.png'), assetPath('/assets/award-seal-2026.png'), assetPath('/assets/egg-rolling.png'), assetPath('/assets/figma-asset-1.svg'),
  assetPath('/assets/chef-hen.png'), assetPath('/assets/sustainability-hen.png'), assetPath('/assets/certified.png'), assetPath('/assets/signature.png'),
  assetPath('/assets/egg-red-12.png'), assetPath('/assets/egg-white-12.png'), assetPath('/assets/egg-red-20.png'), assetPath('/assets/egg-white-20.png'),
  assetPath('/assets/recipe-1.png'), assetPath('/assets/recipe-2.png'), assetPath('/assets/recipe-3.png'), assetPath('/assets/social-1.png'), assetPath('/assets/social-2.png'), assetPath('/assets/social-3.png'),
]

const LOADER_STORAGE_KEY = 'sunny-eggs-loader-seen-v3'
const LOADER_PROGRESS_DURATION = 3000
const LOADER_READY_HOLD = 1100

function waitForImage(src) {
  return new Promise((resolve) => {
    const image = new Image()
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      resolve()
    }
    image.onload = finish
    image.onerror = finish
    image.src = src
    if (image.complete) {
      if (typeof image.decode === 'function') image.decode().then(finish, finish)
      else finish()
    }
  })
}

function Signature() {
  const signature = useRef(null)
  useEffect(() => {
    const svg = signature.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let total = 0
    const strokes = Array.from(svg.querySelectorAll('path'), path => {
      const length = path.getTotalLength()
      const start = total
      total += length
      path.style.strokeDasharray = length
      return { path, start, length }
    })
    const update = () => {
      const y = svg.getBoundingClientRect().top / window.innerHeight
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, (.94 - y) / .44))
      for (const { path, start, length } of strokes) {
        const drawn = Math.min(length, Math.max(0, progress * total - start))
        path.style.visibility = drawn ? 'visible' : 'hidden'
        path.style.strokeDashoffset = length - drawn
      }
      svg.querySelector('image').style.mask = progress === 1 ? 'none' : 'url(#signature-ink)'
    }
    update()
    window.addEventListener('scroll', update, { passive:true })
    window.addEventListener('resize', update)
    motion.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      motion.removeEventListener('change', update)
    }
  }, [])
  return <svg ref={signature} className="signature-image" viewBox="0 0 300 66" role="img" aria-label="Fazenda Pouso Alegre">
    <mask id="signature-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="66">
      <g fill="none" stroke="white" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 10 H65" />
        <path d="M30 5 L3 63 Q24 9 5 10" />
        <path d="M16 29 H39" />
        <path d="M46 35 Q31 33 36 43 L47 35 Q39 50 55 34 L60 35 Q36 62 44 48 L67 36
        Q60 47 73 35 Q64 47 82 34 L83 42 L100 34 Q85 47 96 41 L115 24 L101 44 L116 34 Q105 49 127 35" />
        <path d="M150 2 L116 61 Q140 7 152 8 C185 1 140 58 123 29 L130 17" />
        <path d="M165 35 Q147 47 164 39 L177 34 Q161 50 184 35 L181 43 L196 36 Q181 49 202 36" />
        <path d="M182 62 L253 5 L221 62 L202 34 Q222 60 252 17 L239 43 L259 34 Q243 49 271 34 L257 62 L267 36 L283 34 Q272 49 299 35" />
        <path d="M299 48 H246" />
      </g>
    </mask>
    <image href={assetPath('/assets/signature.png')} width="300" height="66" />
  </svg>
}

function RollingEgg() {
  const track = useRef(null)
  useEffect(() => {
    const node = track.current
    const update = () => {
      const rect = node.getBoundingClientRect()
      const remaining = Math.min(1, Math.max(0, (rect.top / window.innerHeight - .35) / .65))
      const distance = (rect.left + rect.width) * remaining
      node.style.setProperty('--roll', `translateX(${-distance}px) rotate(${-distance * 128 / rect.width}deg)`)
    }
    update()
    window.addEventListener('scroll', update, { passive:true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return <div className="benefit-egg-hero" ref={track}>
    <div className="rolling-shell">
      <img src={assetPath('/assets/egg-rolling.png')} alt="Ovo marrom Sunny Eggs" />
      <img className="benefit-logo-vector" src={assetPath('/assets/figma-asset-1.svg')} alt="" />
    </div>
  </div>
}

function FootprintTrail() {
  const graphic = useRef(null)
  useEffect(() => {
    const svg = graphic.current
    const media = window.matchMedia('(min-width:901px) and (prefers-reduced-motion:no-preference)')
    const update = () => {
      if (!media.matches) return
      const rect = svg.getBoundingClientRect()
      const count = Math.ceil((window.innerHeight * .9 - rect.top) / rect.height * svg.children.length)
      Array.from(svg.children).forEach((step, index) => step.classList.toggle('printed', index < count))
    }
    update()
    window.addEventListener('scroll', update, { passive:true })
    window.addEventListener('resize', update)
    media.addEventListener('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      media.removeEventListener('change', update)
    }
  }, [])
  const trail = assetPath('/assets/figma-footprints.svg')
  const steps = [16, 1, 14, 8, 15, 5, 11, 6, 17, 3, 18, 7, 10, 2, 12, 4, 13, 9]
  return <svg ref={graphic} className="footprint-trail" viewBox="0 0 343.203 688.149" aria-hidden="true">
    {steps.map(id => <use key={id} href={`${trail}#Vector${id === 1 ? '' : '_' + id}`} />)}
  </svg>
}

function HomePage({ loading }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [awardSlide, setAwardSlide] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [heroPaused, setHeroPaused] = useState(false)
  const [purchaseProduct, setPurchaseProduct] = useState(null)
  const [socialPosts, setSocialPosts] = useState(fallbackSocialPosts)
  const [socialLoading, setSocialLoading] = useState(Boolean(SOCIAL_FEED_ENDPOINT))

  const changeSlide = (direction) => {
    setAwardSlide((current) => (current + direction + awardSlides.length) % awardSlides.length)
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (loading || heroPaused || reducedMotion) return undefined
    const timer = window.setInterval(() => changeSlide(1), 6500)
    return () => window.clearInterval(timer)
  }, [heroPaused, loading])

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
      if (visible[0]) setActiveSection(visible[0].target.id)
    }, { rootMargin: '-28% 0px -62% 0px', threshold: [0, 0.15, 0.4] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealTargets = document.querySelectorAll('[data-reveal]')
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        revealObserver.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 })
    revealTargets.forEach((target) => revealObserver.observe(target))
    return () => revealObserver.disconnect()
  }, [])

  useEffect(() => {
    if (!SOCIAL_FEED_ENDPOINT) return undefined
    let ignore = false
    fetch(SOCIAL_FEED_ENDPOINT)
      .then((response) => {
        if (!response.ok) throw new Error('Não foi possível carregar o feed.')
        return response.json()
      })
      .then((payload) => {
        const rows = Array.isArray(payload) ? payload : payload.posts || payload.data || []
        if (!ignore && rows.length) setSocialPosts(rows.slice(0, 3).map(normalizeSocialPost))
        if (!ignore) setSocialLoading(false)
      })
      .catch(() => { if (!ignore) setSocialLoading(false) })
    return () => { ignore = true }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      setPurchaseProduct(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen || purchaseProduct ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen, purchaseProduct])

  const currentAward = awardSlides[awardSlide]

  return (
    <div className="sunny-page">
      <div id="home" aria-hidden="true" />
      <SiteHeader activeSection={activeSection} mobileOpen={mobileOpen} onToggle={() => setMobileOpen((open) => !open)} onSelect={(id) => { setActiveSection(id); setMobileOpen(false) }} />
      <section className="hero" aria-roledescription="carousel" aria-label="Destaques Sunny Eggs" onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} onFocus={() => setHeroPaused(true)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeroPaused(false) }}>
        <div key={`hero-image-${awardSlide}`} className={`hero-image ${currentAward.imageClass}`} style={{ backgroundImage: `url(${currentAward.image})`, backgroundPosition: currentAward.imagePosition }} /><div className={`hero-overlay ${currentAward.imageClass}-overlay`} />
        <div className={`hero-copy ${currentAward.imageClass}-copy`} key={awardSlide} aria-live="polite">
          <span className="hero-kicker">{currentAward.kicker}</span>
          <h1><span>{currentAward.title[0]}</span><span>{currentAward.title[1]}</span></h1>
          <p>{currentAward.copy}</p>
          <div className="hero-award">
            <img src={assetPath("/assets/award-seal-2026.png")} alt="Prêmio Produção Sem Gaiolas 2026, Compassion in World Farming" />
            <div><strong>Prêmio Produção Sem Gaiolas 2026</strong><span>Compassion in World Farming</span></div>
          </div>
          <div className="hero-carousel-controls" aria-label="Slides da premiação">
            <button type="button" className="hero-arrow" onClick={() => changeSlide(-1)} aria-label="Slide anterior">←</button>
            <div className="hero-dots">{awardSlides.map((slide, index) => <button type="button" key={slide.kicker} className={index === awardSlide ? 'active' : ''} onClick={() => setAwardSlide(index)} aria-label={`Ver slide ${index + 1}`} aria-current={index === awardSlide ? 'true' : undefined} />)}</div>
            <button type="button" className="hero-arrow" onClick={() => changeSlide(1)} aria-label="Próximo slide">→</button>
          </div>
        </div>
      </section>

      <main>
        <section className="about wave-green" id="sobre"><div className="about-inner" data-reveal><div className="about-copy"><h1>A Sunny Eggs</h1><p>O nosso principal objetivo é o bem-estar das nossas galinhas! Sabemos que galinhas livres para voar, ciscar, tornam-se mais sociáveis e felizes, produzindo ovos de maior qualidade! Foi pensando em você e nesta transferência de bem-estar, que nos esforçamos em fazer ovos especiais, de qualidade!</p><p>A Fazenda Pouso Alegre foi projetada respeitando as normas de galinhas livres, nos qualificando a ter o Certificado Internacional de Bem-Estar Animal, que seguem exigentes normas de bem-estar animal baseadas no Programa de Certificação internacional da <strong>Certified Humane Raised &amp; Handled®</strong>.</p><p>Investimos em espaço e pessoas, para dar a cada uma delas maior conforto e carinho. O resultado são ovos mais saudáveis e nutritivos, livres de antibióticos e promotores de crescimento, gerados em um ambiente sustentável.</p><Signature /></div><div className="video-frame"><FootprintTrail /><div className="about-media"><iframe loading="lazy" src="https://player.vimeo.com/video/429322553?title=0&amp;byline=0&amp;portrait=0" title="A Granja — Ovos Sunny Eggs" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div></div></div></section>
        <div className="color-divider green-divider" aria-hidden="true" />

        <section className="products" id="ovos"><div className="content-width" data-reveal><h2>Nossos ovos</h2><div className="product-grid" data-reveal="cards">{products.map((product) => <article className="product-card" key={`${product.name}-${product.quantity}`}><img src={product.image} alt={`${product.name}, ${product.quantity}`} /><h3>{product.name}</h3><p>{product.quantity}</p><button className="outline-button" type="button" onClick={() => setPurchaseProduct(product)}>Onde comprar?</button></article>)}</div></div></section>

        <section className="sustainability" aria-labelledby="sustainability-title"><div className="sustainability-photo" /><div className="sustainability-panel wave-orange"><div className="content-width sustainability-inner" data-reveal><img className="certified" src={assetPath("/assets/certified.png")} alt="Certified Humane" /><div className="sustainability-copy"><h2 id="sustainability-title">Bem-estar &amp;<br />Sustentabilidade</h2><p>Na Fazenda Pouso Alegre, acreditamos que ovos especiais começam com cuidado e respeito. Nossas galinhas vivem livres, com espaço para ciscar, voar e se relacionar naturalmente. Esse bem-estar se reflete em ovos mais saudáveis, nutritivos e cheios de sabor, produzidos com carinho e responsabilidade.</p></div><div className="sustainability-hen" role="img" aria-label="Galinha Sunny Eggs">
          {['back-leg', 'front-leg', 'hen-body'].map(part => <img key={part} className={part} src={assetPath('/assets/sustainability-hen.png')} alt="" />)}
        </div></div></div></section>

        <section className="benefits wave-yellow" id="beneficios" aria-labelledby="benefits-title"><div className="content-width benefits-intro"><RollingEgg /><div data-reveal><h2 id="benefits-title">Benefícios no consumo de ovos</h2><p>O consumo de ovos de galinhas livres traz benefícios que vão além da nutrição. Esses ovos costumam apresentar melhor qualidade, com gemas mais vibrantes e ricas em nutrientes como proteínas, vitaminas do complexo B, vitamina D e minerais essenciais.</p></div></div><div className="content-width benefit-grid" data-reveal="cards">{benefits.map((benefit) => <div key={benefit.title}><img width="55" height="76" src={assetPath(`/assets/${benefit.icon}.svg`)} alt="" /><p><strong>{benefit.title}</strong>{benefit.block ? <><br />{benefit.detail}</> : <> {benefit.detail}</>}</p></div>)}</div></section>

        <section className="recipes wave-beige" id="receitas"><div className="content-width recipes-heading" data-reveal><img src={assetPath('/assets/chef-hen.png')} alt="Galinha cozinheira Sunny Eggs" /><h2>Ovo vai bem com tudo:<br />descubra receitas para todos<br />os momentos</h2></div><div className="content-width recipe-grid" data-reveal="cards">{recipes.map((recipe) => <article className="recipe-card" key={recipe.title}><img src={recipe.image} alt="" /><div><h3>{recipe.title}</h3><p>{recipe.meta}</p><a className="outline-button" href={sitePath('receitas')}>Ver receita</a></div></article>)}</div><a className="outline-button all-recipes" href={sitePath('receitas')} data-reveal>Ver todas receitas</a></section>

        <section className="social" aria-labelledby="social-title"><div className="content-width social-inner" data-reveal><div><h2 id="social-title">Siga a Sunny<br />Eggs nas redes</h2><a className="social-handle" href="https://www.instagram.com/sunnyeggsoficial/" target="_blank" rel="noreferrer">@sunnyeggsoficial <ArrowIcon /></a></div><div className="social-images" aria-busy={socialLoading}>{socialLoading ? [1, 2, 3].map((item) => <span className="social-skeleton" key={item} />) : socialPosts.map((post) => <a href={post.permalink} target="_blank" rel="noreferrer" key={post.id}><img src={post.image} alt={post.alt} /></a>)}</div></div></section>

        <SiteFooter />
      </main>
      {purchaseProduct && <div className="purchase-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPurchaseProduct(null) }}><section className="purchase-modal purchase-directory" role="dialog" aria-modal="true" aria-labelledby="purchase-title"><button className="purchase-close" type="button" onClick={() => setPurchaseProduct(null)} aria-label="Fechar onde comprar">×</button><span className="purchase-kicker">Pontos de compra</span><h2 id="purchase-title">{purchaseProduct.name}<br /><span>{purchaseProduct.quantity}</span></h2><p>Escolha um parceiro para consultar disponibilidade. O estoque pode variar por loja e região.</p><div className="purchase-partners"><span className="purchase-partners-label">Parceiros e revendedores</span>{purchasePartners.map((partner) => <a className="purchase-partner" href={partner.href} target="_blank" rel="noreferrer" key={partner.name}><span><strong>{partner.name}</strong><small>{partner.detail}</small></span><em>Ver loja <ArrowIcon /></em></a>)}</div><div className="purchase-actions"><a className="outline-button" href="#contato" onClick={() => setPurchaseProduct(null)}>Não encontrou? Fale com a Sunny Eggs</a></div><small>Estamos organizando uma lista oficial por cidade. Os links acima levam diretamente às páginas dos revendedores.</small></section></div>}
    </div>
  )
}

export default function App() {
  const [showLoader, setShowLoader] = useState(() => {
    const forceLoader = new URLSearchParams(window.location.search).get('loader') === '1'
    if (forceLoader) return true
    try { return !window.sessionStorage.getItem(LOADER_STORAGE_KEY) } catch { return true }
  })
  const [loadProgress, setLoadProgress] = useState(0)

  useEffect(() => {
    document.documentElement.classList.add('motion-enabled')
    return () => document.documentElement.classList.remove('motion-enabled')
  }, [])

  useEffect(() => {
    if (!showLoader) return undefined
    let cancelled = false
    let visualFinishTimer
    let finishTimer
    const loaderStartedAt = performance.now()
    document.body.style.overflow = 'hidden'

    const animateLoaderProgress = (now) => {
      if (cancelled) return
      const progressRatio = Math.min(1, (now - loaderStartedAt) / LOADER_PROGRESS_DURATION)
      setLoadProgress(previous => Math.max(previous, Math.floor(progressRatio * 99)))
      if (progressRatio < 1) window.requestAnimationFrame(animateLoaderProgress)
    }
    window.requestAnimationFrame(animateLoaderProgress)

    const loadPage = async () => {
      const domImages = Array.from(document.images).map((image) => image.currentSrc || image.src).filter(Boolean)
      const cssBackgrounds = Array.from(document.querySelectorAll('*')).flatMap((element) => {
        const background = window.getComputedStyle(element).backgroundImage
        return [...background.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1])
      })
      const assets = [...new Set([...sunnyAssetPaths, ...domImages, ...cssBackgrounds].filter((src) => src.startsWith('/')))]
      await Promise.all(assets.map((asset) => waitForImage(asset)))
      if (document.fonts?.ready) await document.fonts.ready
      if (cancelled) return
      const visualProgressRemaining = Math.max(0, LOADER_PROGRESS_DURATION - (performance.now() - loaderStartedAt))
      visualFinishTimer = window.setTimeout(() => {
        if (cancelled) return
        setLoadProgress(100)
        finishTimer = window.setTimeout(() => {
          try { window.sessionStorage.setItem(LOADER_STORAGE_KEY, '1') } catch {}
          setShowLoader(false)
        }, LOADER_READY_HOLD)
      }, visualProgressRemaining)
    }

    loadPage()
    return () => { cancelled = true; window.clearTimeout(visualFinishTimer); window.clearTimeout(finishTimer); document.body.style.overflow = '' }
  }, [showLoader])

  let pendingRoute = ''
  try { pendingRoute = window.sessionStorage.getItem('sunny-eggs-route') || '' } catch {}
  if (pendingRoute) {
    try { window.sessionStorage.removeItem('sunny-eggs-route') } catch {}
    window.history.replaceState({}, '', pendingRoute)
  }
  const siteRoot = siteBase === '/' ? '' : siteBase.replace(/\/$/, '')
  const pathname = (window.location.pathname.startsWith(siteRoot) ? window.location.pathname.slice(siteRoot.length) : window.location.pathname).replace(/\/+$/, '') || '/'
  const page = pathname === '/receitas' ? <RecipesPage /> : pathname.startsWith('/receitas/') ? <RecipeDetailPage slug={decodeURIComponent(pathname.slice('/receitas/'.length))} /> : <HomePage loading={showLoader} />
  return <>{page}{showLoader && <LoadingSplash progress={loadProgress} />}</>
}
