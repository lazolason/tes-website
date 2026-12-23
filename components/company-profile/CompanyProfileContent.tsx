"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { trackCompanyProfileOpen } from "@/lib/analytics";

export default function CompanyProfileContent() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackCompanyProfileOpen("company_profile_route");

    const root = rootRef.current;
    if (!root) {
      return;
    }

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.currentTarget as HTMLAnchorElement | null;
      const href = target?.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") {
        return;
      }

      const targetElement = root.querySelector(href);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    };

    const anchors = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    anchors.forEach((anchor) => anchor.addEventListener("click", handleAnchorClick));

    const animatedElements = root.querySelectorAll(
      ".card, .section-title, .hero-content, .grid-2 > div, .timeline-step",
    );

    let observer: IntersectionObserver | undefined;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: "0px", threshold: 0.1 },
      );

      animatedElements.forEach((element) => {
        element.classList.add("fade-in-section");
        observer?.observe(element);
      });
    } else {
      animatedElements.forEach((element) => element.classList.add("visible"));
    }

    return () => {
      anchors.forEach((anchor) => anchor.removeEventListener("click", handleAnchorClick));
      observer?.disconnect();
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div ref={rootRef} id="company-profile" className="company-profile">
      {/* Hero */}
      <section id="hero" className="hero-section">
        <div className="container hero-content">
          <h1>
            Mexel TES:
            <br />
            Industrial Cooling &amp; Preservation Solutions
          </h1>
          <p className="subtitle">Engineering efficiency. Verifying results.</p>
          <div className="hero-actions">
            <a href="#contact" className="cta-button">
              Start Your Efficiency Journey
            </a>
            <button type="button" onClick={handlePrint} className="download-btn">
              Download PDF
            </button>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section id="problem" className="section">
        <div className="container">
          <h2 className="section-title">Cooling-Water Efficiency: A Multi-Sector Challenge</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Power Generation</h3>
              <p>Condenser fouling → heat rate penalties</p>
            </div>
            <div className="card">
              <h3>Mining &amp; Industrial</h3>
              <p>Scale and corrosion → unplanned downtime</p>
            </div>
            <div className="card">
              <h3>All Sectors</h3>
              <p>Rising water costs, sustainability pressure</p>
            </div>
          </div>
          <p className="large-text text-center mt-2">
            Across industries, cooling-water inefficiency costs millions in fuel, water, and lost
            production
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section id="about" className="section bg-light">
        <div className="container grid-2">
          <div className="image-placeholder">
            <Image
              src="/dosing-site-setup.jpg"
              alt="TES Dosing Installation"
              width={1024}
              height={768}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-img"
            />
          </div>
          <div className="content">
            <h2 className="section-title">South African Engineering Excellence</h2>
            <ul className="feature-list">
              <li>
                <strong>Engineering-first approach:</strong> Founded by thermal engineers, not
                chemical salespeople
              </li>
              <li>
                <strong>Verification mindset:</strong> ASME PTC 12.2 aligned performance testing
              </li>
              <li>
                <strong>Integrated solutions:</strong> Chemistry + IoT hardware + measured
                accountability
              </li>
              <li>
                <strong>Local expertise:</strong> South African company serving power, mining, and
                industrial sectors
              </li>
            </ul>
            <div className="tagline-box">
              We do not start with chemistry claims. We start with site data.
            </div>
          </div>
        </div>
      </section>

      {/* The TES Solution */}
      <section id="solution" className="section">
        <div className="container">
          <h2 className="section-title text-center">Integrated Thermal Efficiency Solution</h2>
          <div className="grid-3">
            <div className="card text-center">
              <div className="icon" aria-hidden="true">🧪</div>
              <h3>Chemistry</h3>
              <p className="text-emerald">Mexel®432 film-forming technology</p>
              <p>Non-oxidant, biodegradable formulation</p>
            </div>
            <div className="card text-center">
              <div className="icon" aria-hidden="true">📡</div>
              <h3>Hardware</h3>
              <p className="text-emerald">IoT-enabled dosing systems</p>
              <p>Real-time monitoring &amp; control</p>
            </div>
            <div className="card text-center">
              <div className="icon" aria-hidden="true">✅</div>
              <h3>Verification</h3>
              <p className="text-emerald">ASME PTC 12.2 aligned methodology</p>
              <p>Baseline-led performance review</p>
            </div>
          </div>
          <p className="text-center italic mt-2">
            Not just chemistry. Not just monitoring. Evidence-led review.
          </p>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="section bg-light">
        <div className="container">
          <h2 className="section-title text-center">One Molecule, Multiple Actions</h2>
          <p className="text-center large-text mb-4">
            Mexel®432: Proprietary filming polyamine emulsion for site-specific industrial
            cooling-water applications
          </p>

          <div className="grid-3 mb-4">
            <div className="card text-center">
              <div className="icon" aria-hidden="true">🧪</div>
              <h3 className="text-emerald">1. Dispersant (Mud/Silt)</h3>
              <ul className="feature-list">
                <li>Keeps compressor jackets clean (Mining)</li>
                <li>Prevents particulate buildup in narrow channels (All sectors)</li>
              </ul>
            </div>
            <div className="card text-center">
              <div className="icon" aria-hidden="true">🛡️</div>
              <h3 className="text-emerald">2. Anti-Corrosion (Preservation)</h3>
              <ul className="feature-list">
                <li>Instant protection against pitting during downtime</li>
                <li>Prevents under-deposit corrosion in critical circuits (Mining &amp; Smelters)</li>
              </ul>
            </div>
            <div className="card text-center">
              <div className="icon" aria-hidden="true">🦠</div>
              <h3 className="text-emerald">3. Anti-Fouling (Biofilm)</h3>
              <ul className="feature-list">
                <li>Stops Legionella and scaling in cooling towers (Data Centers)</li>
                <li>Controls biological growth in all cooling systems</li>
              </ul>
            </div>
          </div>

          <div className="highlight-box">
            &quot;Surface interface activity: Works where water touches metal, not throughout the
            entire water volume&quot;
          </div>

          <div className="grid-2 reverse-mobile">
            <div className="image-placeholder">
              <Image
                src="/dosing-controller-internal.jpg"
                alt="TES IoT Dosing Controller"
                width={575}
                height={1024}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="rounded-img"
              />
            </div>
            <div className="content">
              <h3>IoT Dosing Hardware</h3>
              <h4>Precision Delivery &amp; Real-Time Control</h4>
              <ul className="feature-list">
                <li>Automated dosing systems with IoT connectivity</li>
                <li>PFMA-compliant design (Pressure Equipment Regulations)</li>
                <li>Remote monitoring dashboard (water quality, dosing rates, system health)</li>
                <li>Fixed-cost supply model (chemistry + hardware + support)</li>
                <li>Integration with plant SCADA/DCS systems</li>
              </ul>
              <div className="highlight-box">
                &quot;Remove the guesswork. Dose precisely what you need, when you need it.&quot;
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Performance */}
      <section id="results" className="section">
        <div className="container">
          <h2 className="section-title text-center">ASME PTC 12.2 Aligned Verification</h2>
          <div className="case-study-box">
            <p>
              <strong>Reference context:</strong> Wet-cooled coal-fired unit, South Africa
            </p>
            <p>
              <strong>Challenge:</strong> Declining condenser cleanliness and unstable
              heat-transfer indicators
            </p>
            <div className="grid-4 mt-2">
              <div className="stat-box">
                <span className="stat-value">Baseline</span>
                <span className="stat-label">TR, TTD and condenser vacuum review</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">Logged</span>
                <span className="stat-label">Dosing events and chemistry data</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">Derived</span>
                <span className="stat-label">Heat-rate impact where data supports it</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">Reviewed</span>
                <span className="stat-label">Site-specific operating conditions</span>
              </div>
            </div>
            <p className="small-text mt-2 text-center">
              Performance is reviewed using plant instrumentation and ASME PTC 12.2-aligned
              condenser indicators where station data quality allows
            </p>
          </div>
        </div>
      </section>

      {/* Business Case */}
      <section id="business-case" className="section bg-emerald text-white">
        <div className="container">
          <h2 className="section-title text-white text-center">Economics of Efficiency</h2>
          <div className="grid-2">
            <div>
              <ul className="feature-list white-check">
                <li>
                  <strong>Fixed-cost supply model:</strong> Chemistry + hardware + support in one
                  contract
                </li>
                <li>
                  <strong>No capital expenditure:</strong> Equipment provided as part of service
                </li>
                <li>
                  <strong>Measured review:</strong> Heat-rate impact assessed from site-specific
                  data
                </li>
                <li>
                  <strong>Risk mitigation:</strong> Baseline, intervention and review stages before
                  commercial claims
                </li>
                <li>
                  <strong>Emissions methodology:</strong> Possible follow-on assessment where
                  reviewed site data supports it
                </li>
              </ul>
            </div>
            <div className="economics-box">
              <h3>Commercial Review</h3>
              <p className="stat-row">
                <span>Baseline:</span> <strong>Site data first</strong>
              </p>
              <p className="stat-row">
                <span>Intervention:</span> <strong>Monitored dosing window</strong>
              </p>
              <p className="stat-row">
                <span>Decision:</span> <strong>Evidence-led extension</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Verification Matters */}
      <section id="verification" className="section">
        <div className="container">
          <h2 className="section-title text-center">Engineering Truth, Not Marketing Claims</h2>
          <div className="grid-3">
            <div className="card">
              <div className="number">1</div>
              <h3>Transparent Methodology</h3>
              <ul>
                <li>ASME PTC 12.2 alignment</li>
                <li>Plant instrumentation, not vendor-supplied data</li>
                <li>Independent third-party verification available</li>
              </ul>
            </div>
            <div className="card">
              <div className="number">2</div>
              <h3>Continuous Monitoring</h3>
              <ul>
                <li>Real-time dashboards</li>
                <li>Historical trending and reporting</li>
                <li>Early warning alerts for deviations</li>
              </ul>
            </div>
            <div className="card">
              <div className="number">3</div>
              <h3>Contractual Accountability</h3>
              <ul>
                <li>Agreed KPIs and reporting windows</li>
                <li>Measured targets (TTD, vacuum, cleanliness factor)</li>
                <li>Extension decisions based on reviewed evidence</li>
              </ul>
            </div>
          </div>
          <div className="tagline-box text-center mt-2">
            We do not ask clients to accept generic efficiency claims. We review the data.
          </div>
        </div>
      </section>

      {/* Targeted Sector Solutions */}
      <section id="industries" className="section bg-light">
        <div className="container">
          <h2 className="section-title text-center">One Chemistry, Multiple Industries</h2>
          <div className="grid-2 sector-grid">
            <div className="sector-card">
              <div className="sector-number">1</div>
              <h3>Power Generation</h3>
              <p className="sector-label">
                <strong>Application:</strong> Condensers &amp; Auxiliary Cooling
              </p>
              <p className="sector-label">
                <strong>Benefit:</strong> Back-pressure and heat-rate impact reviewed against
                baseline
              </p>
              <p className="sector-metric">Metric: TTD reduction, vacuum improvement</p>
            </div>
            <div className="sector-card">
              <div className="sector-number">2</div>
              <h3>Mining &amp; Smelters</h3>
              <p className="sector-label">
                <strong>Application:</strong> Furnace cooling circuits, compressors, underground
                chillers
              </p>
              <p className="sector-label">
                <strong>Benefit:</strong> Prevent under-deposit corrosion and blockages in critical
                narrow channels
              </p>
              <p className="sector-metric">Metric: Uptime maintenance, cooling loop integrity</p>
            </div>
            <div className="sector-card">
              <div className="sector-number">3</div>
              <h3>Data Centres</h3>
              <p className="sector-label">
                <strong>Application:</strong> Cooling towers &amp; heat exchangers
              </p>
              <p className="sector-label">
                <strong>Benefit:</strong> PUE optimization (Power Usage Effectiveness) + Legionella
                compliance
              </p>
              <p className="sector-metric">Metric: Energy efficiency, regulatory compliance</p>
            </div>
            <div className="sector-card">
              <div className="sector-number">4</div>
              <h3>Preservation (Mothballing)</h3>
              <p className="sector-label">
                <strong>Application:</strong> Idle plant &amp; standby units
              </p>
              <p className="sector-label">
                <strong>Benefit:</strong> Instant protection against pitting during downtime
              </p>
              <p className="sector-metric">Metric: Asset preservation, restart readiness</p>
            </div>
          </div>
          <p className="text-center mt-4 font-bold large-text">
            From active production to planned downtime: one method, site-specific evidence
          </p>
        </div>
      </section>

      {/* Implementation Process */}
      <section id="process" className="section">
        <div className="container">
          <h2 className="section-title text-center">From Audit to Optimization in 4 Steps</h2>
          <div className="timeline">
            <div className="timeline-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Technical Audit (Week 1-2)</h3>
                <p>Site visit, assessment, baseline measurement</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Pilot Program (Month 1-3)</h3>
                <p>Install hardware, begin treatment, establish monitoring</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Verification (Month 3-4)</h3>
                <p>ASME testing, document gains, calculate ROI</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Full Deployment (Month 4+)</h3>
                <p>Long-term contract, ongoing optimization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps / Contact */}
      <section id="contact" className="section bg-dark text-white">
        <div className="container">
          <h2 className="section-title text-white text-center">Start Your Efficiency Journey</h2>
          <div className="grid-3 mb-4">
            <div className="cta-card">
              <h3>1. Schedule a Technical Audit</h3>
              <p>No-obligation site assessment &amp; baseline analysis</p>
            </div>
            <div className="cta-card">
              <h3>2. Request a Pilot Program</h3>
              <p>90-day proof-of-concept with measured data</p>
            </div>
            <div className="cta-card">
              <h3>3. Discuss Your Challenges</h3>
              <p>Technical consultation &amp; optimization review</p>
            </div>
          </div>

          <div className="contact-info text-center">
            <p>
              Email:{" "}
              <a href="mailto:info@mexelenergysustain.com" className="text-emerald">
                info@mexelenergysustain.com
              </a>
            </p>
            <p>
              Phone:{" "}
              <a href="tel:+27794648298" className="text-emerald">
                +27 79 464 8298
              </a>
            </p>
            <p>
              WhatsApp:{" "}
              <a
                href="https://wa.me/27794648298"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald"
              >
                Chat with Engineering
              </a>
            </p>
            <p>
              Website:{" "}
              <a href="https://mexelenergysustain.com" className="text-emerald">
                mexelenergysustain.com
              </a>
            </p>
          </div>

          <p className="text-center mt-4 large-text">
            Engineering efficiency. Verifying results. Delivering value.
          </p>
        </div>
      </section>
    </div>
  );
}
