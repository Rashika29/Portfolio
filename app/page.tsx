import type { CSSProperties } from "react";
import CodeTabs from "./components/code-tabs";
import CopyEmail from "./components/copy-email";
import SkillGlobe from "./components/skill-globe";
import StackLayers from "./components/stack-layers";
import StylePicker from "./components/style-picker";
import TypingText from "./components/typing-text";
import { contact, jobs, skills, stats } from "./resume-data";

const mailto = `mailto:${contact.email}`;

export default function Home() {
  return (
    <>
      <div className="top">
        <div className="in">
          <b><a href="#top">{contact.name}</a></b>
          <nav aria-label="Main">
            <a href="#skills">Skills</a>
            <a href="#work">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn" href={mailto}>Email me</a>
        </div>
      </div>

      <header className="band hero" id="top">
        <div className="in">
          <div className="two">
            <div>
              <h1>{contact.name}</h1>
              <p className="sub">Full stack engineer for banking and enterprise web applications</p>
              <TypingText />
              <p className="lead">
                I build responsive React interfaces and the Java and Node.js services behind them, then test, secure and deploy them to the cloud.
              </p>
              <div className="row">
                <a className="btn full" href="#contact">Get in touch</a>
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
          <div className="nums">
            {stats.map((stat) => (
              <div key={stat.label}><b>{stat.value}</b>{stat.label}</div>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="band" id="skills">
          <div className="in">
            <h2>Skills</h2>
            <p className="lead">The tools I’ve used across front end, back end, testing and delivery.</p>
            <div className="list">
              {skills.map((group) => (
                <div className="sk" key={group.area} style={{ "--c": `var(${group.color})` } as CSSProperties}>
                  <h3>{group.area}</h3>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="work">
          <div className="in">
            <h2>Experience</h2>
            <div className="list">
              {jobs.map((job) => (
                <article className="job" key={job.company}>
                  <div>
                    <h3>{job.company}</h3>
                    <p className="m"><b>{job.role}</b><span>{job.period}</span><span>{job.location}</span></p>
                  </div>
                  <div>
                    <p className="o">{job.summary}</p>
                    <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    <p className="t">{job.tech}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="band" id="contact">
        <div className="in">
          <h2>Get in touch</h2>
          <p className="lead">Email, call or message me about full stack, Java or React roles.</p>
          <dl>
            <div><dt>Email</dt><dd><a href={mailto}>{contact.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={contact.phoneHref}>{contact.phone}</a></dd></div>
            <div><dt>LinkedIn</dt><dd><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">{contact.linkedinLabel}</a></dd></div>
          </dl>
          <div className="row">
            <CopyEmail email={contact.email} />
            <a className="btn" href="/resume.docx" download="Rashika-T-Resume.docx">Download resume</a>
            <a className="btn" href="#top">Back to top</a>
          </div>
        </div>
      </footer>

      {/* Remove this line to hide the style and graphic switcher from visitors. */}
      <StylePicker />
    </>
  );
}
