const production = [
  { title: "Forarbeid", detail: "Planlegging, koordinering og logistikk. Kontrakter og forhandlinger før opptak." },
  { title: "Gjennomføring", detail: "Koordinering og praktisk drift mens produksjonen pågår." },
  { title: "Etterarbeid", detail: "Produsentoppfølging fra opptak til ferdig leveranse." },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#hovedinnhold">Hopp til hovedinnhold</a>
      <header className="header">
        <div className="wrap bar">
          <a className="brand" href="#topp">Ratneswaran Media</a>
          <nav aria-label="Hovedmeny">
            <a href="#produksjon">Produksjon</a><a href="#casting">Casting</a><a href="#utvikling">Utvikling</a>
          </nav>
        </div>
      </header>
      <main id="hovedinnhold" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="intro">
              <p className="kicker">Første nettsideskisse</p>
              <h1 id="hero-title">Produsent for film og video</h1>
              <p>Jeg er Sabarisan Ratneswaran. Jeg kan følge en produksjon fra forarbeid til etterarbeid, eller bidra i den delen av jobben der dere trenger en produsent.</p>
              <a className="jump" href="#produksjon">Se hva jeg kan bidra med <span aria-hidden="true">↘</span></a>
            </div>
            <figure className="frame">
              <div className="frame-inner"><span>Plass til et godkjent klipp eller stillbilde</span></div>
              <figcaption>Eksempel på plassering i skissen. Ingen video er lagt inn.</figcaption>
            </figure>
          </div>
        </section>
        <div className="wrap body">
          <section className="production" id="produksjon" aria-labelledby="production-title">
            <div className="section-lead">
              <p className="kicker">Hovedområdet</p>
              <h2 id="production-title">Produksjon</h2>
              <p>Produsentarbeid med vekt på koordinering, logistikk og drift.</p>
            </div>
            <dl className="phases">
              {production.map(({ title, detail }) => (
                <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </section>
          <section className="feature" id="casting" aria-labelledby="casting-title">
            <h2 id="casting-title">Casting</h2>
            <p>Casting til film- og TV-produksjoner, enten som eget oppdrag eller som del av produsentrollen.</p>
          </section>
          <section className="feature" id="utvikling" aria-labelledby="development-title">
            <h2 id="development-title">Utvikling</h2>
            <p>Ledelse av utviklingsteam og arbeid med støttesøknader for prosjekter under utvikling.</p>
          </section>
          <section className="experience" aria-labelledby="experience-title">
            <h2 id="experience-title">Produksjonserfaring</h2>
            <p>Jeg har jobbet mest med reality, blant annet konkurransereality og gameshow. Jeg har også erfaring fra dokumentarfilm, reklame, nyheter, sport og liveshow, og arbeider fortsatt innenfor disse formatene.</p>
          </section>
        </div>
      </main>
      <footer className="wrap footer"><span>Ratneswaran Media</span><span>Uforpliktende skisse · ikke en ferdig nettside</span></footer>
    </>
  );
}
