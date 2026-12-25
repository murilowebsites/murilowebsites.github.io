import { useEffect, useState, useRef, lazy, Suspense } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const ClayPhone = lazy(() => import('./ClayPhone.jsx'))
gsap.registerPlugin(ScrollTrigger)

const WA = 'https://wa.me/5567993467777?text=' + encodeURIComponent('Oi Murilo! Vi seu site e quero um orçamento para um site para o meu negócio.')
const IG = 'https://instagram.com/murilo.web3'

const WaIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8Zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.8L.1 24l6.3-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4Z"/></svg>
const Arrow = () => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>

// Busca simulada: o negócio do visitante "não aparece"
const QUERIES = [
  { q: 'hamburgueria perto de mim', r: [['Burger do Centro', '4,7 · Delivery · Aberto'], ['Smash House', '4,5 · Retirada · Aberto']] },
  { q: 'barbearia perto de mim', r: [['Barbearia Rei', '4,8 · Agenda online'], ['Corte & Cia', '4,6 · Aberto até 20h']] },
  { q: 'loja de roupa feminina', r: [['Boutique Aurora', '4,9 · Catálogo no site'], ['Moda Bella', '4,4 · Entrega local']] },
]
function Search() {
  const [i, setI] = useState(0), [typed, setTyped] = useState(''), [show, setShow] = useState(false)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = QUERIES[i].q
    if (reduce) { setTyped(q); setShow(true); return }
    let n = 0; setTyped(''); setShow(false)
    const t = setInterval(() => {
      n++; setTyped(q.slice(0, n))
      if (n >= q.length) { clearInterval(t); setTimeout(() => setShow(true), 250) }
    }, 55)
    const next = setTimeout(() => setI((i + 1) % QUERIES.length), 5200)
    return () => { clearInterval(t); clearTimeout(next) }
  }, [i])
  return (
    <div className="search" aria-label="Exemplo de busca no Google">
      <div className="sbar">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <span>{typed}<i className="caret" /></span>
      </div>
      <ul className={'sres' + (show ? ' on' : '')}>
        {QUERIES[i].r.map(([n, d]) => <li key={n}><b>{n}</b><small>{d}</small></li>)}
        <li className="you"><b>E o seu negócio?</b><small>Não apareceu na busca</small></li>
      </ul>
      <p className="fine">Busca de exemplo, com negócios fictícios.</p>
    </div>
  )
}

