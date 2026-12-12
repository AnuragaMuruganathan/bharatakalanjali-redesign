import { APPROACH, CONTACT, FACULTY, GALLERY, LEVELS, NAV, PRODUCTIONS, PRODUCTION_PHOTOS, PROGRAMS } from "@/lib/content";
import { Arrow, IconFacebook, IconInstagram, Kinetic, Pic, Tile } from "./ui";

const HALF = "(max-width: 1023px) 100vw, 50vw";
const QUARTER = "(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 25vw";
const THIRD = "(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 34vw";

export function About() {
  return (
    <section id="about" className="frame about paper" aria-labelledby="about-h">
      <div className="grid">
        <div className="tile copy paper">
          <div className="copy-top" data-reveal="">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="emblem" src="/media/emblem.webp" alt="" width={360} height={450} loading="lazy" decoding="async" />
            <Kinetic id="about-h" text="Five decades of Natyam" />
          </div>
          <blockquote data-reveal="">Natya here is not taught as a subject, but as a way of living.</blockquote>
        </div>
        <Tile className="r1 zoom media-tile" reveal="img">
          <Pic src="/media/studio-class.webp" sm alt="Students practising adavus in the studio under a teacher's eye" w={1400} h={935} sizes={HALF} pos="50% 45%" />
        </Tile>
        <Tile className="r2 zoom media-tile" reveal="img">
          <Pic src="/media/guru-sishya.webp" sm alt="The Dhananjayans watching two young dancers in the studio" w={1193} h={432} sizes={HALF} pos="60% 40%" />
        </Tile>
      </div>
    </section>
  );
}

export function Founders() {
  return (
    <section id="founders" className="frame founders paper" aria-labelledby="founders-h">
      <div className="grid">
        <div className="tile story dark">
          <Kinetic id="founders-h" text="The Dhananjayans" />
          <blockquote data-reveal="">&ldquo;Whatever we are today, it is because of Rukmini Devi and Guru Chandu Panicker.&rdquo;</blockquote>
        </div>
        <Tile className="portrait zoom media-tile" reveal="img">
          <Pic src="/media/vp-dhananjayan.webp" alt="Portrait of V.P. Dhananjayan" w={400} h={426} sizes={QUARTER} pos="50% 30%" />
          <span className="cap">V.P. Dhananjayan</span>
        </Tile>
        <Tile className="portrait zoom media-tile" reveal="img">
          <Pic src="/media/shanta-dhananjayan.webp" alt="Portrait of Shanta Dhananjayan" w={400} h={426} sizes={QUARTER} pos="50% 30%" />
          <span className="cap">Shanta Dhananjayan</span>
        </Tile>
        <Tile className="wide zoom media-tile" reveal="img">
          <Pic src="/media/dhananjayans-stage.webp" sm alt="The Dhananjayans performing together on a dark stage" w={1193} h={432} sizes={HALF} pos="50% 35%" />
        </Tile>
      </div>
    </section>
  );
}

export function Approach() {
  return (
    <section id="approach" className="frame approach paper" aria-labelledby="approach-h">
      <div className="grid">
        <div className="tile pad head dark">
          <Kinetic id="approach-h" text="Natya, music, yoga & Kalari" />
        </div>
        <Tile className="img-a zoom media-tile" reveal="img">
          <Pic src="/media/natya-ensemble.webp" sm alt="Four dancers in a Bharatanatyam pose in the open-air hall" w={940} h={788} sizes={QUARTER} pos="50% 40%" />
        </Tile>
        <Tile className="img-b zoom media-tile" reveal="img">
          <Pic src="/media/sangeetham-class.webp" sm alt="A teacher leading a seated music class" w={940} h={788} sizes={QUARTER} pos="60% 50%" />
        </Tile>
        <Tile className="img-c zoom media-tile" reveal="img">
          <Pic src="/media/dancer-autumn.webp" sm alt="A dancer holding a mudra among autumn trees" w={781} h={432} sizes={QUARTER} pos="55% 35%" />
        </Tile>
        {APPROACH.map((a, k) => (
          <Tile key={a.title} className={`pad disc light d-${k}`}>
            <h3 className="h3">{a.title}</h3>
            <p>{a.text}</p>
          </Tile>
        ))}
      </div>
    </section>
  );
}

export function Programs() {
  return (
    <section id="programs" className="frame programs paper" aria-labelledby="programs-h">
      <div className="grid">
        <div className="tile pad head dark">
          <Kinetic id="programs-h" text="The Natyam program" />
        </div>
        <Tile className="hall zoom media-tile" reveal="img">
          <Pic src="/media/studio-hall.webp" sm alt="The Bharata Kalanjali studio hall with portraits of the founders on the wall" w={1300} h={520} sizes="(max-width: 1023px) 100vw, 50vw" pos="50% 55%" />
        </Tile>
        {LEVELS.map((l) => (
          <Tile key={l.level} className="pad level light">
            <h3 className="h3">{l.level}</h3>
            <ul>
              {l.batches.map((b) => (
                <li key={b.name} className="batch">
                  <strong>{b.name}</strong>
                  <span>{b.age}</span>
                </li>
              ))}
            </ul>
          </Tile>
        ))}
        <div className="side">
          {PROGRAMS.map((p) => (
            <Tile key={p.title} className="pad prog dark">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Tile>
          ))}
          <Tile className="pad apply terra-bg">
            <a className="btn btn-light" href={`mailto:${CONTACT.email}?subject=Admissions%20enquiry`}>
              Apply now <Arrow />
            </a>
          </Tile>
        </div>
      </div>
    </section>
  );
}

