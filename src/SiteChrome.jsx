import { useState } from 'react'
import { assetPath, siteBase, sitePath } from './paths.js'

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || ''

export const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Sobre nós', href: '#sobre', id: 'sobre' },
  { label: 'Nossos ovos', href: '#ovos', id: 'ovos' },
  { label: 'Receitas', href: '#receitas', id: 'receitas' },
  { label: 'Contato', href: '#contato', id: 'contato' },
]

export function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

export function SiteHeader({ activeSection = 'home', homePath = '', mobileOpen = false, onToggle = () => {}, onSelect = () => {} }) {
  const rootPath = homePath || siteBase
  return <header className="nav-wrap">
    <a className="logo" href={`${rootPath}#home`} aria-label="Sunny Eggs, início"><img className="logo-image" src={assetPath('/assets/sunny-eggs-logo.svg')} alt="Sunny Eggs" /></a>
    <button className="mobile-nav-toggle" onClick={onToggle} aria-label={mobileOpen ? 'Fechar navegação' : 'Abrir navegação'} aria-expanded={mobileOpen}>☰</button>
    <nav className={mobileOpen ? 'site-nav open' : 'site-nav'} aria-label="Navegação principal">
      {navItems.map((item) => <a className={activeSection === item.id ? 'selected' : ''} aria-current={activeSection === item.id ? 'page' : undefined} href={`${rootPath}${item.href}`} onClick={() => onSelect(item.id)} key={item.id}>{item.label}</a>)}
    </nav>
  </header>
}

export function SiteFooter({ homePath = '' }) {
  const [contactStatus, setContactStatus] = useState('idle')

  const submitContact = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const payload = Object.fromEntries(new FormData(form).entries())
    if (!CONTACT_ENDPOINT) {
      setContactStatus('unconfigured')
      return
    }
    setContactStatus('sending')
    try {
      const response = await fetch(CONTACT_ENDPOINT, { method: 'POST', body: new URLSearchParams(payload) })
      const result = await response.json().catch(() => ({ ok: response.ok }))
      if (!response.ok || result.ok === false) throw new Error('Não foi possível enviar o formulário.')
      setContactStatus('success')
    } catch {
      setContactStatus('error')
    }
  }

  const rootPath = homePath || siteBase
  return <footer className="contact-footer wave-green" id="contato"><div className="content-width footer-grid"><div className="footer-brand"><img className="footer-logo-image" src={assetPath('/assets/sunny-eggs-footer-logo.svg')} alt="Sunny Eggs" /><img src={assetPath('/assets/certified.png')} alt="Certified Humane" /></div><div className="contact-area"><h2>Entre em contato</h2>{contactStatus === 'success' ? <div className="sent-message" role="status"><span className="sent-message-mark">✦</span><div><strong>Seu recado foi enviado.</strong><p>Obrigado por escrever. A Sunny Eggs recebeu sua mensagem e responde por e-mail.</p><button type="button" onClick={() => setContactStatus('idle')}>Enviar outra mensagem</button></div></div> : <form onSubmit={submitContact}><div><input required name="name" aria-label="Nome" placeholder="Nome" /><input required name="email" type="email" aria-label="E-mail" placeholder="E-mail" /></div><textarea required name="message" aria-label="Mensagem" placeholder="Mensagem ou telefone" /><button className="send-button" type="submit" disabled={contactStatus === 'sending'}>{contactStatus === 'sending' ? <><span className="inline-spinner" aria-hidden="true" /> Enviando…</> : <>Enviar <ArrowIcon /></>}</button></form>}{contactStatus === 'error' && <p className="contact-feedback contact-feedback-error" role="alert">Não foi possível enviar agora. Confira sua conexão e tente novamente.</p>}{contactStatus === 'unconfigured' && <p className="contact-feedback contact-feedback-warning" role="status">O formulário está pronto, mas ainda falta conectar o endpoint do Apps Script.</p>}<div className="useful-links"><h3>Links úteis</h3><a href={`${rootPath}#home`}>Home</a><a href={`${rootPath}#sobre`}>Sobre nós</a><a href={`${rootPath}#ovos`}>Nossos ovos</a><a href={sitePath('receitas')}>Receitas</a><a href={`${rootPath}#contato`}>Contato</a></div><small>Sunny Eggs · Fazenda Pouso Alegre · Feito com respeito e carinho.</small></div></div></footer>
}
