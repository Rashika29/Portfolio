"use client";

import { useState, useEffect } from "react";
import { contact, education, experiences, skills } from "./resume-data";

const words = ["React & TypeScript", "Node.js & Java", "Cloud & DevOps"];

export default function Home() {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [openExperience, setOpenExperience] = useState<number | null>(null);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timer = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < currentWord.length) {
            setText(currentWord.substring(0, text.length + 1));
          } else {
            setDeleting(true);
          }
        } else {
          if (text.length > 0) {
            setText(currentWord.substring(0, text.length - 1));
          } else {
            setDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      deleting ? 60 : text.length === currentWord.length ? 1200 : 100,
    );

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center px-6">
        <div className="max-w-6xl mx-auto w-full">
          <h1 className="text-3xl md:text-5xl mb-4 font-semibold leading-tight">
            {contact.name}
          </h1>
          <h2 className="text-2xl md:text-3xl mb-4 font-semibold leading-tight">
            Full Stack Engineer
            <br />
            React | TypeScript | Node.js | Java | Spring Boot
          </h2>
          <p className="flex flex-wrap gap-x-6 gap-y-2 text-lg text-gray-300">
            <a href={`mailto:${contact.email}`} className="hover:text-cyan-400">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="hover:text-cyan-400">
              {contact.phone}
            </a>
          </p>

          {/* Typing Animation */}
          <div className="text-cyan-400 mt-6 text-xl font-semibold">
            <span>{text}</span>
            <span className="cursor">|</span>
          </div>

          <p className="mt-8 max-w-3xl text-lg text-gray-400 text-justify">
            Full Stack Engineer with 7+ years of experience designing, building,
            testing, deploying, and supporting enterprise web applications across
            banking, financial services, and technology domains. I build
            responsive, accessible user interfaces with React.js and TypeScript,
            the RESTful APIs behind them with Node.js, Java, and Spring Boot, and
            deploy cloud applications on AWS and Microsoft Azure.
          </p>

          <div className="flex flex-wrap gap-4 mt-10 mb-10">
            <a
              href={`mailto:${contact.email}`}
              className="bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-cyan-300 transition"
            >
              Get In Touch
            </a>

            <button
              onClick={() => {
                document.getElementById("experience")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
              className="bg-cyan-400 text-black px-5 py-2 rounded-lg cursor-pointer font-semibold hover:bg-cyan-300 transition"
            >
              View Experience
            </button>

            <a
              href="/resume.docx"
              download="Rashika-Thalloju-Resume.docx"
              className="bg-cyan-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-cyan-300 transition"
            >
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="pt-0 pb-8 px-6">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-3 max-w-xl gap-6 text-center">
            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">7+</h2>
              <p className="text-gray-400">Years Exp</p>
            </div>

            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">{experiences.length}</h2>
              <p className="text-gray-400">Companies</p>
            </div>

            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">50+</h2>
              <p className="text-gray-400">Technologies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-3xl md:text-4xl text-cyan-400 text-center mb-10">
            Technologies
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-gray-700 p-6"
              >
                <h3 className="mb-4 font-semibold">{group.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-400 px-3 py-1 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
     <section id="experience" className="py-16 px-6">
  <div className="max-w-6xl mx-auto w-full">

    <div className="mb-10 text-center">
      <h2 className="text-3xl font-bold">
        Professional Experience
      </h2>

      <p className="mt-4 text-gray-400">
        Explore my professional experience and responsibilities.
      </p>
    </div>

    <div className="space-y-4">

      {experiences.map((experience, index) => (
        <div
          key={experience.company}
          className="rounded-xl border border-gray-700 overflow-hidden"
        >

          {/* Clickable Company Box */}
          <button
            type="button"
            onClick={() =>
              setOpenExperience(
                openExperience === index ? null : index
              )
            }
            aria-expanded={openExperience === index}
            aria-controls={`experience-details-${index}`}
            className="flex w-full cursor-pointer items-center justify-between p-6 text-left transition hover:bg-white/5"
          >
            <div>
              <h3 className="text-xl font-bold">
                {experience.company}
              </h3>

              <p className="mt-2 text-gray-400">
                {experience.role}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {experience.period}
              </p>
            </div>

            <span className="ml-4 text-2xl text-cyan-400">
              {openExperience === index ? "−" : "+"}
            </span>
          </button>

          {/* Expandable Responsibilities */}
          {openExperience === index && (
            <div
              id={`experience-details-${index}`}
              className="border-t border-gray-700 p-6"
            >
              <p className="mb-5 leading-7 text-gray-400">
                {experience.location}
              </p>

              <h4 className="mb-4 font-semibold">
                Key Responsibilities
              </h4>

              <ul className="space-y-3">
                {experience.responsibilities.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm leading-7 text-gray-400"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {experience.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-gray-700 px-3 py-2 text-xs text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>
      ))}

    </div>
  </div>
</section>
      {/* Education Section */}
      <section id="education" className="py-8 px-6">
        <div className="max-w-6xl mx-auto w-full text-center">
          <h2 className="mb-6 text-3xl font-bold">Education</h2>
          <h3 className="text-xl font-semibold">{education.degree}</h3>
          <p className="mt-2 text-gray-400">
            {education.school}, {education.year}
          </p>
        </div>
      </section>

      {/* Contact Section */}
  <section id="contact" className="py-16 px-6">
    <div className="max-w-6xl mx-auto w-full text-center">

      <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-4">
        Get In Touch
      </h2>

      <p className="text-gray-400 mb-10">
        Feel free to reach out for opportunities, collaborations, or just to connect.
      </p>

      <div className="flex flex-wrap justify-center gap-6">

        {/* Email */}
        <a
          href={`mailto:${contact.email}`}
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          Email
        </a>

        {/* Phone */}
        <a
          href={contact.phoneHref}
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          Phone
        </a>

        {/* LinkedIn */}
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          LinkedIn
        </a>

        {/* Download Resume */}
        <a
          href="/resume.docx"
          download="Rashika-Thalloju-Resume.docx"
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          Download Resume
        </a>

      </div>

    </div>
  </section>
    </main>
  );
}
