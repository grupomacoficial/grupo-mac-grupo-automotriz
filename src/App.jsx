

import { useEffect, useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useLocation,
  Navigate
} from 'react-router-dom'

import './App.css'
import './final.css'

/* =====================================================
   CONFIGURACIÓN GENERAL
===================================================== */

// BASE obtiene automáticamente la dirección configurada en Vite.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

const FOTOS = [1, 2, 3, 4, 5, 6]
const VIDEOS = [1, 2, 3, 4, 5, 6]

const RESPALDO =
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90'

const MAPA_GRUPO =
  'https://www.google.com/maps/d/embed?mid=1hy3a73Pi_vJ8G9Iw3PHhhw1_acgZLoQ&ehbc=2E312F'

const MAPA_COMPLETO =
  'https://www.google.com/maps/d/viewer?mid=1hy3a73Pi_vJ8G9Iw3PHhhw1_acgZLoQ'

/* =====================================================
   IDIOMAS
===================================================== */

const TEXTOS = {
  es: {
    inicio: 'INICIO',
    nosotros: 'NOSOTROS',
    videos: 'VIDEOS',
    empresas: 'EMPRESAS',
    contacto: 'CONTACTO',
    etiqueta: 'GRUPO AUTOMOTRIZ · MÉXICO',
    heroTitulo: 'MOVEMOS EL PRESENTE.',
    heroSubtitulo: 'IMPULSAMOS EL FUTURO.',
    heroTexto: 'Una misma visión. Soluciones automotrices que impulsan el camino.',
    conocer: 'CONOCE NUESTRO GRUPO',
    identidad: '01 / NUESTRA IDENTIDAD',
    familia: 'UNA SOLA FAMILIA.',
    vision: 'UNA GRAN VISIÓN.',
    nosotros1: 'GRUPO MAC reúne diferentes unidades de negocio del sector automotriz bajo una misma visión: ofrecer soluciones, calidad y confianza.',
    nosotros2: 'Trabajamos para impulsar el crecimiento, fortalecer relaciones y brindar atención a cada uno de nuestros clientes.',
    videosTitulo: 'GRUPO MAC EN ACCIÓN',
    grupoTitulo: 'NUESTRAS EMPRESAS',
    grupoTexto: 'Conoce las unidades que forman parte de GRUPO MAC.',
    explorar: 'EXPLORAR EMPRESA',
    llamada: 'EL CAMINO NOS UNE.',
    llamadaTexto: 'Conoce más sobre nuestro grupo y nuestras empresas.',
    contactanos: 'CONTÁCTANOS',
    ubicaciones: 'UBICACIONES / GRUPO MAC',
    mapaTitulo: 'ENCUENTRA NUESTRAS EMPRESAS',
    mapaTexto: 'Encuentra nuestras ubicaciones en Tuxpan, Veracruz.',
    mapaBoton: 'ABRIR MAPA COMPLETO',
    contactoTitulo: 'CONTACTA A NUESTRAS EMPRESAS',
    visitar: 'VISITAR TIENDA',
    volver: 'VOLVER A GRUPO MAC',
    videosEmpresa: 'NUESTROS VIDEOS',
    quienes: 'QUIÉNES SOMOS',
    ofertas: 'NUESTRAS OFERTAS',
    direccion: 'Dirección:',
    horario: 'Horario:',
    redes: 'SÍGUENOS Y CONTÁCTANOS',
    pie: 'UNA SOLA FAMILIA, UN SOLO GRUPO.',
    derechos: 'TODOS LOS DERECHOS RESERVADOS.',
    accesibilidad: 'ACCESIBILIDAD',
    personaliza: 'Personaliza tu experiencia en Grupo MAC.',
    tamano: 'Tamaño de texto',
    contraste: 'Contraste visual',
    activarContraste: 'Activar alto contraste',
    desactivarContraste: 'Desactivar alto contraste',
    paleta: 'Paleta adaptada',
    seleccionar: 'Selecciona una opción',
    lectura: 'Lectura',
    activarLectura: 'Activar vista de lectura',
    desactivarLectura: 'Desactivar vista de lectura',
    leer: '🔊 Leer página en voz alta',
    restablecer: 'RESTABLECER OPCIONES',
    normal: 'Normal',
    protanopia: 'Protanopia',
    deuteranopia: 'Deuteranopia',
    tritanopia: 'Tritanopia',
    unaEmpresa: 'UNA EMPRESA DE GRUPO MAC',
    error: 'Error al cargar los datos de GRUPO MAC.',
    revisar: 'Revisa el archivo datos/empresas.json.',
    cargando: 'CARGANDO GRUPO MAC...',
    contador: 'EMPRESAS'
  },

  en: {
    inicio: 'HOME',
    nosotros: 'ABOUT US',
    videos: 'VIDEOS',
    empresas: 'OUR COMPANIES',
    contacto: 'CONTACT',
    etiqueta: 'AUTOMOTIVE GROUP · MEXICO',
    heroTitulo: 'MOVING THE PRESENT.',
    heroSubtitulo: 'DRIVING THE FUTURE.',
    heroTexto: 'One vision. Automotive solutions that move you forward.',
    conocer: 'DISCOVER OUR GROUP',
    identidad: '01 / OUR IDENTITY',
    familia: 'ONE FAMILY.',
    vision: 'ONE GREAT VISION.',
    nosotros1: 'GRUPO MAC brings together different automotive businesses under one vision: providing solutions, quality and trust.',
    nosotros2: 'We work to drive growth, strengthen relationships and provide excellent service to every customer.',
    videosTitulo: 'GRUPO MAC IN ACTION',
    grupoTitulo: 'OUR COMPANIES',
    grupoTexto: 'Meet the businesses that are part of GRUPO MAC.',
    explorar: 'EXPLORE COMPANY',
    llamada: 'THE ROAD CONNECTS US.',
    llamadaTexto: 'Learn more about our group and our companies.',
    contactanos: 'CONTACT US',
    ubicaciones: 'LOCATIONS / GRUPO MAC',
    mapaTitulo: 'FIND OUR COMPANIES',
    mapaTexto: 'Find our locations in Tuxpan, Veracruz.',
    mapaBoton: 'OPEN FULL MAP',
    contactoTitulo: 'CONTACT OUR COMPANIES',
    visitar: 'VISIT COMPANY',
    volver: 'BACK TO GRUPO MAC',
    videosEmpresa: 'OUR VIDEOS',
    quienes: 'WHO WE ARE',
    ofertas: 'OUR OFFERS',
    direccion: 'Address:',
    horario: 'Business hours:',
    redes: 'FOLLOW US AND GET IN TOUCH',
    pie: 'ONE FAMILY, ONE GROUP.',
    derechos: 'ALL RIGHTS RESERVED.',
    accesibilidad: 'ACCESSIBILITY',
    personaliza: 'Customize your Grupo MAC experience.',
    tamano: 'Text size',
    contraste: 'Visual contrast',
    activarContraste: 'Enable high contrast',
    desactivarContraste: 'Disable high contrast',
    paleta: 'Color vision palette',
    seleccionar: 'Select an option',
    lectura: 'Reading',
    activarLectura: 'Enable reading mode',
    desactivarLectura: 'Disable reading mode',
    leer: '🔊 Read page aloud',
    restablecer: 'RESET OPTIONS',
    normal: 'Normal',
    protanopia: 'Protanopia',
    deuteranopia: 'Deuteranopia',
    tritanopia: 'Tritanopia',
    unaEmpresa: 'A GRUPO MAC COMPANY',
    error: 'Error loading GRUPO MAC information.',
    revisar: 'Check the datos/empresas.json file.',
    cargando: 'LOADING GRUPO MAC...',
    contador: 'COMPANIES'
  }
}

