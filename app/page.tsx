import Link from 'next/link';
import { pseoService } from '@/lib/pseo';
import { BrandMark, HeroArt } from '@/components/identity';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';


// Home page as a solar site plan seen from above: a full-width night hero with the orbit art large,
// the offer laid out as panels around a central sun and grid line, and the flow as a project / permit / grid band.
export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;

  return (
    <div className={`site-shell archetype-${site.design.archetype} field-shell`} data-site={site.slug}>
      <header className="site-header field-header">
        <a className="brand" href="#top">
          <BrandMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="field-main">
        <section id="top" className="field-hero">
          <div className="field-hero-art">
            <HeroArt />
          </div>
          <div className="field-hero-copy">
            <p className="field-coord" lang="en">SITE {String(site.number).padStart(2, '0')}</p>
            <h1><LangText text={site.promise} /></h1>
            <p className="field-thesis"><LangText text={site.design.thesis} /></p>
            <div className="hero-actions">
              <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
              {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
            </div>
            {/* No portfolio link here: the readiness meter below holds the page's one link to it (pSEO plan). */}
            {locked ? <p className="locked-note">{site.fit}</p> : null}
            <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
            <p className="artifact-caption field-caption">{site.design.artifactCaption}</p>
          </div>
        </section>

        <section className="field-legend" aria-label="สรุปบริการ">
          <div><span>สำหรับใคร</span><strong>{site.buyer}</strong></div>
          <div><span>บริการแรก</span><strong>{site.offer}</strong></div>
          <div><span>สถานะ</span><strong>{readiness.label}</strong></div>
        </section>

        <section className="field-horizon" aria-labelledby="field-problem">
          <p className="field-label" lang="en">01</p>
          <h2 id="field-problem">ปัญหาที่อยากช่วยแก้</h2>
          <p className="field-horizon-text">{site.problem}</p>
        </section>

        <section id="offer" className="field-plan" aria-labelledby="field-offer">
          <div className="field-panel field-intro">
            <p className="field-label" lang="en">PLOT A</p>
            <h2 id="field-offer">{site.offer}</h2>
            <p>{site.offerDetail}</p>
          </div>
          <div className="field-core" aria-hidden="true"><span className="field-core-sun" /><span className="field-core-line" /></div>
          <div className="field-panel field-scope">
            <p className="field-label" lang="en">PLOT B</p>
            <h3>ขอบเขตที่วางแผนไว้</h3>
            <ul className="field-array">
              {site.scopeLabels.map((item, index) => <li key={item}><span aria-hidden="true">B{index + 1}</span><strong><LangText text={item} /></strong></li>)}
            </ul>
          </div>
          <div className="field-panel field-asset">
            <p className="field-label" lang="en">PLOT C</p>
            <h3>สิ่งที่จะได้</h3>
            <ul className="plain-list">{pseoService.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="field-panel field-fit">
            <p className="field-label" lang="en">PLOT D</p>
            <h3>สิ่งที่เรายังไม่อ้าง</h3>
            <ul className="plain-list">{pseoService.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section id="flow" className="flow-section field-band" aria-labelledby="flow-title">
          <div className="field-band-inner">
            <p className="field-label" lang="en">PROJECT / PERMIT / GRID</p>
            <h2 id="flow-title">เริ่มอย่างไร</h2>
            <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
          </div>
        </section>

        <section id="readiness" className="field-meter" aria-labelledby="field-readiness">
          <div>
            <p className="field-label" lang="en">02</p>
            <h2 id="field-readiness">ตอนนี้อยู่ขั้นไหน</h2>
            <p>หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
          </div>
          <div className="readiness-note">
            <strong>{readiness.label}</strong>
            <p>{readiness.note}</p>
            {/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}
            <a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <footer className="site-footer field-footer"><span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
