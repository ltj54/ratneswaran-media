import ContactDialog from "./contact-dialog";
import LanguageSelect from "./language-select";

const sectionIds = {
  top: "topp",
  main: "hovedinnhold",
  production: "produksjon",
  casting: "casting",
  development: "utvikling",
  experience: "erfaring",
} as const;

const production = [
  { title: "Forarbeid", detail: "Planlegging av opptak, logistikk, kontrakter og forhandlinger." },
  { title: "Gjennomføring", detail: "Koordinering av team og deltakere og praktisk drift på opptak." },
  { title: "Etterarbeid", detail: "Oppfølging av fremdrift og koordinering fram til ferdig leveranse." },
];

export default function Home() {
  return (
    <>
      <a className="skip" href={`#${sectionIds.main}`}>Hopp til hovedinnhold</a>
      <header className="wrap header" id={sectionIds.top}>
        <a className="brand" href={`#${sectionIds.top}`}>Ratneswaran Media</a>
        <div className="header-actions">
          <nav aria-label="Hovedmeny">
            <a href={`#${sectionIds.production}`}>Produksjon</a>
            <a href={`#${sectionIds.casting}`}>Casting</a>
            <a href={`#${sectionIds.development}`}>Utvikling</a>
            <a href={`#${sectionIds.experience}`}>Erfaring</a>
            <ContactDialog />
          </nav>
          <LanguageSelect />
        </div>
      </header>
      <main className="wrap" id={sectionIds.main} tabIndex={-1}>
        <section className="intro" aria-labelledby="intro-title">
          <div>
            <p className="intro-name">Sabarisan Ratneswaran</p>
            <h1 id="intro-title">Produsent for film og video</h1>
          </div>
          <div className="intro-description">
            <p>Jeg koordinerer folk, avtaler og logistikk fra planlegging til ferdig leveranse. Jeg kan ta ansvar for hele produksjonen eller gå inn i én fase.</p>
            <p>Jeg har jobbet mest med reality og gameshow, og har også erfaring med dokumentarfilm, reklame, nyheter, sport og liveshow.</p>
          </div>
        </section>
        <section className="production" id={sectionIds.production} aria-labelledby="production-title">
          <h2 id="production-title">Produksjon</h2>
          <dl className="phases">
            {production.map(({ title, detail }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="services">
          <section id={sectionIds.casting} aria-labelledby="casting-title">
            <h2 id="casting-title">Casting</h2>
            <p>Jeg finner og vurderer deltakere og programledere og følger opp deltakerne før og under opptak.</p>
          </section>
          <section id={sectionIds.development} aria-labelledby="development-title">
            <h2 id="development-title">Utvikling</h2>
            <p>Jeg kan lede utviklingsteam, koordinere arbeidet med et nytt format og bidra med søknader om støtte.</p>
          </section>
        </div>
        <div className="background">
          <section id={sectionIds.experience} aria-labelledby="experience-title">
            <h2 id="experience-title">Produksjonserfaring</h2>
            <p>Jeg har vært produksjonsassistent på reality-TV og i studio. På TV-skolen i Lillehammer jobbet jeg med flerkameraproduksjon og casting, og var produsent på en kortdokumentar.</p>
          </section>
          <section aria-labelledby="about-title">
            <h2 id="about-title">Om Sabarisan</h2>
            <p>Jeg driver Ratneswaran Media i Trondheim. Jeg har også erfaring med budsjettering, innkjøp og arrangementsdrift fra studentorganisasjonsarbeid. Jeg snakker norsk, engelsk og tamilsk.</p>
          </section>
        </div>
      </main>
      <footer className="wrap footer"><span>Ratneswaran Media · Trondheim · Org.nr. 939 000 283</span><span>Uforpliktende skisse</span></footer>
    </>
  );
}
