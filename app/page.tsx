import type { CSSProperties } from "react";
import { BriefcaseBusiness, CalendarDays, CodeXml, Link2, Mail, MapPin, Phone } from "lucide-react";
import CodeTabs from "./components/code-tabs";
import ExperienceList from "./components/experience-list";
import SkillGlobe from "./components/skill-globe";
import StackLayers from "./components/stack-layers";
import ThemeToggle from "./components/theme-toggle";
import TypingText from "./components/typing-text";
import { contact, coreStack, skills } from "./resume-data";

const mailto = `mailto:${contact.email}`;

export default function Home() {
  return (
    <>
      <div className="top">
        <div className="in">
          <b><a href="#top">{contact.name}</a></b>
          <nav aria-label="Main">
            <ThemeToggle />
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#work">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="email-link" href={mailto}>Email me</a>
        </div>
      </div>

      <header className="band hero" id="top">
        <div className="in">
          <div className="two">
            <div id="about">
              <h1>{contact.name}</h1>
              <p className="sub">Full Stack Engineer with 7+ years of experience</p>
              <TypingText />
              <p className="lead">
                I build responsive React interfaces and the Java and Node.js services behind them, then test, secure and deploy them to the cloud.
              </p>
              <div className="row">
                <a className="btn" href="#contact">Get in touch</a>
                <a className="btn" href="#work">View experience</a>
                <a className="btn" href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            <div>
              <StackLayers />
              <SkillGlobe />
              <CodeTabs />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="band" id="skills">
          <div className="in">
            <h2>What I build with</h2>
            <p className="lead skills-intro">The tools I reach for first, and what I&apos;ve built with them.</p>
            <h3 className="skills-subtitle">Core stack</h3>
            <div className="core-grid">
              {coreStack.map((item) => (
                <article
                  className="core-card"
                  key={item.name}
                  style={{ "--c": `var(${item.color})` } as CSSProperties}
                >
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <a href={item.href}>See the role</a>
                </article>
              ))}
            </div>
            <h3 className="skills-subtitle other-skills-title">Also worked with</h3>
            <div className="skill-rows">
              {skills.map((group) => (
                <div className="skill-row" key={group.area} style={{ "--c": `var(${group.color})` } as CSSProperties}>
                  <h4>{group.area}</h4>
                  <p>{group.items.join(", ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="work">
          <div className="in">
            <h2>Professional Experience</h2>
            <ExperienceList />
          </div>
        </section>
      </main>

      <footer className="band" id="contact">
        <div className="in contact-content">
          <div className="contact-grid">
            <div className="contact-intro">
              <h2>Let&apos;s work together</h2>
              <p className="lead">
                I&apos;m open to new opportunities, including full-time and contract roles, onsite, hybrid or remote.
              </p>
              <div className="row contact-actions">
                <a className="btn" href={mailto}>Email me about a role</a>
                <a className="btn" href="/resume.docx" download="Rashika-T-Resume.docx">Download resume (DOCX)</a>
              </div>
            </div>
            <dl className="contact-links">
              <div><dt><Mail aria-hidden="true" />Email</dt><dd><a href={mailto}>{contact.email}</a></dd></div>
              <div><dt><Link2 aria-hidden="true" />LinkedIn</dt><dd><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">{contact.linkedinLabel}</a></dd></div>
              <div><dt><CodeXml aria-hidden="true" />GitHub</dt><dd><a href={contact.github} target="_blank" rel="noopener noreferrer">{contact.githubLabel}</a></dd></div>
              <div><dt><Phone aria-hidden="true" />Phone</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
            </dl>
          </div>
          <dl className="contact-summary">
            <div><dt><BriefcaseBusiness aria-hidden="true" />Looking for</dt><dd>{contact.roleInterest}</dd></div>
            <div><dt><MapPin aria-hidden="true" />Location</dt><dd>{contact.location}</dd></div>
            <div><dt><CalendarDays aria-hidden="true" />Availability</dt><dd>{contact.availability}</dd></div>
          </dl>
        </div>
      </footer>

    </>
  );
}
