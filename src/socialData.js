import { assetPath } from './paths.js'

export const SOCIAL_FEED_ENDPOINT = import.meta.env.VITE_SOCIAL_FEED_ENDPOINT || ''

export const fallbackSocialPosts = [
  { id: 'arraia-sunny', image: assetPath('/assets/social-post-1.png'), alt: 'Arraiá da Sunny Eggs', permalink: 'https://www.instagram.com/sunnyeggsoficial/' },
  { id: 'panquecas-coloridas', image: assetPath('/assets/social-post-2.png'), alt: 'Panquecas coloridas com ovos Sunny Eggs', permalink: 'https://www.instagram.com/sunnyeggsoficial/' },
  { id: 'segunda-sem-carne', image: assetPath('/assets/social-post-3.png'), alt: 'Segunda sem carne com ovos Sunny Eggs', permalink: 'https://www.instagram.com/sunnyeggsoficial/' },
]

export function normalizeSocialPost(post, index) {
  return {
    id: post.id || `social-${index + 1}`,
    image: post.media_url || post.thumbnail_url || post.image || fallbackSocialPosts[index % fallbackSocialPosts.length].image,
    alt: post.caption || post.alt || 'Post da Sunny Eggs no Instagram',
    permalink: post.permalink || 'https://www.instagram.com/sunnyeggsoficial/',
  }
}

