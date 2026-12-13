import Link from "next/link";

const sections = [
  ["DIO SOLUCIONES","Guías prácticas para resolver trámites y problemas cotidianos.","/soluciones"],
  ["DIO ACTUALIDAD","Información y novedades explicadas con claridad.","/actualidad"],
  ["DIO ACADEMY","Aprendizaje, formación y recursos educativos.","/academy"],
  ["DIO TOOLS","Herramientas útiles para el día a día.","/tools"],
  ["DIO AI","Tecnología e inteligencia artificial.","/ai"]
];

export default function Home() {
  return <main>
    <header className="top"><Link className="brand" href="/">DIO<span>PEDIA</span></Link><nav><a href="#explorar">Explorar</a><a href="#sobre">Sobre DIOPEDIA</a><Link href="/admin">Administración</Link></nav></header>
    <section className="hero">
      <div className="eyebrow">CONOCIMIENTO ABIERTO · SOLUCIONES REALES</div>
      <h1>Aprende. Resuelve.<br/><em>Avanza.</em></h1>
      <p>Un espacio para encontrar respuestas útiles, aprender cosas nuevas y compartir conocimiento.</p>
      <form className="search" action="/buscar"><input name="q" placeholder="¿Qué necesitas saber hoy?" aria-label="Buscar"/><button>Buscar</button></form>
      <div className="langs">ESPAÑOL <span>·</span> ENGLISH</div>
    </section>
    <section id="explorar" className="section"><div className="sectionhead"><div><div className="eyebrow">UN UNIVERSO DE CONOCIMIENTO</div><h2>Explora DIOPEDIA</h2></div><p>Información organizada para ayudarte a encontrar lo que buscas.</p></div>
      <div className="cards">{sections.map(([title,desc,href])=><Link className="tile" href={href} key={title}><div className="tilemark">D.</div><h3>{title}</h3><p>{desc}</p><span className="more">Explorar ↗</span></Link>)}</div>
    </section>
    <section id="sobre" className="about"><div className="eyebrow">NUESTRO PROPÓSITO</div><h2>El conocimiento es más valioso cuando se comparte.</h2><p>DIOPEDIA reúne explicaciones, guías y recursos para que cualquier persona pueda aprender y encontrar soluciones.</p></section>
    <footer><b>DIOPEDIA</b><span>Conocimiento que conecta al mundo.</span><small>© {new Date().getFullYear()} DIOPEDIA</small></footer>
  </main>;
}