const QUIENES = {
  rodatires:
    'En Roda Tires creemos que la seguridad empieza por tus llantas. Te ayudamos a rodar con confianza, con cambio de llantas, refacciones y mecánica para tu vehículo.',

  'llantas-mac':
    'Llantas Grupo Mac lleva el nombre de nuestra familia. Cuidamos cada detalle para darte una atención clara y un servicio en el que puedas confiar.',

  multillantas:
    'Multillantas es el lugar para resolver en una sola visita: llantas, refacciones, afinaciones y mecánica general para seguir tu camino.',

  'centro-camionero':
    'Centro Camionero está pensado para quienes mueven la carga. Atendemos camiones con cambio de llantas, refacciones y mecánica para que tu unidad vuelva a la ruta.',

  'llantas-uv':
    'En Llantas UV queremos que salgas tranquilo a la calle. Revisamos tus llantas y tu vehículo para que cada viaje sea más seguro.',

  'llantas-refacciones':
    'Llantas y Refacciones reúne las piezas y el servicio que tu vehículo necesita, desde un cambio de llanta hasta una afinación mayor.',

  'autorre-fa-hm':
    'Autorrefa HM es tu apoyo en aceites, pilas y refacciones. Te orientamos para elegir lo que le queda a tu vehículo.'
}

