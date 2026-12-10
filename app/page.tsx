const production = [
  { title: "Forarbeid", detail: "Planlegge opptak, koordinere folk og logistikk og følge opp kontrakter og forhandlinger." },
  { title: "Gjennomføring", detail: "Holde oversikt over opptaksdagene, følge opp team og deltakere og håndtere den praktiske driften." },
  { title: "Etterarbeid", detail: "Følge opp fremdrift og koordinere arbeidet fram til ferdig leveranse." },
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#hovedinnhold">Hopp til hovedinnhold</a>
      <header className="wrap header">
        <a className="brand" href="#topp">Ratneswaran Media</a>
        <nav aria-label="Hovedmeny">
          <a href="#produksjon">Produksjon</a>
          <a href="#casting">Casting</a>
          <a href="#utvikling">Utvikling</a>
          <a href="#erfaring">Erfaring</a>
        </nav>
      </header>
      <main className="wrap" id="hovedinnhold" tabIndex={-1}>
        <h1>Produsent for film og video</h1>
        <p>Jeg er Sabarisan Ratneswaran. Jeg jobber først og fremst som produsent og kan følge en produksjon fra forarbeid til etterarbeid. Jeg kan også bidra der produksjonen trenger det.</p>
        <section id="produksjon" aria-labelledby="production-title">
          <h2 id="production-title">Produksjon</h2>
          <p>Jeg kan ta produsentansvar gjennom hele prosjektet eller gå inn i en enkelt fase. Jeg har også erfaring med praktisk produksjonsarbeid i studio og under opptak.</p>
          <dl>
            {production.map(({ title, detail }) => (
              <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
        </section>
        <section id="casting" aria-labelledby="casting-title">
          <h2 id="casting-title">Casting</h2>
          <p>Jeg kan finne og vurdere deltakere og programledere, koordinere castingprosessen og følge opp deltakerne før og under produksjon.</p>
        </section>
        <section id="utvikling" aria-labelledby="development-title">
          <h2 id="development-title">Utvikling</h2>
          <p>Jeg kan lede et utviklingsteam, koordinere arbeidet med et format eller en prosjektidé og bidra med søknader om støtte i utviklingsfasen.</p>
        </section>
        <section id="erfaring" aria-labelledby="experience-title">
          <h2 id="experience-title">Produksjonserfaring</h2>
          <p>Jeg har jobbet mest med reality, blant annet konkurransereality og gameshow. Jeg jobber også med dokumentarfilm, reklame, nyheter, sport og liveshow.</p>
          <p>Fra TV-skolen i Lillehammer har jeg erfaring med flerkameraproduksjon, casting og produsentarbeid på kortdokumentar. Jeg har også vært produksjonsassistent på reality-TV og studioproduksjon.</p>
        </section>
        <section aria-labelledby="about-title">
          <h2 id="about-title">Om Sabarisan</h2>
          <p>Jeg driver Ratneswaran Media i Trondheim. Fra studentorganisasjonsarbeid har jeg erfaring med budsjettering, innkjøp og arrangementsdrift. Jeg snakker norsk, engelsk og tamilsk.</p>
        </section>
      </main>
      <footer className="wrap footer"><span>Ratneswaran Media · Trondheim · Org.nr. 939 000 283</span><span>Uforpliktende skisse</span></footer>
    </>
  );
}