const SERVICES = [
  { t: 'Cardápio ou catálogo online', d: 'Produtos, preços e fotos num link só seu, que abre rápido no celular e é fácil de atualizar.', ic: <><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 7h6M9 11h6M9 15h4"/></> },
  { t: 'Aparecer no Google e no Maps', d: 'Endereço, horário e telefone certinhos, pra quem procura pelo que você vende te encontrar.', ic: <><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></> },
  { t: 'Pedido direto no WhatsApp', d: 'O cliente escolhe no site e o pedido chega pronto no seu WhatsApp. Sem comissão por venda.', ic: <><path d="M21 12a9 9 0 0 1-13.2 8L3 21l1.1-4.6A9 9 0 1 1 21 12Z"/><path d="M9 10h6M9 14h4"/></> },
]

const DEMOS = [
  { h: 'demos/hamburgueria/index.html', n: 'Brasa Burger', k: 'Hamburgueria', d: 'Cardápio com fotos e pedido pronto no WhatsApp.', c: ['#d9431a', '#f6ecdc', '#fff'], it: [['Smash duplo', 'R$ 32'], ['Bacon cheddar', 'R$ 36'], ['Batata rústica', 'R$ 18']], b: 'Pedir no WhatsApp' },
  { h: 'demos/barbearia/index.html', n: 'Navalha', k: 'Barbearia', d: 'Serviços, preços e horário marcado em dois toques.', c: ['#141414', '#e9e2d6', '#e8c27a'], it: [['Corte', 'R$ 40'], ['Barba', 'R$ 30'], ['Corte + barba', 'R$ 60']], b: 'Agendar horário' },
  { h: 'demos/loja/index.html', n: 'Flor de Lis', k: 'Loja de roupas', d: 'Catálogo por categoria e compra direto com a vendedora.', c: ['#2f5d50', '#fbf0ee', '#fff'], it: [['Vestido midi', 'R$ 149'], ['Blusa de linho', 'R$ 89'], ['Calça pantalona', 'R$ 129']], b: 'Comprar pelo WhatsApp' },
  { h: 'demos/confeitaria/index.html', n: 'Sua\nConfeitaria', k: 'Confeitaria', d: 'Bolo à escolha, total na hora e encomenda pronta no WhatsApp.', c: ['#f0527a', '#fff6e6', '#3b1e16'], it: [['1 kg, 10 fatias', 'R$ 60'], ['2 kg, 20 fatias', 'R$ 120'], ['3 kg, 30 fatias', 'R$ 180']], b: 'Encomendar bolo' },
]

const CHAT = [
  ['in', 'Oi Murilo! Tenho uma lanchonete e queria um site.'],
  ['out', 'Opa! Me conta como funciona aí: o que vocês vendem, horário e se fazem entrega.'],
  ['in', 'Te mandei o cardápio e umas fotos 📎'],
  ['out', 'Perfeito. Em cerca de 2 dias depois do material te mando uma prévia pra você abrir no celular e pedir ajustes.'],
  ['in', 'Ficou top! Só muda o preço do x-bacon.'],
  ['out', 'Feito ✅ Seu site tá no ar. Já pode colocar o link na bio do Instagram.'],
]

const FAQ = [
  ['Você atende a minha cidade?', 'Atendo negócios de todo o Brasil. Tudo acontece online, pelo WhatsApp: você me manda as informações e eu te mostro a prévia no celular.'],
  ['Quanto custa um site?', 'Depende do que o seu negócio precisa, mas normalmente fica entre R$ 100 e R$ 300. Me chama no WhatsApp que eu te passo o valor certinho, sem compromisso.'],
  ['Em quanto tempo fica pronto?', 'Em torno de 2 dias depois que você me manda o material.'],
  ['Eu preciso entender de tecnologia?', 'Não. Você me manda as informações e eu cuido do resto.'],
  ['Já tenho Instagram. Por que ter um site?', 'O Instagram é o seu dia a dia. O site organiza tudo num lugar só: cardápio, preços, endereço e botão de pedido, e ainda aparece no Google quando alguém procura pelo que você vende. Hoje quase todo mundo pesquisa no celular antes de sair de casa, e quem não está na internet acaba ficando pra trás.'],
  ['Posso continuar no iFood?', 'Pode. O site é um canal a mais, onde o pedido chega direto pra você, sem comissão. Muitos negócios usam os dois.'],
  ['Consigo mudar preços e produtos depois?', 'Sim. É só me avisar pelo WhatsApp o que mudou.'],
]

export default function App() {
  const root = useRef(null)
  // Ao voltar de um exemplo, retorna exatamente pro ponto onde a pessoa estava
  useEffect(() => {
    let y = null
    try { y = sessionStorage.getItem('mw-y'); sessionStorage.removeItem('mw-y') } catch {}
    const go = () => {
      if (y !== null) scrollTo({ top: +y, behavior: 'instant' })
      else if (location.hash) document.querySelector(location.hash)?.scrollIntoView()
    }
    requestAnimationFrame(() => requestAnimationFrame(go))
  }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero .rise', { opacity: 0, y: 28, duration: .8, stagger: .1, ease: 'power3.out' })
      gsap.utils.toArray('[data-reveal]').forEach(el => {
        gsap.from(el.children, { opacity: 0, y: 26, duration: .6, stagger: .09, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' } })
      })
      gsap.utils.toArray('.msg').forEach((m, k) => {
        gsap.from(m, { opacity: 0, y: 14, scale: .96, duration: .4, ease: 'back.out(1.6)', scrollTrigger: { trigger: m, start: 'top 88%' } })
      })
      gsap.to('.ticker-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={root}>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="top">
        <a className="brand" href="#"><img src="assets/avatar.jpg" alt="" width="40" height="40" />murilo<em>.web</em></a>
        <nav aria-label="Seções">
          <a href="#servicos">Serviços</a><a href="#exemplos">Exemplos</a><a href="#como">Como funciona</a><a href="#duvidas">Dúvidas</a>
        </nav>
        <a className="talk" href={WA} target="_blank" rel="noopener"><WaIcon />Pedir orçamento</a>
      </header>

      <main id="conteudo">
        <section className="hero">
          <div className="hero-copy">
            <p className="where rise"><span className="dot" />Todo o Brasil · sites para pequenos negócios</p>
            <h1 className="rise">Seu negócio <em>existe</em> na internet?</h1>
            <p className="offer rise"><b>R$ 100 a R$ 300</b><span>Pronto em cerca de 2 dias depois que você manda o material</span></p>
            <div className="rise"><Search /></div>
            <a className="big-cta rise" href={WA} target="_blank" rel="noopener">
              <span>Pedir orçamento no WhatsApp</span><Arrow />
            </a>
          </div>
          <div className="hero-art">
            <Suspense fallback={<div className="clay3d" />}><ClayPhone /></Suspense>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map(k => <span key={k}>Restaurantes <i>✱</i> Lanchonetes <i>✱</i> Barbearias <i>✱</i> Lojas de roupa <i>✱</i> Salões <i>✱</i> Pizzarias <i>✱</i> Açaí <i>✱</i> Oficinas <i>✱</i> </span>)}
          </div>
        </div>

        <section className="band services" id="servicos">
          <div className="wrap">
            <h2>O que eu <em>faço</em> pelo seu negócio</h2>
            <div className="svc" data-reveal>
              {SERVICES.map(s => (
                <article key={s.t}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{s.ic}</svg>
                  <h3>{s.t}</h3><p>{s.d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band port" id="exemplos">
          <div className="wrap">
            <div className="port-head">
              <h2>Quatro negócios, <em>quatro</em> caras diferentes</h2>
              <p className="lead">Cada site é feito pro jeito do negócio. Esses são exemplos de demonstração: toque e navegue como se fosse cliente.</p>
            </div>
            <div className="demos" data-reveal>
              {DEMOS.map(d => (
                <a key={d.n} className="demo" href={d.h} onClick={() => { try { sessionStorage.setItem('mw-y', String(scrollY)) } catch {} }} style={{ '--a': d.c[0], '--b': d.c[1], '--t': d.c[2] }}>
                  <div className="mini">
                    <span className="soon">Abrir site ↗</span>
                    <div className="mini-top"><b>{d.n}</b><small>{d.k}</small></div>
                    <ul>{d.it.map(([a, p]) => <li key={a}>{a}<span>{p}</span></li>)}</ul>
                    <div className="mini-btn">{d.b}</div>
                  </div>
                  <h3>{d.k}</h3><p>{d.d}</p>
                </a>
              ))}
            </div>
            <p className="fine">Negócios fictícios, criados como demonstração.</p>
          </div>
        </section>

        <section className="band how" id="como">
          <div className="wrap split">
            <div data-reveal>
              <h2>Do primeiro “oi” ao site <em>no ar</em></h2>
              <p className="lead">Tudo acontece numa conversa de WhatsApp, sem reunião e sem termo técnico.</p>
              <ol className="steps">
                <li><span><b>Você me conta</b> do seu negócio</span></li>
                <li><span><b>Me manda</b> fotos, cardápio ou produtos</span></li>
                <li><span><b>Recebe uma prévia</b> e pede ajustes</span></li>
                <li><span><b>Site no ar</b>, pronto pra bio e pro Google</span></li>
              </ol>
            </div>
            <div className="chat" aria-label="Exemplo de conversa no WhatsApp">
              <div className="chat-head"><img src="assets/avatar.jpg" alt="" width="40" height="40" /><div><b>Murilo</b><small>online</small></div></div>
              <div className="chat-body">
                {CHAT.map(([w, t], k) => <p key={k} className={'msg ' + w}>{t}</p>)}
              </div>
            </div>
          </div>
        </section>

        <section className="band about" id="sobre">
          <div className="wrap about-grid" data-reveal>
            <img src="assets/avatar.jpg" alt="Avatar de massinha do Murilo" loading="lazy" width="640" height="640" />
            <div>
              <h2>Prazer, <em>Murilo</em></h2>
              <p>Sou de Dourados/MS e crio sites para negócios de todo o Brasil: restaurantes, lanchonetes, lojas e prestadores de serviço. O atendimento é online, direto comigo pelo WhatsApp. Uso inteligência artificial pra trabalhar rápido, mas cada site é pensado pro seu negócio, com atendimento direto comigo do começo ao fim.</p>
              <p>Meu objetivo é simples: fazer o cliente te achar, ver o que você vende e te chamar.</p>
              <a className="ig" href={IG} target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                Me segue: @murilo.web3
              </a>
            </div>
          </div>
        </section>

        <section className="band faq" id="duvidas">
          <div className="wrap split">
            <div><h2>Ficou alguma <em>dúvida?</em></h2><p className="lead">Se a sua não estiver aqui, me chama no WhatsApp.</p></div>
            <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>

        <section className="band final">
          <div className="wrap">
            <h2>Bora colocar seu negócio <em>no mapa?</em></h2>
            <a className="big-cta light" href={WA} target="_blank" rel="noopener"><span>Pedir orçamento no WhatsApp</span><Arrow /></a>
          </div>
        </section>
      </main>

      <footer>
        <span>murilo.web · Sites para negócios de todo o Brasil</span>
        <span>WhatsApp (67) 99346-7777 · <a href={IG} target="_blank" rel="noopener">@murilo.web3</a></span>
      </footer>

      <a className="fab" href={WA} target="_blank" rel="noopener" aria-label="Chamar no WhatsApp"><WaIcon /></a>
    </div>
  )
}