/* =====================================================
   RUTAS Y ARCHIVOS
===================================================== */

const carpetaDe = empresa =>
  `${BASE}/empresas/${String(empresa.carpeta).trim()}`

const logoDe = empresa =>
  `${carpetaDe(empresa)}/logo.png`

const CONTACTO = {
  id: 'contacto',
  carpeta: 'contacto',
  nombre: 'CONTACTO',
  tipo: 'contacto',
  frase: 'Nuestras empresas están para atenderte.'
}

/* =====================================================
   FONDOS
===================================================== */

const fondo = ruta => ({
  backgroundImage: `
    linear-gradient(
      90deg,
      var(--velo, rgba(0,0,0,.95)),
      rgba(0,0,0,.35)
    ),
    url('${ruta}'),
    url('${RESPALDO}')
  `,
  backgroundSize: 'cover',
  backgroundPosition: 'center'
})

const ocultar = e => {
  e.currentTarget.style.display = 'none'
}

/* =====================================================
   APLICACIÓN PRINCIPAL
===================================================== */

function App() {
  const [grupo, setGrupo] = useState(null)
  const [error, setError] = useState(false)
  const [idioma, setIdioma] = useState('es')

  const t = TEXTOS[idioma]

  useEffect(() => {
    fetch(`${BASE}/datos/empresas.json`)
      .then(res => {
        if (!res.ok) {
          throw new Error('No se pudieron cargar los datos')
        }
        return res.json()
      })
      .then(setGrupo)
      .catch(() => setError(true))
  }, [])

  useEffect(() => {
    document.documentElement.lang = idioma
  }, [idioma])

  if (error) {
    return (
      <main className="error-carga">
        <h2>{t.error}</h2>
        <p>{t.revisar}</p>
      </main>
    )
  }

  if (!grupo) {
    return <div className="cargando">{t.cargando}</div>
  }

  return (
    <BrowserRouter basename={BASE}>
      <Accesibilidad idioma={idioma} />

      <Routes>
        <Route
          path="/"
          element={
            <Inicio
              grupo={grupo}
              idioma={idioma}
              cambiarIdioma={() =>
                setIdioma(v => v === 'es' ? 'en' : 'es')
              }
            />
          }
        />

        <Route
          path="/:empresaId"
          element={
            <Empresa
              grupo={grupo}
              idioma={idioma}
              cambiarIdioma={() =>
                setIdioma(v => v === 'es' ? 'en' : 'es')
              }
            />
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

/* =====================================================
   ACCESIBILIDAD
===================================================== */

function Accesibilidad({ idioma }) {
  const t = TEXTOS[idioma]

  const [tamano, setTamano] = useState(100)
  const [contraste, setContraste] = useState(false)
  const [lectura, setLectura] = useState(false)
  const [paleta, setPaleta] = useState('normal')
  const [abierto, setAbierto] = useState(false)

  useEffect(() => {
    const html = document.documentElement

    html.style.setProperty('--texto-escalado', `${tamano}%`)
    html.dataset.vision = paleta
    html.classList.toggle('alto-contraste', contraste)
    html.classList.toggle('modo-lectura', lectura)
  }, [tamano, contraste, lectura, paleta])

  useEffect(() => {
    return () => window.speechSynthesis?.cancel()
  }, [])

  const leerPagina = () => {
    if (!('speechSynthesis' in window)) {
      alert('Tu navegador no admite lectura en voz alta.')
      return
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel()
      return
    }

    const contenido = document.querySelector('main')?.innerText
    if (!contenido) return

    const voz = new SpeechSynthesisUtterance(contenido)
    voz.lang = idioma === 'es' ? 'es-MX' : 'en-US'
    voz.rate = 0.95
    voz.pitch = 1

    window.speechSynthesis.speak(voz)
  }

  const restablecer = () => {
    setTamano(100)
    setContraste(false)
    setLectura(false)
    setPaleta('normal')
    window.speechSynthesis?.cancel()
  }

  return (
    <div className="accesibilidad">
      <button
        className="accesibilidad-toggle"
        onClick={() => setAbierto(v => !v)}
        aria-expanded={abierto}
        aria-controls="panel-accesibilidad"
        aria-label={t.accesibilidad}
        title={t.accesibilidad}
      >
        ♿
      </button>

      {abierto && (
        <section
          id="panel-accesibilidad"
          className="accesibilidad-panel"
          aria-label={t.accesibilidad}
        >
          <div className="accesibilidad-cabecera">
            <h3>{t.accesibilidad}</h3>

            <button
              onClick={() => setAbierto(false)}
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>

          <p>{t.personaliza}</p>

          <div className="accesibilidad-grupo">
            <strong>{t.tamano}</strong>

            <div className="accesibilidad-fila">
              <button
                onClick={() => setTamano(v => Math.max(80, v - 10))}
                aria-label="Reducir texto"
              >
                A-
              </button>

              <span>{tamano}%</span>

              <button
                onClick={() => setTamano(v => Math.min(150, v + 10))}
                aria-label="Aumentar texto"
              >
                A+
              </button>
            </div>
          </div>

          <div className="accesibilidad-grupo">
            <strong>{t.contraste}</strong>

            <button
              className="accesibilidad-opcion"
              onClick={() => setContraste(v => !v)}
              aria-pressed={contraste}
            >
              {contraste ? t.desactivarContraste : t.activarContraste}
            </button>
          </div>

          <div className="accesibilidad-grupo">
            <strong>{t.paleta}</strong>

            <label htmlFor="paleta-vision">{t.seleccionar}</label>

            <select
              id="paleta-vision"
              value={paleta}
              onChange={e => setPaleta(e.target.value)}
            >
              <option value="normal">{t.normal}</option>
              <option value="protanopia">{t.protanopia}</option>
              <option value="deuteranopia">{t.deuteranopia}</option>
              <option value="tritanopia">{t.tritanopia}</option>
            </select>
          </div>

          <div className="accesibilidad-grupo">
            <strong>{t.lectura}</strong>

            <button
              className="accesibilidad-opcion"
              onClick={() => setLectura(v => !v)}
              aria-pressed={lectura}
            >
              {lectura ? t.desactivarLectura : t.activarLectura}
            </button>

            <button
              className="accesibilidad-opcion"
              onClick={leerPagina}
            >
              {t.leer}
            </button>
          </div>

          <button
            className="accesibilidad-reset"
            onClick={restablecer}
          >
            {t.restablecer}
          </button>
        </section>
      )}
    </div>
  )
}

/* =====================================================
   LOGO PRINCIPAL
===================================================== */

function Logo() {
  return (
    <Link
      to="/"
      className="logo"
      aria-label="Regresar al inicio de Grupo MAC"
    >
      <img
        src={`${BASE}/img/logo.png`}
        alt="Grupo MAC, Grupo Automotriz"
        className="logo-img"
      />
    </Link>
  )
}

/* =====================================================
   NAVEGACIÓN
===================================================== */

function Navegacion({ idioma, cambiarIdioma }) {
  const t = TEXTOS[idioma]

  return (
    <nav className="navegacion" aria-label="Navegación principal">
      <Logo />

      <div className="menu">
        <Link to="/#inicio">{t.inicio}</Link>
        <Link to="/#nosotros">{t.nosotros}</Link>
        <Link to="/#videos">{t.videos}</Link>
        <Link to="/#empresas">{t.empresas}</Link>
        <Link to="/contacto">{t.contacto}</Link>

        <button
          type="button"
          className="idioma-boton"
          onClick={cambiarIdioma}
          aria-label={idioma === 'es' ? 'Switch to English' : 'Cambiar a español'}
          title={idioma === 'es' ? 'Switch to English' : 'Cambiar a español'}
        >
          {idioma === 'es' ? 'ES / EN' : 'EN / ES'}
        </button>
      </div>
    </nav>
  )
}

/* =====================================================
   VIDEOS
===================================================== */

function Videos({ carpeta }) {
  return (
    <div className="videos">
      {VIDEOS.map(n => (
        <div className="video-caja" key={n}>
          <span>video{n}.mp4</span>

          <video
            src={`${carpeta}/video${n}.mp4`}
            controls
            preload="metadata"
            playsInline
            aria-label={`Video ${n}`}
            onError={ocultar}
          />
        </div>
      ))}
    </div>
  )
}

/* =====================================================
   REDES SOCIALES Y WHATSAPP
===================================================== */

function RedesSociales({ empresa, idioma }) {
  const t = TEXTOS[idioma]

  const numero = String(empresa.whatsapp || '').replace(/\D/g, '')

  const whatsappLink = numero
    ? `https://wa.me/${numero}?text=${encodeURIComponent(
        idioma === 'es'
          ? `Hola, me comunico con ${empresa.nombre}. Me gustaría recibir información.`
          : `Hello, I am contacting ${empresa.nombre}. I would like more information.`
      )}`
    : ''

  const redes = [
    {
      nombre: 'WhatsApp',
      clase: 'red-whatsapp',
      enlace: whatsappLink
    },
    {
      nombre: 'Facebook',
      clase: 'red-facebook',
      enlace: empresa.redes?.facebook
    },
    {
      nombre: 'Instagram',
      clase: 'red-instagram',
      enlace: empresa.redes?.instagram
    },
    {
      nombre: 'TikTok',
      clase: 'red-tiktok',
      enlace: empresa.redes?.tiktok
    }
  ].filter(red => red.enlace)

  if (redes.length === 0) return null

  return (
    <div className="redes-sociales">
      <span>{t.redes}</span>

      <div className="redes-botones">
        {redes.map(red => (
          <a
            key={red.nombre}
            href={red.enlace}
            className={`red-social ${red.clase}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${red.nombre} de ${empresa.nombre}`}
          >
            {red.nombre}
            <span aria-hidden="true"> ↗</span>
          </a>
        ))}
      </div>
    </div>
  )
}

/* =====================================================
   MAPA GENERAL DE GRUPO MAC
===================================================== */

function MapaGrupo({ idioma }) {
  const t = TEXTOS[idioma]

  return (
    <section
      className="mapa-grupo"
      aria-labelledby="titulo-mapa"
    >
      <div className="mapa-encabezado">
        <span>{t.ubicaciones}</span>

        <h2 id="titulo-mapa">
          {t.mapaTitulo}
        </h2>

        <p>{t.mapaTexto}</p>
      </div>

      <div className="mapa-contenedor">
        <iframe
          src={MAPA_GRUPO}
          title="Mapa interactivo de las empresas de Grupo MAC"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <a
        href={MAPA_COMPLETO}
        target="_blank"
        rel="noopener noreferrer"
        className="boton-principal mapa-boton"
      >
        {t.mapaBoton} ↗
      </a>
    </section>
  )
}

/* =====================================================
   PÁGINA DE INICIO
===================================================== */

function Inicio({ grupo, idioma, cambiarIdioma }) {
  const t = TEXTOS[idioma]

  const empresas = grupo.secciones.filter(
    e => e.activo && e.tipo === 'empresa'
  )

  const { hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({
        behavior: 'smooth'
      })
    } else {
      window.scrollTo(0, 0)
    }
  }, [hash, key])

  return (
    <main>
      <Navegacion idioma={idioma} cambiarIdioma={cambiarIdioma} />

      <section
        className="hero"
        id="inicio"
        style={fondo(`${BASE}/img/portada.jpg`)}
      >
        <div className="hero-contenido">
          <span className="etiqueta">{t.etiqueta}</span>

          <h1>
            {t.heroTitulo}
            <span>{t.heroSubtitulo}</span>
          </h1>

          <p>{t.heroTexto}</p>

          <Link to="/#empresas" className="boton-principal">
            {t.conocer} <span>→</span>
          </Link>
        </div>

        <div className="hero-indicador">
          <span>01</span> / GRUPO MAC
        </div>
      </section>

      <section className="nosotros" id="nosotros">
        <div className="seccion-etiqueta">{t.identidad}</div>

        <div className="nosotros-grid">
          <h2>
            {t.familia}
            <span>{t.vision}</span>
          </h2>

          <div>
            <p>{t.nosotros1}</p>
            <p>{t.nosotros2}</p>
          </div>
        </div>
      </section>

      <section className="videos-inicio" id="videos">
        <div className="seccion-etiqueta">02 / {t.videos}</div>

        <div className="titulo-seccion">
          <h2>{t.videosTitulo}</h2>
        </div>

        <Videos carpeta={`${BASE}/img/videos`} />
      </section>

      <section className="empresas" id="empresas">
        <div className="seccion-etiqueta">03 / {t.empresas}</div>

        <div className="titulo-seccion">
          <div>
            <h2>{t.grupoTitulo}</h2>
            <p>{t.grupoTexto}</p>
          </div>

          <span className="contador">
            {empresas.length} {t.contador}
          </span>
        </div>

        <div className="empresas-grid">
          {empresas.map((empresa, index) => (
            <Link
              to={`/${empresa.carpeta}`}
              className="empresa-card"
              key={empresa.id}
            >
              <div className="card-numero">
                {String(index + 1).padStart(2, '0')}
              </div>

              <img
                src={logoDe(empresa)}
                alt={`Logo de ${empresa.nombre}`}
                className="card-logo"
                onError={ocultar}
              />

              <div className="card-contenido">
                <span>GRUPO MAC / AUTOMOTRIZ</span>

                <h3>{empresa.nombre}</h3>

                <p className="card-frase">
                  {empresa.frase}
                </p>

                <div className="card-link">
                  {t.explorar} <span>↗</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="llamada">
        <span>GRUPO MAC · GRUPO AUTOMOTRIZ</span>

        <h2>{t.llamada}</h2>

        <p>{t.llamadaTexto}</p>

        <Link to="/contacto" className="boton-principal">
          {t.contactanos} →
        </Link>
      </section>

      <footer id="contacto">
        <Logo />

        <p>{t.pie}</p>

        <span>
          © {new Date().getFullYear()} GRUPO MAC.
          {t.derechos}
        </span>
      </footer>
    </main>
  )
}

/* =====================================================
   PÁGINAS DE EMPRESAS Y CONTACTO
===================================================== */

function Empresa({ grupo, idioma, cambiarIdioma }) {
  const t = TEXTOS[idioma]
  const { empresaId } = useParams()

  const empresa =
    grupo.secciones.find(
      e =>
        e.activo &&
        String(e.carpeta).toLowerCase() === empresaId.toLowerCase()
    ) ||
    (empresaId.toLowerCase() === 'contacto' ? CONTACTO : null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [empresaId])

  if (!empresa) {
    return <Navigate to="/" replace />
  }

  const ruta = carpetaDe(empresa)

  const numero = String(empresa.whatsapp || '').replace(/\D/g, '')

  const whatsapp = n =>
    numero &&
    `https://wa.me/${numero}?text=${encodeURIComponent(
      idioma === 'es'
        ? `Hola, me interesa la oferta ${n} de ${empresa.nombre}`
        : `Hello, I am interested in offer ${n} from ${empresa.nombre}`
    )}`

  return (
    <main
      key={empresa.id}
      className={`tienda tema-${empresa.carpeta}`}
    >
      <Navegacion idioma={idioma} cambiarIdioma={cambiarIdioma} />

      <section
        className="empresa-hero"
        style={fondo(`${ruta}/portada.jpg`)}
      >
        <img
          src={logoDe(empresa)}
          alt={`Logo de ${empresa.nombre}`}
          className="empresa-logo"
          onError={ocultar}
        />

        <span className="etiqueta">{t.unaEmpresa}</span>

        <h1>{empresa.nombre}</h1>

        <p>{empresa.frase || 'GRUPO AUTOMOTRIZ'}</p>

        <Link to="/" className="boton-principal">
          ← {t.volver}
        </Link>
      </section>

      {empresa.tipo === 'empresa' ? (
        <>
          <section className="empresa-informacion seccion-videos">
            <h2>{t.videosEmpresa}</h2>
            <Videos carpeta={`${ruta}/videos`} />
          </section>

          <section className="empresa-informacion seccion-quienes">
            <h2>{t.quienes}</h2>

            <p>
              {QUIENES[empresa.carpeta] ||
                empresa.quienes ||
                empresa.frase}
            </p>
          </section>

          <section className="empresa-informacion">
            <h2>{t.ofertas}</h2>

            <div className="fotos-ofertas">
              {FOTOS.map(n => {
                const enlace = whatsapp(n)

                return (
                  <div className="oferta-item" key={n}>
                    <div className="foto-caja">
                      <span>foto{n}.jpg</span>

                      <img
                        src={`${ruta}/fotos/foto${n}.jpg`}
                        alt={`Oferta ${n} de ${empresa.nombre}`}
                        loading="lazy"
                        onError={ocultar}
                      />
                    </div>

                    {enlace && (
                      <a
                        className="boton-logo"
                        href={enlace}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Consultar oferta ${n} por WhatsApp`}
                      >
                        <img
                          src={logoDe(empresa)}
                          alt=""
                          onError={ocultar}
                        />

                        <small>WhatsApp</small>
                      </a>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="visitanos">
              {empresa.direccion && (
                <p>
                  {t.direccion} {empresa.direccion}
                </p>
              )}

              {empresa.horario && (
                <p>
                  {t.horario} {empresa.horario}
                </p>
              )}
            </div>
          </section>
        </>
      ) : (
        <>
          <MapaGrupo idioma={idioma} />

          <section className="empresa-informacion">
            <h2>{t.contactoTitulo}</h2>

            <div className="fotos-ofertas">
              {grupo.secciones
                .filter(e => e.activo && e.tipo === 'empresa')
                .map(e => (
                  <div className="contacto-tienda" key={e.id}>
                    <img
                      src={logoDe(e)}
                      alt={`Logo de ${e.nombre}`}
                      className="card-logo"
                      onError={ocultar}
                    />

                    <h3>{e.nombre}</h3>

                    <p>{e.frase}</p>

                    {e.direccion && (
                      <p>
                        <strong>{t.direccion}</strong> {e.direccion}
                      </p>
                    )}

                    {e.horario && (
                      <p>
                        <strong>{t.horario}</strong> {e.horario}
                      </p>
                    )}

                    <Link
                      to={`/${e.carpeta}`}
                      className="boton-principal"
                    >
                      {t.visitar} →
                    </Link>

                    <RedesSociales empresa={e} idioma={idioma} />
                  </div>
                ))}
            </div>
          </section>
        </>
      )}

      <footer className="footer-tienda">
        {empresa.tipo === 'empresa' ? (
          <>
            <img
              src={logoDe(empresa)}
              alt={`Logo de ${empresa.nombre}`}
              className="footer-logo"
              onError={ocultar}
            />

            <h3>{empresa.nombre}</h3>

            <RedesSociales empresa={empresa} idioma={idioma} />

            {empresa.direccion && (
              <p>{t.direccion} {empresa.direccion}</p>
            )}

            {empresa.horario && (
              <p>{t.horario} {empresa.horario}</p>
            )}

            <Link to="/" className="footer-regresar">
              ← {t.volver}
            </Link>
          </>
        ) : (
          <>
            <Logo />
            <p>{t.pie}</p>
          </>
        )}

        <span>
          © {new Date().getFullYear()} GRUPO MAC.
          {t.derechos}
        </span>
      </footer>
    </main>
  )
}

/* =====================================================
   EXPORTACIÓN
===================================================== */

export default App
