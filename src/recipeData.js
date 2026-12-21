import { assetPath } from './paths.js'

export const RECIPES_ENDPOINT = import.meta.env.VITE_RECIPES_ENDPOINT || ''

export const fallbackRecipes = [
  {
    id: 'ovo-frito-perfeito',
    slug: 'ovo-frito-perfeito',
    image: assetPath('/assets/recipe-1.png'),
    category: 'Clássicos Sunny',
    title: 'Ovo frito perfeito',
    description: 'Gema cremosa, claras delicadas e aquele dourado que transforma qualquer refeição.',
    content: 'Aqueça a frigideira, adicione um fio de azeite e quebre o ovo com cuidado. Cozinhe até a clara firmar e finalize com sal, pimenta e ervas frescas.',
    prep: '05 min',
    cook: '04 min',
    serves: '01 porção',
  },
  {
    id: 'barquinho-de-ovos',
    slug: 'barquinho-de-ovos',
    image: assetPath('/assets/recipe-2.png'),
    category: 'Para compartilhar',
    title: 'Barquinho de ovos',
    description: 'Uma entrada leve e colorida, feita para chegar ao centro da mesa e render conversa.',
    content: 'Misture os ovos cozidos ao recheio escolhido, tempere com ervas e acomode nas metades. Sirva com folhas, legumes crocantes e um toque de limão.',
    prep: '15 min',
    cook: '10 min',
    serves: '02 porções',
  },
  {
    id: 'ovos-beneditinos',
    slug: 'ovos-beneditinos',
    image: assetPath('/assets/recipe-3.png'),
    category: 'Fim de semana',
    title: 'Ovos beneditinos',
    description: 'Pão tostado, ovo pochê e molho cremoso para começar o dia com calma.',
    content: 'Toste o pão, prepare o ovo pochê e cubra com o molho. Monte em camadas e finalize com cebolinha, pimenta-do-reino e um fio de azeite.',
    prep: '20 min',
    cook: '12 min',
    serves: '02 porções',
  },
]

export function normalizeRecipe(row, index) {
  const title = row.title || row.titulo || `Receita Sunny ${index + 1}`
  return {
    id: row.id || row.slug || row.handle || `recipe-${index + 1}`,
    slug: row.slug || row.handle || title.toLowerCase().replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, ''),
    image: row.image || row.thumbnail || row.thumb || assetPath('/assets/recipe-1.png'),
    category: row.category || row.categoria || 'Receitas Sunny',
    title,
    description: row.description || row.descricao || 'Uma receita Sunny Eggs feita para compartilhar.',
    content: row.content || row.conteudo || row.instructions || row.modoDePreparo || 'Conteúdo da receita em atualização.',
    prep: row.prep || row.preparo || '—',
    cook: row.cook || row.cozimento || '—',
    serves: row.serves || row.rendimento || row.porcoes || '—',
  }
}

