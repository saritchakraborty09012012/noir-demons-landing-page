import { useEffect, useRef, useState } from "react";
import { COMPARE_ROWS, DOMAIN_POP, PLAN_GROUPS } from "../content/content";

const ROWS = COMPARE_ROWS;

const priceBuy = (plan: { price: string }) =>
  plan.price.startsWith("Let's") ? plan.price : `${plan.price}/-`;
const priceSaas = (plan: { price: string }) =>
  plan.price.startsWith("Let's") ? plan.price : `${plan.price}/mo`;

/* Dive-page feature tweaks (the reel's plan copy stays verbatim). */
const DIVE_FEATURES: Record<string, string[]> = {
  "managed-01": ["Fully interactive and attractive landing page to attract users", "Forms, dashboards, and CRUD flows", "Database integration", "Responsive custom UI/UX", "Deployment, setup and documentation"],
  "source-01": ["Business website or landing system", "Forms, dashboards, and CRUD flows", "Database integration", "Deployed to your hosting", "Handover session & documentation"],
  "source-03": ["Full-featured custom applications", "Complex dashboards and management systems", "Advanced integrations and automation", "Multiple user roles", "Payments, notifications, and third-party services", "60 days of post-launch support"],
  "managed-03": ["Full-featured custom applications", "Complex dashboards and management systems", "Advanced integrations and automation", "Multiple user roles", "Payments, notifications, and third-party services", "Production deployment and full support"],
  "source-04": ["Institutional systems", "Startup MVPs", "Custom SaaS products", "Source & IP terms agreed up front", "Highly specialized software", "Complex requirements", "Long-term development partnership", "Optional managed handover"],
};

const featuresOf = (mode: "managed" | "source", plan: { no: string; features: string[] }) =>
  DIVE_FEATURES[`${mode}-${plan.no}`] ?? plan.features;

const Lines = ({ items }: { items: string[] }) => (
  <ul className="cmp__lines">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function CompareStudy() {
  const [domainOpen, setDomainOpen] = useState(false);
  const source = PLAN_GROUPS.source.plans;
  const managed = PLAN_GROUPS.managed.plans;

  // Keep every plan at the same vertical level on both sides: feature counts
  // differ per mode, so equalise each Starter/Business/Pro/Custom pair's height.
  const pairRefs = useRef<Array<[HTMLDivElement | null, HTMLDivElement | null]>>([]);
  useEffect(() => {
    const equalise = () => {
      pairRefs.current.forEach(([a, b]) => {
        if (!a || !b) return;
        const h = Math.max(a.offsetHeight, b.offsetHeight);
        a.style.minHeight = `${h}px`;
        b.style.minHeight = `${h}px`;
      });
    };
    equalise();
    const t = window.setTimeout(equalise, 300);
    window.addEventListener("resize", equalise);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", equalise);
    };
  }, [source, managed]);

  return (
    <>
      <section className="cmp" id="dive-compare" aria-label="Comparative study">
        <div className="cmp__head">
          <h3>
            Own the source code <em>vs</em> SaaS
          </h3>
          <span>COMPARATIVE STUDY / 13 POINTS + PLANS</span>
        </div>

        <div className="cmp__wrap">
        <table className="cmp__table">
          <thead>
            <tr>
              <th scope="col">What changes</th>
              <th scope="col">Own the source code</th>
              <th scope="col" className="cmp__saas">
                SaaS — Run it as our service (Recommended)
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  <Lines items={row.buy} />
                </td>
                <td className="cmp__saas">
                  {row.label === "Recurring payments" ? (
                    <>
                      <Lines items={row.saas.slice(0, -1)} />
                      <button className="cmp__domain" onClick={() => setDomainOpen(true)}>
                        And the domain
                      </button>
                    </>
                  ) : (
                    <Lines items={row.saas} />
                  )}
                </td>
              </tr>
            ))}
            {source.map((plan, i) => (
              <tr key={plan.no} className="cmp__planrow">
                <th scope="row">
                  {plan.no} {plan.name} — price
                </th>
                <td>{priceBuy(plan)}</td>
                <td className="cmp__saas">{priceSaas(managed[i])}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {domainOpen && (
        <div className="cmp__pop-backdrop" role="dialog" aria-modal="true" aria-label="Domain ownership note">
          <div className="cmp__pop">
            <b>ABOUT THE DOMAIN</b>
            <p>{DOMAIN_POP}</p>
            <button className="cmp__domain" onClick={() => setDomainOpen(false)}>
              GOT IT
            </button>
          </div>
        </div>
      )}
      </section>

      <section className="cmp cmp--plans" id="dive-plans" aria-label="Plans and pricing">
        <div className="cmp__head">
          <h3>
            Plans <em>and pricing</em>
          </h3>
          <span>FOUR PLANS / BOTH MODES</span>
        </div>
        <div className="cmp__plans-cols">
          <article className="cmp__plan-card">
            <h4>Own the source code</h4>
            {source.map((plan, i) => (
              <div
                className="cmp__plan"
                key={plan.no}
                ref={(el) => {
                  pairRefs.current[i] = [el, pairRefs.current[i]?.[1] ?? null];
                }}
              >
                <div className="cmp__plan-top">
                  <b>
                    {plan.no} {plan.name}
                  </b>
                  <span>{priceBuy(plan)}</span>
                </div>
                <ul>
                  {featuresOf("source", plan).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a className="cmp__plan-cta" href={plan.href}>
                  {plan.cta} ↗
                </a>
              </div>
            ))}
          </article>
          <article className="cmp__plan-card cmp__plan-card--saas">
            <h4>SaaS — Run it as our service</h4>
            {managed.map((plan, i) => (
              <div
                className="cmp__plan"
                key={plan.no}
                ref={(el) => {
                  pairRefs.current[i] = [pairRefs.current[i]?.[0] ?? null, el];
                }}
              >
                <div className="cmp__plan-top">
                  <b>
                    {plan.no} {plan.name}
                  </b>
                  <span>{priceSaas(plan)}</span>
                </div>
                <ul>
                  {featuresOf("managed", plan).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a className="cmp__plan-cta" href={plan.href}>
                  {plan.cta} ↗
                </a>
              </div>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
