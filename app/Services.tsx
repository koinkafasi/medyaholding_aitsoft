/**
 * Services — an editorial index, not a card grid.
 *
 * Reads as a numbered table of contents in the site's own display serif, on the
 * dark surface PlaneOutro already fades into. No new colours, no panels, no
 * shadows: the only structure is the hairline rule the footer already uses.
 */

type Service = {
  title: string;
  summary: string;
  categories: string[];
};

/** Editable. Order here is the order on the page. */
const SERVICES: Service[] = [
  {
    title: "Digital Brand Experiences",
    summary:
      "Scroll-driven, cinematic web presences for portfolio brands, where the motion carries the argument rather than decorating it.",
    categories: ["GSAP", "Lenis", "Next.js"],
  },
  {
    title: "Product & Platform Engineering",
    summary:
      "Products taken from a first sketch to something audiences can sign into, pay for and rely on.",
    categories: ["TypeScript", "APIs", "Data"],
  },
  {
    title: "Interactive & Immersive Media",
    summary:
      "Real-time scenes built for the browser — lighting, camera and weight tuned until they feel physical.",
    categories: ["Three.js", "React Three Fiber", "WebGL"],
  },
  {
    title: "AI-Driven Media Products",
    summary:
      "Working prototypes that put a model behind a real interface, so an idea can be judged by using it.",
    categories: ["LLM interfaces", "Prototypes", "Tooling"],
  },
  {
    title: "Content, Editorial & Brand Partnerships",
    summary:
      "Long-form and short-form work across our portfolio, and partnerships with brands worth naming.",
    categories: ["Editorial", "Video", "Brand work"],
  },
];

export default function Services() {
  return (
    <section className="editorial services" id="services">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Capabilities</p>
          <h2 className="editorial-title">
            What we build, <br />
            and how
          </h2>
          <p className="editorial-lede">
            Five capabilities across the holding. Most engagements are a
            combination — the split is here to make the conversation easier,
            not to sell packages.
          </p>
        </header>

        <ol className="service-list">
          {SERVICES.map((service, i) => (
            <li className="service-row" key={service.title}>
              <span className="service-index" aria-hidden>
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="service-body">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-summary">{service.summary}</p>
              </div>

              <ul className="service-tags">
                {service.categories.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <p className="editorial-foot">
          <a className="editorial-link" href="#start">
            Start a project
          </a>
        </p>
      </div>
    </section>
  );
}
