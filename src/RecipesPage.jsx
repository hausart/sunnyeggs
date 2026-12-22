import { useEffect, useMemo, useState } from 'react'
import { fallbackRecipes, normalizeRecipe, RECIPES_ENDPOINT } from './recipeData'
import { SiteFooter, SiteHeader } from './SiteChrome.jsx'
import { assetPath, siteBase, sitePath } from './paths.js'

function RecipeSkeletonCard({ index }) {
  return <article className="recipe-page-card recipe-skeleton-card" aria-hidden="true"><div className="recipe-page-card-image skeleton-block"><span>{String(index + 1).padStart(2, '0')}</span></div><div className="recipe-page-card-copy"><span className="skeleton-line skeleton-line-short" /><span className="skeleton-line skeleton-line-title" /><span className="skeleton-line" /><span className="skeleton-line skeleton-line-small" /><div className="recipe-page-card-footer"><span className="skeleton-line skeleton-line-small" /><span className="skeleton-line skeleton-line-button" /></div></div></article>
}

export default function RecipesPage() {
  const [recipes, setRecipes] = useState(fallbackRecipes)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dataState, setDataState] = useState(RECIPES_ENDPOINT ? 'loading' : 'fallback')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')

  const categories = useMemo(() => ['Todas', ...new Set(recipes.map((recipe) => recipe.category))], [recipes])
  const visibleRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('pt-BR')
    return recipes
      .filter((recipe) => category === 'Todas' || recipe.category === category)
      .filter((recipe) => !normalizedQuery || `${recipe.title} ${recipe.description} ${recipe.category}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery))
      .sort((a, b) => Number(b.category === 'Natal Sunny') - Number(a.category === 'Natal Sunny'))
  }, [recipes, query, category])

  useEffect(() => {
    const previousTitle = document.title
    document.title = 'Receitas · Sunny Eggs'
    return () => { document.title = previousTitle }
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
    if (!RECIPES_ENDPOINT) return undefined
    let ignore = false
    fetch(RECIPES_ENDPOINT)
      .then((response) => {
        if (!response.ok) throw new Error('Não foi possível carregar as receitas.')
        return response.json()
      })
      .then((payload) => {
        const rows = Array.isArray(payload) ? payload : payload.recipes || payload.receitas || []
        if (!ignore && rows.length) {
          const remoteRecipes = rows.map(normalizeRecipe)
          const seasonalRecipes = fallbackRecipes.filter((recipe) => recipe.category === 'Natal Sunny')
          const remoteIds = new Set(remoteRecipes.map((recipe) => recipe.id))
          setRecipes([...seasonalRecipes.filter((recipe) => !remoteIds.has(recipe.id)), ...remoteRecipes])
          setDataState('remote')
        } else if (!ignore) {
          setDataState('fallback')
        }
      })
      .catch(() => { if (!ignore) setDataState('fallback') })
    return () => { ignore = true }
  }, [])

  return <div className="recipe-page recipe-list-page">
    <SiteHeader activeSection="home" homePath={siteBase} mobileOpen={mobileOpen} onToggle={() => setMobileOpen((open) => !open)} onSelect={() => setMobileOpen(false)} />
    <main>
      <section className="recipe-book-hero"><div className="recipe-book-hero-copy"><span className="recipe-book-eyebrow">Receitas Sunny Eggs</span><h1>Ovo vai bem<br /><em>com tudo.</em></h1><p>Do café da manhã à mesa compartilhada, receitas simples para cozinhar sem pressa e comer com prazer.</p><a className="recipe-hero-link" href="#recipe-index-title">Escolha uma receita <span>↓</span></a></div><div className="recipe-book-hero-art"><img className="recipe-book-hero-dish" src={assetPath('/assets/recipe-3.png')} alt="Ovos beneditinos com gema cremosa" /><div className="recipe-book-hero-art-copy" aria-hidden="true"><span>feito com</span><strong>ovos<br />frescos</strong><i>e uma boa história</i></div></div></section>
      <section className="recipe-index" aria-labelledby="recipe-index-title" aria-busy={dataState === 'loading'} data-reveal><div className="recipe-index-heading"><div><span className="recipe-book-eyebrow">Índice do caderno</span><h2 id="recipe-index-title">Escolha uma receita<br /><em>para o seu momento</em></h2></div><p>Um pequeno repertório Sunny Eggs para o café da manhã, o almoço demorado e a mesa cheia de gente.</p></div><div className="recipe-filters" role="search"><label className="recipe-search"><span className="sr-only">Buscar receita</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar receita..." type="search" /></label><div className="recipe-categories" aria-label="Filtrar por categoria">{categories.map((item) => <button type="button" className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div></div><div className="recipe-page-grid" data-reveal="cards">{dataState === 'loading' ? [0, 1, 2].map((index) => <RecipeSkeletonCard key={index} index={index} />) : visibleRecipes.length ? visibleRecipes.map((recipe, index) => <article className={`recipe-page-card${recipe.category === 'Natal Sunny' ? ' recipe-christmas-card' : ''}`} key={recipe.id}><div className="recipe-page-card-image"><img src={recipe.image} alt="" /><span>{String(index + 1).padStart(2, '0')}</span></div><div className="recipe-page-card-copy"><span className="recipe-card-category">{recipe.category}</span><h3>{recipe.title}</h3><p>{recipe.description}</p><div className="recipe-page-card-footer"><span>{recipe.prep} <small>preparo</small></span><a className="recipe-detail-link" href={sitePath(`receitas/${recipe.slug}`)}>Abrir receita <span>→</span></a></div></div></article>) : <p className="recipe-empty">Nenhuma receita encontrada. Tente outro termo ou categoria.</p>}</div><div className="recipe-data-note" data-source={dataState}>{dataState === 'remote' ? 'Receitas atualizadas pela Sunny Eggs.' : dataState === 'loading' ? 'Buscando receitas do caderno…' : 'As receitas natalinas ficam em destaque nesta temporada.'}</div></section>
    </main>
    <SiteFooter homePath={siteBase} />
  </div>
}

export function RecipeDetailPage({ slug }) {
  const [recipes, setRecipes] = useState(fallbackRecipes)
  const [mobileOpen, setMobileOpen] = useState(false)
  const recipe = recipes.find((item) => item.slug === slug)

  useEffect(() => {
    const previousTitle = document.title
    document.title = recipe ? `${recipe.title} · Sunny Eggs` : 'Receita · Sunny Eggs'
    return () => { document.title = previousTitle }
  }, [recipe])

  useEffect(() => {
    if (!RECIPES_ENDPOINT) return undefined
    let ignore = false
    fetch(RECIPES_ENDPOINT)
      .then((response) => { if (!response.ok) throw new Error('Não foi possível carregar as receitas.'); return response.json() })
      .then((payload) => {
        const rows = Array.isArray(payload) ? payload : payload.recipes || payload.receitas || []
        if (!ignore && rows.length) setRecipes(rows.map(normalizeRecipe))
      })
      .catch(() => {})
    return () => { ignore = true }
  }, [])

  if (!recipe) return <div className="recipe-page"><SiteHeader activeSection="home" homePath={siteBase} mobileOpen={mobileOpen} onToggle={() => setMobileOpen((open) => !open)} onSelect={() => setMobileOpen(false)} /><main className="recipe-not-found"><span className="recipe-book-eyebrow">Caderno Sunny Eggs</span><h1>Essa receita ainda não está no caderno.</h1><a className="outline-button" href={sitePath('receitas')}>Voltar às receitas</a></main><SiteFooter homePath={siteBase} /></div>

  return <div className="recipe-page recipe-detail-page">
    <SiteHeader activeSection="home" homePath={siteBase} mobileOpen={mobileOpen} onToggle={() => setMobileOpen((open) => !open)} onSelect={() => setMobileOpen(false)} />
    <main>
      <div className="recipe-detail-page-wrap"><a className="recipe-detail-back" href={sitePath('receitas')}>← Voltar ao caderno</a><article className="recipe-detail-page-hero"><div className="recipe-detail-page-image"><img src={recipe.image} alt={recipe.title} /></div><div className="recipe-detail-page-copy"><span className="recipe-card-category">{recipe.category}</span><h1>{recipe.title}</h1><p className="recipe-detail-description">{recipe.description}</p><div className="recipe-detail-meta"><span>Preparo <strong>{recipe.prep}</strong></span><span>Fogo <strong>{recipe.cook}</strong></span><span>Serve <strong>{recipe.serves}</strong></span></div><div className="recipe-detail-steps"><span>Do caderno Sunny Eggs</span><p>{recipe.content}</p></div><a className="outline-button" href={sitePath('receitas')}>Ver outras receitas <span>→</span></a></div></article></div>
    </main>
    <SiteFooter homePath={siteBase} />
  </div>
}
