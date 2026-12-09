# Ratneswaran Media

Første, uforpliktende skisse til en norsk nettside om produsentarbeid for film og video, casting og utvikling. Ingen showreel, prosjektklipp, kontaktinnsending eller sporing er aktivert.

## Lokalt

Bruk Node 24 og npm. Kjør `npm ci` og `npm run dev` fra prosjektroten. IntelliJ: åpne prosjektmappen og velg **Start Ratneswaran Media**. Lokal adresse: <http://127.0.0.1:3121/ratneswaran-media/>. Kjør `npm run lint` og `npm run build` for sjekk og statisk eksport til `out/`.

`app/` inneholder nettsiden, `.run/` oppstarten og `.github/workflows/` den statiske publiseringen.

## GitHub Pages

- Repository: <https://github.com/ltj54/ratneswaran-media>
- Forhåndsvisning: <https://ltj54.github.io/ratneswaran-media/>
- Førstegangspublisering: aktiver Pages med GitHub Actions som kilde og gjør én kontrollert commit og push til `main`. Lokale kommandoer committer eller pusher ikke. Senere endringer publiseres kun på uttrykkelig bestilling.

Kundeunderlag, kravspesifikasjon og godkjenningsnotater holdes i ignorerte `private/`. Avtaleutkastet i rotmappen er også ignorert. Eventuell produksjonshosting og domene velges separat.
