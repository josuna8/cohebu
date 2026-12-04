import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import directorio from './companias.json'
import {
  aboutFacts,
  aboutPoints,
  catalog,
  contact,
  faqs,
  members,
  news,
  offices,
  scenes,
  services,
  socials,
  type Product,
} from './data'
import './App.css'

type CompanyLine = { label: string; phone: string }
type CompanyInfo = { name: string; lines: CompanyLine[] }

const insurerDirectory = directorio as CompanyInfo[]

function telHref(phone: string) {
  const raw = phone.replace(/[^\d+]/g, '')
  if (raw.startsWith('+')) return `tel:${raw}`
  if (raw.startsWith('00')) return `tel:+${raw.slice(2)}`
  return `tel:+34${raw}`
}

const flatProducts: Product[] = catalog.flatMap((group) => group.items)
const ticker = [...scenes.map((s) => s.title), 'Mascotas', 'Embarcaciones', 'Ciber', 'COHEBU']

export default function App() {
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(0)
  const [product, setProduct] = useState<Product>(flatProducts[0])
  const [office, setOffice] = useState(offices[0])
  const [officesPaused, setOfficesPaused] = useState(false)
  const [faqOpen, setFaqOpen] = useState(0)
  const [picked, setPicked] = useState('Allianz')
  const [companyQuery, setCompanyQuery] = useState('')
  const [sent, setSent] = useState(false)
  const reduce = useReducedMotion()
  const stageRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(stageProgress, 'change', (value) => {
    const next = Math.min(scenes.length - 1, Math.floor(value * scenes.length))
    setActive(next)
  })

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menu])

  useEffect(() => {
    if (reduce || officesPaused) return
    const timer = window.setInterval(() => {
      setOffice((current) => {
        const index = offices.findIndex((item) => item.id === current.id)
        return offices[(index + 1) % offices.length]
      })
    }, 3400)
    return () => window.clearInterval(timer)
  }, [reduce, officesPaused])

  const jump = (index: number) => {
    const node = stageRef.current
    if (!node) return
    const top = node.getBoundingClientRect().top + window.scrollY
    const slice = node.offsetHeight / scenes.length
    window.scrollTo({ top: top + slice * index + 4, behavior: 'smooth' })
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Nombre: ${data.get('name')}`,
      `Teléfono: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Seguro: ${data.get('product')}`,
      '',
      String(data.get('message') ?? ''),
    ].join('\n')
    setSent(true)
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Consulta desde la web COHEBU')}&body=${encodeURIComponent(body)}`
  }

  const scene = scenes[active]
  const visibleInsurers = insurerDirectory.filter((item) =>
    item.name.toLocaleLowerCase('es').includes(companyQuery.trim().toLocaleLowerCase('es')),
  )
  const selectedInsurer =
    insurerDirectory.find((item) => item.name === picked) ?? visibleInsurers[0] ?? insurerDirectory[0]

  return (
    <>
      <motion.div className="progress" style={{ scaleX: bar }} />

      <header className={`nav ${solid || menu ? 'solid' : ''} ${menu ? 'open' : ''}`}>
        <a className="brand" href="#inicio" onClick={() => setMenu(false)}>
          <img src="/assets/logo.png" alt="" />
          <span>COHEBU</span>
        </a>
        <nav className="nav-links" aria-label="Principal">
          <a href="#seguros">Seguros</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#oficinas">Oficinas</a>
          <a href="#noticias">Noticias</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <div className="nav-actions">
          <a className="nav-phone" href={contact.phoneHref}>
            {contact.phone}
          </a>
          <a className="btn btn-light nav-clients" href={contact.clients} style={{ minHeight: '2.4rem', padding: '0.45rem 0.9rem' }}>
            Clientes
          </a>
          <button className="menu-btn" aria-label={menu ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenu((v) => !v)}>
            <i />
          </button>
        </div>
      </header>

      {menu ? (
        <div className="overlay">
          <div className="overlay-grid">
            {catalog.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.items.map((item) => (
                  <a key={item.href} href={item.href} target="_blank" rel="noreferrer" onClick={() => setMenu(false)}>
                    {item.title}
                  </a>
                ))}
              </div>
            ))}
            <div>
              <h3>COHEBU</h3>
              <a href="#quienes" onClick={() => setMenu(false)}>Quiénes somos</a>
              <a href="#companias" onClick={() => setMenu(false)}>Compañías</a>
              <a href="#noticias" onClick={() => setMenu(false)}>Noticias</a>
              <a href={contact.docs} target="_blank" rel="noreferrer">Documentos</a>
              <a href={contact.dictionary} target="_blank" rel="noreferrer">Diccionario</a>
              <a href="#faq" onClick={() => setMenu(false)}>Preguntas frecuentes</a>
              <a href={contact.collaborate} target="_blank" rel="noreferrer">Colaborar</a>
              <a href={contact.clients} target="_blank" rel="noreferrer">Área de clientes</a>
              <a href="#contacto" onClick={() => setMenu(false)}>Contáctanos</a>
            </div>
          </div>
        </div>
      ) : null}

      <main>
        <section className="hero" id="inicio">
          <div className="hero-media">
            <motion.img
              src="/scenes/hero-oficina.jpg"
              alt=""
              initial={reduce ? false : { scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: 'easeOut' }}
            />
            <div className="shade" />
          </div>
          <div className="hero-copy">
            <p className="kicker">Mediadores de seguros · desde 1999</p>
            <h1 className="display">Cohebu</h1>
            <div className="hero-row">
              <p>Tranquilidad para lo que importa. Comparamos las compañías y te acompañamos en cada póliza, en oficina o desde casa.</p>
              <div className="hero-actions">
                <a className="btn btn-blue" href="#seguros">Calcula tu precio</a>
                <a className="btn btn-line" href="#oficinas">Ven a vernos</a>
              </div>
            </div>
          </div>
          <div className="hero-bar">
            <div>
              <strong>7</strong>
              <span>oficinas</span>
            </div>
            <div>
              <strong>+20</strong>
              <span>profesionales</span>
            </div>
            <div>
              <strong>2 min</strong>
              <span>para calcular</span>
            </div>
            <div>
              <strong>ICEA</strong>
              <span>calidad certificada</span>
            </div>
          </div>
        </section>

        <div className="marquee-wrap" aria-hidden>
          <div className="marquee">
            {[...ticker, ...ticker].map((item, i) => (
              <span key={`${item}-${i}`}>{item} —</span>
            ))}
          </div>
        </div>

        <section
          className="stage"
          id="seguros"
          ref={stageRef}
          style={reduce ? undefined : { height: `${scenes.length * 100}vh` }}
        >
          {reduce ? (
            scenes.map((item) => (
              <article key={item.id} className="stage-pin" style={{ minHeight: '100svh' }}>
                <img className="stage-img on" src={item.image} alt="" />
                <div className="stage-shade" />
                <div className="stage-ui">
                  <SceneCopy scene={item} />
                </div>
              </article>
            ))
          ) : (
            <div className="stage-pin">
              {scenes.map((item, index) => (
                <img key={item.id} className={`stage-img ${index === active ? 'on' : ''}`} src={item.image} alt="" />
              ))}
              <div className="stage-shade" />
              <div className="stage-ui">
                <SceneCopy scene={scene} />
                <nav className="stage-nav" aria-label="Seguros destacados">
                  {scenes.map((item, index) => (
                    <button key={item.id} className={index === active ? 'on' : ''} onClick={() => jump(index)}>
                      {item.index} {item.title}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          )}
        </section>

        <section className="interlude">
          <div>
            <p className="kicker">Correduría, no agencia</p>
            <h2 className="display">Comparamos. Tú eliges. Nosotros te acompañamos.</h2>
            <p>
              Sede en Sanlúcar de Barrameda y red en Cádiz y Sevilla. Acuerdos preferentes con las principales compañías y descuentos a partir del segundo seguro.
            </p>
          </div>
        </section>

        <section className="catalog" id="catalogo">
          <aside className="catalog-visual" aria-live="polite">
            <img key={product.href} src={product.image} alt={product.title} />
            <div className="shade" />
            <div className="cap">
              <span className="display">{product.title}</span>
              <p>{product.line}</p>
              <a className="btn btn-light catalog-visual-cta" href={product.href} target="_blank" rel="noreferrer">
                Ver ficha
              </a>
            </div>
          </aside>
          <div className="catalog-list">
            <span className="kicker">Todo el catálogo</span>
            <h2 className="display">Cada riesgo, su póliza</h2>
            {catalog.map((group) => (
              <div key={group.title}>
                <p className="group-label">{group.title}</p>
                {group.items.map((item) => (
                  <div
                    key={item.href}
                    className={`prod ${product.href === item.href ? 'on' : ''}`}
                    onMouseEnter={() => setProduct(item)}
                    onFocus={() => setProduct(item)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setProduct(item)
                        document.getElementById('catalogo')?.querySelector('.catalog-visual')?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'nearest',
                        })
                      }}
                    >
                      <img className="prod-thumb" src={item.image} alt="" />
                      <span>
                        <strong>{item.title}</strong>
                        <em>{item.line}</em>
                      </span>
                    </button>
                    <a className="prod-go" href={item.href} target="_blank" rel="noreferrer">
                      Ficha
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="services" id="servicios">
          {services.map((item, index) => (
            <a key={item.title} className="service" href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
              <small>0{index + 1}</small>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </a>
          ))}
        </section>

        <section className="about" id="quienes">
          <div className="about-card">
            <p className="kicker">Quiénes somos</p>
            <h2 className="display">Somos COHEBU</h2>
            <p>
              Correduría con sede principal en Sanlúcar de Barrameda. Un equipo en formación continua, capaz de encontrar el producto que encaja y de mantener el contacto cuando la aseguradora ya ha colgado.
            </p>
            <div className="stats">
              {aboutFacts.map((fact) => (
                <div key={fact.num}>
                  <strong>{fact.num}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-points">
            {aboutPoints.map((point) => (
              <article key={point.title} className="point">
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
            <p className="kicker" style={{ marginTop: '1.2rem' }}>
              Miembros de {members.join(' · ')}
            </p>
          </div>
        </section>

        <section className="directory" id="companias">
          <div className="directory-head">
            <p className="kicker">Ellos confían en nosotros</p>
            <h2 className="display">Compañías</h2>
            <p>Selecciona una compañía y consulta sus teléfonos, los mismos que publica COHEBU.</p>
          </div>
          <div className="directory-grid">
            <div className="directory-side">
              <input
                value={companyQuery}
                onChange={(event) => setCompanyQuery(event.target.value)}
                placeholder="Buscar compañía"
                aria-label="Buscar compañía"
              />
              <div className="directory-list" role="listbox" aria-label="Compañías">
                {visibleInsurers.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    role="option"
                    aria-selected={item.name === selectedInsurer.name}
                    className={item.name === selectedInsurer.name ? 'on' : ''}
                    onClick={() => setPicked(item.name)}
                  >
                    {item.name}
                  </button>
                ))}
                {visibleInsurers.length === 0 ? <p className="directory-empty">Ninguna compañía con ese nombre.</p> : null}
              </div>
            </div>
            <article className="directory-detail">
              <h3>{selectedInsurer.name}</h3>
              {selectedInsurer.lines.map((line) => (
                <a key={`${line.label}-${line.phone}`} className="directory-line" href={telHref(line.phone)}>
                  <span>{line.label}</span>
                  <strong>{line.phone}</strong>
                </a>
              ))}
            </article>
          </div>
        </section>

        <section
          className="offices"
          id="oficinas"
          onMouseEnter={() => setOfficesPaused(true)}
          onMouseLeave={() => setOfficesPaused(false)}
          onFocusCapture={() => setOfficesPaused(true)}
          onBlurCapture={() => setOfficesPaused(false)}
        >
          <div className="offices-head">
            <div>
              <p className="kicker">Red</p>
              <h2 className="display">Oficinas</h2>
            </div>
            <p>Siete sedes en Cádiz y Sevilla. La ficha va rotando; elige cualquiera para verla.</p>
          </div>
          <div className="office-grid">
            {offices.map((item) => (
              <button
                key={item.id}
                type="button"
                className={office.id === item.id ? 'on' : ''}
                onClick={() => setOffice(item)}
              >
                <img src={item.image} alt="" width={300} height={200} />
                <span>
                  <strong>{item.name}</strong>
                  {item.city}
                </span>
              </button>
            ))}
          </div>
          <article className="office-detail" key={office.id}>
            <div>
              <h3>{office.name}</h3>
              <p>{office.address}</p>
            </div>
            <div className="office-meta">
              {office.phones.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>
                  {phone}
                </a>
              ))}
              <a href={`mailto:${office.email}`}>{office.email}</a>
              <span>{office.hours}</span>
              {office.hoursAlt ? <span>{office.hoursAlt}</span> : null}
              <span>{office.closed}</span>
            </div>
          </article>
        </section>

        <section className="news" id="noticias">
          <div className="news-head">
            <div>
              <p className="kicker">Actualidad</p>
              <h2 className="display">Noticias</h2>
            </div>
            <a className="btn btn-line" href={contact.news} target="_blank" rel="noreferrer">
              Más noticias
            </a>
          </div>
          <div className="news-grid">
            {news.map((item) => (
              <a key={item.href} className="news-card" href={item.href} target="_blank" rel="noreferrer">
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <div style={{ width: 'min(900px, 100%)', margin: '0 auto' }}>
            <p className="kicker">FAQ</p>
            <h2 className="display">Preguntas frecuentes</h2>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <article key={item.q} className="faq-item">
                <button type="button" aria-expanded={faqOpen === index} onClick={() => setFaqOpen(faqOpen === index ? -1 : index)}>
                  {item.q}
                  <span>{faqOpen === index ? '–' : '+'}</span>
                </button>
                {faqOpen === index ? <p>{item.a}</p> : null}
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contacto">
          <div className="contact-inner">
            <div>
              <p className="kicker">¿Tienes alguna duda?</p>
              <h2 className="display">Cuéntanos qué hay que proteger</h2>
              <p className="lead">
                Escríbenos y un mediador te llama. Si es urgente, los teléfonos de emergencia están activos.
              </p>
              <div className="contact-points">
                <a href={contact.phoneHref}>
                  <small>Teléfono</small>
                  <strong>{contact.phone}</strong>
                </a>
                <a href={`tel:${contact.phoneAlt.replace(/\s/g, '')}`}>
                  <small>Otra línea</small>
                  <strong>{contact.phoneAlt}</strong>
                </a>
                <a href={`mailto:${contact.email}`}>
                  <small>Email</small>
                  <strong>{contact.email}</strong>
                </a>
                <div>
                  <small>Emergencias</small>
                  <strong>
                    {contact.emergencies.map((item) => (
                      <a key={item.href} href={item.href} style={{ marginRight: '0.8rem' }}>
                        {item.label}
                      </a>
                    ))}
                  </strong>
                </div>
              </div>
            </div>
            <form onSubmit={onSubmit}>
              <div className="row2">
                <input name="name" required placeholder="Nombre" />
                <input name="phone" required placeholder="Teléfono" />
              </div>
              <input name="email" type="email" required placeholder="Email" />
              <select name="product" defaultValue="Coche">
                {flatProducts.map((item) => (
                  <option key={item.href}>{item.title}</option>
                ))}
              </select>
              <textarea name="message" placeholder="Qué necesitas cubrir" />
              <label className="check">
                <input type="checkbox" required />
                <span>
                  He leído y acepto la{' '}
                  <a href={contact.privacy} target="_blank" rel="noreferrer">
                    política de privacidad
                  </a>
                  .
                </span>
              </label>
              <button className="btn btn-blue" type="submit">
                {sent ? 'Abriendo tu correo' : 'Enviar consulta'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#inicio">
              <img src="/assets/logo.png" alt="" />
              <span>COHEBU</span>
            </a>
            <p>COHEBU Mediadores de Seguros S.L.U. Correduría en Cádiz y Sevilla.</p>
            <p>Miembros de {members.join(', ')}.</p>
          </div>
          <div>
            <h3>Seguros</h3>
            <a href="https://cohebu.com/seguros-de-coche/" target="_blank" rel="noreferrer">Coche</a>
            <a href="https://cohebu.com/seguros-de-moto/" target="_blank" rel="noreferrer">Moto</a>
            <a href="https://cohebu.com/seguros-de-hogar/" target="_blank" rel="noreferrer">Hogar</a>
            <a href="https://cohebu.com/seguros-de-salud/" target="_blank" rel="noreferrer">Salud</a>
            <a href="https://cohebu.com/seguro-de-vida/" target="_blank" rel="noreferrer">Vida</a>
            <a href="#catalogo">Ver todos</a>
          </div>
          <div>
            <h3>Información</h3>
            <a href={contact.about} target="_blank" rel="noreferrer">Quiénes somos</a>
            <a href={contact.clients} target="_blank" rel="noreferrer">Área de clientes</a>
            <a href="#companias" onClick={() => setMenu(false)}>Compañías</a>
            <a href={contact.docs} target="_blank" rel="noreferrer">Documentos</a>
            <a href={contact.news} target="_blank" rel="noreferrer">Noticias</a>
            <a href={contact.dictionary} target="_blank" rel="noreferrer">Diccionario</a>
            <a href={contact.faq} target="_blank" rel="noreferrer">FAQ</a>
          </div>
          <div>
            <h3>Contacto</h3>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={`tel:${contact.phoneAlt.replace(/\s/g, '')}`}>{contact.phoneAlt}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.pay} target="_blank" rel="noreferrer">Pago online</a>
            <a href={contact.collaborate} target="_blank" rel="noreferrer">Colaborar</a>
            {socials.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} COHEBU Mediadores de Seguros S.L.U.</span>
          <nav>
            <a href={contact.legal} target="_blank" rel="noreferrer">Aviso legal</a>
            <a href={contact.privacy} target="_blank" rel="noreferrer">Privacidad</a>
            <a href={contact.cookies} target="_blank" rel="noreferrer">Cookies</a>
            <a href={contact.transparency} target="_blank" rel="noreferrer">Transparencia</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

function SceneCopy({ scene }: { scene: (typeof scenes)[number] }) {
  return (
    <div>
      <p className="stage-index">{scene.index}</p>
      <p className="kicker">{scene.group}</p>
      <div className="stage-copy">
        <h2 className="display">{scene.title}</h2>
        <p className="line">{scene.line}</p>
        <p className="text">{scene.text}</p>
        <div className="facts">
          {scene.facts.map((fact) => (
            <span key={fact}>{fact}</span>
          ))}
        </div>
        <a className="btn btn-light" href={scene.href} target="_blank" rel="noreferrer">
          Ver ficha
        </a>
      </div>
    </div>
  )
}
