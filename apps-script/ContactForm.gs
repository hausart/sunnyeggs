/**
 * Sunny Eggs · endpoint do formulário de contato.
 *
 * Configure nas propriedades do projeto do Apps Script:
 * - CONTACT_EMAIL_TO: endereço que deve receber as mensagens.
 *
 * Publique como Web app:
 * - Executar como: você
 * - Quem tem acesso: qualquer pessoa
 *
 * Depois, informe a URL /exec em VITE_CONTACT_ENDPOINT.
 */
function doPost(e) {
  const data = readPayload(e)
  const name = clean(data.name)
  const email = clean(data.email)
  const message = clean(data.message)
  const recipient = PropertiesService.getScriptProperties().getProperty('CONTACT_EMAIL_TO')

  if (!name || !email || !message) return jsonOutput({ ok: false, error: 'Preencha nome, e-mail e mensagem.' })
  if (!isValidEmail(email)) return jsonOutput({ ok: false, error: 'E-mail inválido.' })
  if (!recipient) return jsonOutput({ ok: false, error: 'CONTACT_EMAIL_TO não configurado.' })

  const subject = `Novo contato Sunny Eggs · ${name}`
  const body = [
    'Nova mensagem enviada pelo site Sunny Eggs.',
    '',
    `Nome: ${name}`,
    `E-mail: ${email}`,
    '',
    'Mensagem:',
    message,
  ].join('\n')

  MailApp.sendEmail(recipient, subject, body, { replyTo: email, name: 'Site Sunny Eggs' })
  return jsonOutput({ ok: true })
}

function readPayload(e) {
  const contentType = e && e.postData && e.postData.type ? e.postData.type : ''
  if (contentType.indexOf('application/json') !== -1 && e.postData.contents) return JSON.parse(e.postData.contents)
  return e && e.parameter ? e.parameter : {}
}

function clean(value) {
  return String(value || '').trim().slice(0, 4000)
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON)
}
