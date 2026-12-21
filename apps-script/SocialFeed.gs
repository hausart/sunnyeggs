/**
 * Feed público consumido pela home da Sunny Eggs.
 *
 * Configure nas propriedades do projeto do Apps Script:
 * - INSTAGRAM_ACCESS_TOKEN: token do Instagram API com Instagram Login
 * - INSTAGRAM_FEED_URL: opcional; por padrão usa /me/media
 *
 * Publique como Web app e use a URL /exec em VITE_SOCIAL_FEED_ENDPOINT.
 * O token fica no servidor e nunca é enviado para o bundle React.
 */
function doGet() {
  const properties = PropertiesService.getScriptProperties()
  const token = properties.getProperty('INSTAGRAM_ACCESS_TOKEN')
  const endpoint = properties.getProperty('INSTAGRAM_FEED_URL') || 'https://graph.instagram.com/me/media'

  if (!token) {
    return jsonOutput({ posts: [], error: 'INSTAGRAM_ACCESS_TOKEN não configurado.' })
  }

  const query = [
    'fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp',
    'limit=3',
    `access_token=${encodeURIComponent(token)}`,
  ].join('&')

  const response = UrlFetchApp.fetch(`${endpoint}?${query}`, { muteHttpExceptions: true })
  const payload = JSON.parse(response.getContentText() || '{}')
  const posts = (payload.data || []).map((post) => ({
    id: post.id,
    caption: post.caption || 'Post da Sunny Eggs no Instagram',
    media_url: post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url,
    permalink: post.permalink || 'https://www.instagram.com/sunnyeggsoficial/',
    timestamp: post.timestamp || null,
  }))

  return jsonOutput({ posts })
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON)
}
