import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import {
  Search, Shield, Book, Cert, Star,
  Sparkle, Layers, ChevRight, Quote,
} from '../components/icons/index.jsx';
import '../styles/home.css';

/* Placeholder para imágenes aún no disponibles */
function ImgPlaceholder({ label, className }) {
  return <div className={'img-ph ' + (className || '')} aria-hidden="true">{label}</div>;
}


/* ── Hero ──────────────────────────────────────────────── */
function Hero({ t }) {
  return (
    <section className="hero">
      <div className="hero-bg bg-gradient">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <div className="hero-overlay" />

      <div className="hero-in">
        <div className="hero-content">
          <div className="eyebrow">{t('hero.eyebrow')}</div>
          <h1>{t('hero.title')}</h1>
          <p className="lead">{t('hero.lead')}</p>
          <div className="ctas">
            <a href={t('link.aval')} target="_blank" rel="noopener noreferrer" className="btn btn-hero-aval"><Shield size={17} /> {t('hero.cta.primary')}</a>
            <a href={t('link.directorio')} target="_blank" rel="noopener noreferrer" className="btn btn-hero-ghost"><Search size={17} /> {t('hero.cta.secondary')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Quiénes somos ─────────────────────────────────────── */
function About({ t }) {
  return (
    <section className="about">
      <div className="shell about-in">
        <div className="eyebrow">{t('about.eyebrow')}</div>
        <p className="about-text">{t('about.text')}</p>
      </div>
    </section>
  );
}

/* ── ¿Cuál es tu camino? ───────────────────────────────── */
function Paths({ t }) {
  const cards = [
    { k: 'aprender', Icon: Book,   color: 'var(--wha-info)',    urlKey: 'link.formaciones' },
    { k: 'aparecer', Icon: Shield, color: 'var(--wha-success)', urlKey: 'link.aval'        },
    { k: 'buscar',   Icon: Search, color: 'var(--wha-gold)',    urlKey: 'link.directorio'  },
  ];
  return (
    <section className="home-section" id="formaciones">
      <div className="shell">
        <div className="sec-head">
          <div className="eyebrow">{t('paths.eyebrow')}</div>
          <h2>{t('paths.title')}</h2>
          <p>{t('paths.lead')}</p>
        </div>
        <div className="paths">
          {cards.map(({ k, Icon, color, urlKey }) => (
            <a key={k} href={t(urlKey)} target="_blank" rel="noopener noreferrer" className="path" style={{ '--path-accent': color }}>
              <div className="path-ic" style={{ color }}><Icon size={28} /></div>
              <div className="want">{t(`paths.${k}.want`)}</div>
              <h3>{t(`paths.${k}.title`)}</h3>
              <p className="desc">{t(`paths.${k}.desc`)}</p>
              <span className="go">{t(`paths.${k}.cta`)} <ChevRight size={15} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Directorio (muestra) ──────────────────────────────── */
const SAMPLE_PROFILES = [
  {
    name: 'Silvia Casal',
    type: 'Terapeuta avalado',
    track: 'WHA-N5',
    modality: 'Presencial y Online',
    bio: 'Fundadora de Paloma Aromas y Bienestar para el Alma. Profesora universitaria y terapeuta holística con amplia trayectoria.',
    centro: false,
    img: '/terapeutas/silvia-casal.webp',
    url: 'https://directorio.worldholisticalliance.org/perfil/silvia-casal',
  },
  {
    name: 'Ana Maria Rojas Acuña',
    type: 'Terapeuta avalado',
    track: 'WHA-N5',
    modality: 'Presencial y Online',
    bio: 'Hola, soy Ana María, soy de Bogotá, Colombia. Si estás aquí, creo que nuestro encuentro ya estaba pactado.',
    centro: false,
    img: '/terapeutas/ana-maria-rojas-acuna.webp',
    url: 'https://directorio.worldholisticalliance.org/perfil/ana-maria-rojas-acuna',
  },
  {
    name: 'Romina Pereyra',
    type: 'Terapeuta avalado',
    track: null,
    modality: 'Presencial y Online',
    bio: 'Soy Romina Pereyra. Terapeuta holística y canalizadora profesional. Creadora de Kalim Técnicas del Alma.',
    centro: false,
    img: '/terapeutas/romina-pereyra.webp',
    url: 'https://directorio.worldholisticalliance.org/perfil/romina-pereyra',
  },
  {
    name: 'Centro Raíces del Alma',
    type: 'Maestro / Centro avalado',
    track: 'WHA-N5',
    modality: 'Presencial y Online',
    bio: 'Terapeutas con formación acreditada (mínimo 500 horas) en medicina tradicional china, ayurveda y terapias energéticas.',
    centro: true,
    img: 'https://worldholisticalliance.org/wp-content/uploads/2026/07/ChatGPT-Image-8-jul-2026-10_13_08-a.m.jpg',
    url: 'https://directorio.worldholisticalliance.org/perfil/centro-raices-del-alma',
  },
];

function SampleCard({ p, t }) {
  return (
    <a href={p.url} className="mini-card" aria-label={`Ver perfil de ${p.name}`}>
      <div className="mini-body">
        <div className={'mini-av' + (p.centro ? ' sq' : '')}>
          <img src={p.img} alt={p.name} loading="lazy" />
        </div>
        <div className="mini-main">
          <h3>{p.name}</h3>
          <p className="mini-bio">{p.bio}</p>
          <div className="mini-badges">
            <span className="mini-bdg b-tipo"><Sparkle size={12} /> {p.type}</span>
            <span className="mini-bdg b-aval"><Shield size={12} /> {t('dir.badge.aval')}</span>
            {p.track && <span className="mini-bdg b-track"><Layers size={12} /> {p.track}</span>}
            <span className="mini-bdg b-mod"><Layers size={12} /> {p.modality}</span>
          </div>
        </div>
      </div>
    </a>
  );
}

function Directory({ t }) {
  return (
    <section className="home-section sec-alt" id="directorio">
      <div className="shell">
        <div className="sec-head">
          <div className="eyebrow">{t('dir.eyebrow')}</div>
          <h2>{t('dir.title')}</h2>
          <p className="dir-lead">
            {t('dir.lead.1')}
            <br className="dir-lead-break" />
            {' '}{t('dir.lead.2')}
          </p>
        </div>
        <div className="mini-grid">
          {SAMPLE_PROFILES.map((p, i) => <SampleCard key={i} p={p} t={t} />)}
        </div>
        <div className="sec-cta">
          <a href={t('link.directorio')} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Search size={17} /> {t('dir.cta')}</a>
          <a href={t('link.aval')} target="_blank" rel="noopener noreferrer" className="sec-cta-sub">{t('dir.cta.aparecer')}</a>
        </div>
      </div>
    </section>
  );
}

/* ── Aval Terapeuta ────────────────────────────────────── */
function Aval({ t }) {
  const benefits = [
    ['aval.b1.t', 'aval.b1.d', Search],
    ['aval.b2.t', 'aval.b2.d', Cert],
    ['aval.b3.t', 'aval.b3.d', Star],
  ];
  return (
    <section className="home-section" id="aval">
      <div className="shell offer">
        <div className="offer-copy">
          <h2>{t('aval.title')}</h2>
          <p className="offer-lead">{t('aval.lead')}</p>
          <div className="benefits">
            {benefits.map(([tk, dk, Icon], i) => (
              <div key={i} className="benefit">
                <span className="benefit-ic"><Icon size={20} /></span>
                <div><b>{t(tk)}</b><span>{t(dk)}</span></div>
              </div>
            ))}
          </div>
        </div>
        <aside className="offer-card">
          <div className="price-label">{t('aval.price.label')}</div>
          <div className="price"><b>{t('aval.price.value')}</b><span>{t('aval.price.per')}</span></div>
          <div className="price-note">{t('aval.price.note')}</div>
          <a href={t('link.aval')} target="_blank" rel="noopener noreferrer" className="btn btn-primary full"><Shield size={17} /> {t('aval.cta')}</a>
          <div className="offer-seal"><Shield size={15} /> {t('dir.badge.aval')}</div>
        </aside>
      </div>
    </section>
  );
}

/* ── Testimonios ───────────────────────────────────────── */
const TESTIMONIALS = [
  ['test.1.q', 'test.1.n', 'test.1.r', 'test.1.img'],
  ['test.2.q', 'test.2.n', 'test.2.r', 'test.2.img'],
  ['test.3.q', 'test.3.n', 'test.3.r', 'test.3.img'],
];

function Testimonials({ t }) {
  return (
    <section className="home-section sec-alt">
      <div className="shell">
        <div className="sec-head">
          <div className="eyebrow">{t('test.eyebrow')}</div>
          <h2>{t('test.title')}</h2>
        </div>
        <div className="tst-grid">
          {TESTIMONIALS.map(([q, n, r, img], i) => (
            <figure key={i} className="tst">
              <img src={t(img)} alt={t(n)} loading="lazy" className="tst-photo" />
              <span className="tst-q"><Quote size={24} /></span>
              <blockquote>{t(q)}</blockquote>
              <figcaption>
                <b>{t(n)}</b>
                <span>{t(r)}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Formaciones ───────────────────────────────────────── */
function Formaciones({ t }) {
  const items = t('form.items');
  return (
    <section className="home-section" id="formaciones-catalogo">
      <div className="shell">
        <div className="sec-head">
          <div className="eyebrow">{t('form.eyebrow')}</div>
          <h2>{t('form.title')}</h2>
          <p>{t('form.lead')}</p>
        </div>
        <div className="form-grid">
          {items.map(({ name, url, img }, i) => (
            <a key={i} href={url} target="_blank" rel="noopener noreferrer" className="form-card">
              <img src={img} alt={name} loading="lazy" className="form-thumb" />
              <div className="form-info">
                <h3>{name}</h3>
                <span className="form-dur"><Shield size={12} /> {t('form.duration')}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="sec-cta">
          <a href={t('link.formaciones')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Book size={17} /> {t('form.cta')}</a>
        </div>
      </div>
    </section>
  );
}

/* ── Home ──────────────────────────────────────────────── */
export default function Home() {
  const { t } = useLang();

  useEffect(() => { document.title = 'World Holistic Alliance'; }, []);

  return (
    <>
      <Hero t={t} />
      <About t={t} />
      <Paths t={t} />
      <Directory t={t} />
      <Aval t={t} />
      {/* <Testimonials t={t} /> — oculto hasta tener 3 testimonios nuevos de miembros del directorio */}
      <Formaciones t={t} />
    </>
  );
}
