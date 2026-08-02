/**
 * Community & membership — frontend presentation only.
 *
 * No auth, no database, no payments. Tiers are ruled rows rather than pricing
 * cards, and the member-only preview is deliberately quiet: it shows what
 * exists without pretending anything is unlocked.
 */

type Tier = {
  name: string;
  price: string;
  note: string;
  includes: string[];
};

/** Editable. */
const TIERS: Tier[] = [
  {
    name: "Open",
    price: "Free",
    note: "No account needed for most of it.",
    includes: [
      "Monthly letter — what we built and what broke",
      "Public code experiments",
      "Event announcements",
    ],
  },
  {
    name: "Studio",
    price: "Premium",
    note: "For people building the same kind of thing.",
    includes: [
      "Full source for the scroll and 3D studies",
      "Recorded build sessions",
      "Direct questions, answered",
      "Early access to new work",
    ],
  },
];

/** Editable. Titles only — nothing here is a real gated post yet. */
const PREVIEW = [
  { kind: "Resource", title: "Pinned scroll timelines without the jank" },
  { kind: "Session", title: "Normalising a GLB so it survives production" },
  { kind: "Note", title: "When a WebGL gallery is worth the weight" },
];

export default function Community() {
  return (
    <section className="editorial community" id="community">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Community</p>
          <h2 className="editorial-title">
            Build alongside, <br />
            not just watch
          </h2>
          <p className="editorial-lede">
            A small room for people building interfaces that move, drawn from
            work across the holding. Notes, source files and recorded
            sessions from work that actually shipped.
          </p>
        </header>

        <div className="community-grid">
          <div className="tiers">
            {TIERS.map((tier) => (
              <div className="tier" key={tier.name}>
                <div className="tier-head">
                  <h3 className="tier-name">{tier.name}</h3>
                  <span className="tier-price">{tier.price}</span>
                </div>
                <p className="tier-note">{tier.note}</p>
                <ul className="tier-list">
                  {tier.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="preview">
            <p className="editorial-label">Inside</p>
            <ul className="preview-list">
              {PREVIEW.map((item) => (
                <li className="preview-row" key={item.title}>
                  <span className="preview-kind">{item.kind}</span>
                  <span className="preview-title">{item.title}</span>
                  <span className="preview-lock" aria-label="Members only">
                    ·
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="community-actions">
          <button className="editorial-button" type="button">
            Join the community
          </button>
          <button className="editorial-button editorial-button-quiet" type="button">
            Log in
          </button>
          <p className="community-note">Membership opens soon.</p>
        </div>
      </div>
    </section>
  );
}
