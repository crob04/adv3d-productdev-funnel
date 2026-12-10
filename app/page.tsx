import Image from "next/image";

const mainSite = "https://advanc3dinc.com/";
const contact = "https://advanc3dinc.com/contact-us/";
const capabilities = "https://advanc3dinc.com/our-technology/";

const phases = [
  { number: "01", title: "Concept", body: "Start with a brief, sketch, or existing model. Tell us what you need to learn about the design, and we’ll discuss a practical first build." },
  { number: "02", title: "Bench prototype", body: "Share the interfaces, loads, fit, and critical dimensions you need to evaluate. We’ll discuss process, material, and finish based on the test you have in mind." },
  { number: "03", title: "Pilot build", body: "Share the revision, quantity, and any inspection or documentation needs. We’ll review what can be built and confirm scope and timing before you order." },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" aria-label="Advanced 3D main website" href={mainSite}>
            <Image src="/advanced-3d-logo.png" alt="Advanced 3D" width={700} height={132} priority />
          </a>
          <nav aria-label="Campaign">
            <a className="wide-link" href="#development">Development stages</a>
            <a className="wide-link" href={capabilities}>Manufacturing capabilities</a>
            <a className="button button-accent" href={contact}>Request an estimate</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" aria-labelledby="page-title">
          <div className="shell hero-layout">
            <div>
              <p className="eyebrow">Medical device prototyping / Kinston, North Carolina</p>
              <h1 id="page-title">3D printing for medical device prototypes and pilot builds</h1>
              <p className="lead">Advanced 3D helps device teams turn a sketch or CAD model into 3D printed parts for fit checks, bench testing, and pilot builds, using HP Multi Jet Fusion, SLS, and filament printing.</p>
              <div className="actions">
                <a className="button button-accent" href={contact}>Discuss a development project <span aria-hidden="true">↗</span></a>
                <a className="button button-outline" href="#development">Find your stage</a>
              </div>
              <p className="intake-note">Start with a non-confidential project summary. Don’t upload patient information or confidential designs through the general contact form.</p>
            </div>
            <div className="hero-media">
              <Image
                className="hero-image"
                src="/medical-hero-printed-forms.webp"
                alt="Three black printed forms with ribbed, mesh, and honeycomb surfaces"
                width={900}
                height={560}
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) 43vw, 510px"
                preload
              />
              <aside className="hero-panel" aria-label="Development stages">
                <p className="panel-label">Development path</p>
                <ol>
                  {phases.map((phase) => <li key={phase.number}><span>{phase.number}</span>{phase.title}</li>)}
                </ol>
              </aside>
            </div>
          </div>
        </section>
        <section className="section light" id="development" aria-labelledby="stages-title">
          <div className="shell">
            <p className="eyebrow">Concept → Bench → Pilot</p>
            <h2 id="stages-title">Build for the question you need to answer next.</h2>
            <div className="stage-grid">
              {phases.map((phase) => (
                <article key={phase.number}>
                  <p className="stage-num">{phase.number}</p>
                  <h3>{phase.title}</h3>
                  <p>{phase.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section light split-section model-section" aria-labelledby="model-title">
          <div className="shell model-grid">
            <div>
              <p className="eyebrow">Biomedical application</p>
              <h2 id="model-title">3D printed anatomical models for planning and education.</h2>
              <p className="body-text">A physical model can help teams discuss complex anatomy. Full-color printing can show bone and vessels in different colors, which makes the structures easier to distinguish.</p>
            </div>
            <figure className="model-figure">
              <Image
                className="model-image"
                src="/medical-surgical-planning-model.webp"
                alt="Skull model with red and blue vessels visible inside the cranial cavity"
                width={1440}
                height={960}
                sizes="(max-width: 360px) calc(100vw - 24px), (max-width: 760px) calc(100vw - 40px), (max-width: 1240px) 53vw, 650px"
              />
              <figcaption>Concept illustration of a 3D-printed surgical planning model.</figcaption>
            </figure>
          </div>
        </section>
        <section className="section light split-section" aria-labelledby="intake-title">
          <div className="shell intake-grid">
            <div>
              <p className="eyebrow">Project intake</p>
              <h2 id="intake-title">What to tell us to get a useful estimate.</h2>
              <p className="body-text">Tell us where the design stands and what you need the next build to accomplish. We’ll confirm the scope, process, and any assumptions with you.</p>
              <a className="text-link" href={capabilities}>Explore Advanced 3D manufacturing capabilities <span aria-hidden="true">↗</span></a>
            </div>
            <div className="checklist">
              <h3>Include if you know it</h3>
              <ul>
                <li>What the part needs to do and the development stage</li>
                <li>Approximate size, units, quantity, and critical features</li>
                <li>Your target date and any material, finish, or documentation requirements</li>
                <li>Whether you have CAD, a drawing, or a physical sample</li>
              </ul>
              <p>Describe the files you have. Ask us to arrange file transfer before sharing any confidential design.</p>
            </div>
          </div>
        </section>
        <section className="section closer" aria-labelledby="estimate-title">
          <div className="shell">
            <p className="eyebrow">Next step</p>
            <h2 id="estimate-title">Have a prototype or pilot build in mind?</h2>
            <p>Open Advanced 3D’s general contact page and describe the project. Mention medical product development so we have the right context.</p>
            <a className="button button-accent" href={contact}>Request an estimate <span aria-hidden="true">↗</span></a>
            <p className="intake-note">Don’t include patient information or confidential designs. This page does not collect files or book appointments.</p>
          </div>
        </section>
      </main>
      <footer>
        <div className="shell footer-inner">
          <p>Advanced 3D, Inc. · Kinston, North Carolina</p>
          <nav aria-label="Company">
            <a href={mainSite}>Advanced 3D main website</a>
            <a href="https://advanc3dinc.com/privacy/">Privacy practices</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