export function Faculty() {
  return (
    <section id="faculty" className="frame faculty paper" aria-labelledby="faculty-h">
      <div className="grid">
        <div className="tile pad head dark">
          <Kinetic id="faculty-h" text="The faculty" />
        </div>
        <Tile className="pic zoom media-tile" reveal="img">
          <Pic src="/media/natya-space.webp" sm alt="Students in a line holding a Bharatanatyam stance in the hall" w={940} h={788} sizes={QUARTER} pos="50% 60%" />
        </Tile>
        {FACULTY.map((f) => (
          <Tile key={f.name} className="pad fac light">
            <h3>{f.name}</h3>
            <p className="role">{f.role}</p>
          </Tile>
        ))}
      </div>
    </section>
  );
}

export function Productions() {
  const a = PRODUCTION_PHOTOS.slice(0, 12);
  const b = PRODUCTION_PHOTOS.slice(12);
  return (
    <section id="productions" className="frame productions paper" aria-labelledby="productions-h">
      <div className="grid">
        <div className="tile pad head dark">
          <Kinetic id="productions-h" text="Productions" />
        </div>
        {PRODUCTIONS.map((p) => (
          <Tile key={p.title} className="pad prod dark">
            <h3>{p.title}</h3>
          </Tile>
        ))}
        {[a, b].map((set, k) => (
          <div key={k} className={`marq ${k === 1 ? "marq-b down" : "marq-a"}`} aria-hidden="true">
            <div className="marq-track">
              {[...set, ...set].map((src, j) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={j} src={src} alt="" width={379} height={256} loading="lazy" decoding="async" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="frame gallery paper" aria-labelledby="gallery-h">
      <div className="grid">
        <div className="tile pad head dark">
          <Kinetic id="gallery-h" text="Moments" />
        </div>
        {GALLERY.map((g) => (
          <figure key={g.n} className="tile shot zoom" data-reveal="img">
            <Pic src={`/media/gallery-${g.n}.webp`} alt={g.alt} w={379} h={256} sizes="(max-width: 640px) 50vw, (max-width: 1023px) 33vw, 17vw" />
            <figcaption>{g.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Happenings() {
  return (
    <section id="happenings" className="frame happenings paper" aria-labelledby="happenings-h">
      <div className="grid">
        <div className="tile pad head light">
          <Kinetic id="happenings-h" text="Happenings" />
        </div>
        <Tile className="jharna" reveal="img">
          <Pic src="/media/jharna-banner.webp" sm alt="Jharna: A New Horizon, a workshop series with former Jharna artists" w={1600} h={800} sizes="(max-width: 1023px) 100vw, 48vw" className="media contain" />
        </Tile>
        <Tile className="sangeet" reveal="img">
          <Pic src="/media/sangeethotsavam.webp" sm alt="Sangeethotsavam festival banner with Bharata Kalanjali dancers" w={1222} h={416} sizes="(max-width: 1023px) 100vw, 34vw" className="media contain" />
        </Tile>
        <Tile className="poster" reveal="img">
          <Pic src="/media/kalasangam-poster.webp" sm alt="Kalasangam 2026 dance and music festival poster with Lifetime Achievement Award honourees" w={900} h={1269} sizes="(max-width: 640px) 100vw, 26vw" className="media contain" />
        </Tile>
        <Tile className="pad ic light note-tile">
          <h3 className="h3">Internal Committee</h3>
          <p>Zero tolerance for harassment.</p>
          <a className="inline terra small" href={`mailto:${CONTACT.icEmail}`}>
            {CONTACT.icEmail}
          </a>
        </Tile>
        <Tile className="pad admit terra-bg note-tile">
          <h3 className="h3">Admissions are open</h3>
          <a className="btn btn-light" style={{ alignSelf: "flex-start" }} href={`mailto:${CONTACT.email}?subject=Admissions%20enquiry`}>
            Email the office <Arrow />
          </a>
        </Tile>
        <Tile className="pad insta dark note-tile">
          <h3 className="h3 ochre">Follow the school</h3>
          <div className="socials">
            <a className="icon-btn" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Bharata Kalanjali on Instagram">
              <IconInstagram />
            </a>
            <a className="icon-btn" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Bharata Kalanjali on Facebook">
              <IconFacebook />
            </a>
          </div>
        </Tile>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="frame contact last paper" aria-labelledby="contact-h">
      <div className="grid">
        <Tile className="photo zoom media-tile" reveal="img">
          <Pic src="/media/space-night.webp" sm alt="The Bharata Kalanjali hall at night, its canopy lit from within" w={940} h={788} sizes={THIRD} pos="45% 50%" />
        </Tile>
        <div className="tile pad details light">
          <Kinetic id="contact-h" text="Visit us" />
          <address data-reveal="">
            {CONTACT.address.map((l) => (
              <span key={l} style={{ display: "block" }}>
                {l}
              </span>
            ))}
          </address>
          <div className="lines" data-reveal="">
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </div>
          <div className="ctas" data-reveal="">
            <a className="btn btn-terra" href={CONTACT.maps} target="_blank" rel="noopener noreferrer">
              Get directions <Arrow />
            </a>
            <a className="btn btn-ink" href={CONTACT.phoneHref}>
              Call the office
            </a>
          </div>
        </div>
        <div className="tile map">
          <iframe src={CONTACT.mapEmbed} title="Map to Bharata Kalanjali, Taramani, Chennai" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="flogo" aria-label="Bharata Kalanjali, back to top" translate="no">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/logo-light.svg" alt="Bharata Kalanjali" width={206} height={28} loading="lazy" />
      </a>
      <nav aria-label="Footer">
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="ficons">
        <a className="icon-btn" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <IconInstagram />
        </a>
        <a className="icon-btn" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <IconFacebook />
        </a>
      </div>
      <p className="copy">© 2026 Bharata Kalanjali. All rights reserved.</p>
    </footer>
  );
}
