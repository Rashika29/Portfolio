"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const words = ["Mobile Automation", "Web Automation", "API Testing"];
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

  const experiences = [
    {
      company: "Wells Fargo",
      role: "QA Automation Engineer",
      period: "January 2020 - Present",
      description: "San Leandro, CA",
      responsibilities: [
        "Designed and executed comprehensive end-to-end test strategies for banking applications, covering checking/savings account opening, CD applications, payment transactions, user enrollment/unenrollment, and recipient management",
        "Engineered reusable mobile automation frameworks using JavaScript, Appium, and Cucumber BDD, implementing Page Object Model (POM), reusable components, dynamic selectors, and fallback strategies for maintainable test execution.",
        "Automated critical banking payment workflows, including Send Money, Request Money, QR code transactions, recipient enrollment/unenrollment, and transaction activity validation across iOS and Android platforms.",
        "Developed and maintained Playwright automation frameworks using JavaScript/TypeScript, building reusable test components and automating end-to-end web application workflows.",
      ],
      stack: ["Playwright", "Selenium", "Appium", "JavaScript"],
    },
    {
      company: "Citi Bank",
      role: "QA Engineer",
      period: "November 2021 - June 2023",
      description: "Hyderabad, India",
      responsibilities: [
        "Partnered with business analysts and stakeholders to interpret functional and technical requirements and convert them into detailed test strategies, test plans, and coverage matrices.",
        "Developed and executed automated test scripts using Selenium WebDriver, Java, and TestNG for web applications, ensuring comprehensive test coverage and efficient regression testing.",
        "Implemented API testing using REST Assured and Postman, validating endpoints, request/response payloads, and error handling scenarios.",
        "Collaborated with cross-functional teams to identify and resolve defects, ensuring high-quality software releases.",
      ],
      stack: ["Selenium", "Java", "TestNG"],
    },
    {
      company: "Farmers Insurance",
      role: "QA Engineer",
      period: "November 2020 - October 2021",
      description: "Hyderabad, India",
      responsibilities: [
        "Partnered with business analysts and stakeholders to interpret functional and technical requirements and convert them into detailed test strategies, test plans, and coverage matrices.",
        "Developed and executed automated test scripts using Selenium WebDriver, Java, and TestNG for web applications, ensuring comprehensive test coverage and efficient regression testing.",
        "Implemented API testing using REST Assured and Postman, validating endpoints, request/response payloads, and error handling scenarios.",
        "Collaborated with cross-functional teams to identify and resolve defects, ensuring high-quality software releases.",
      ],
      stack: ["Selenium", "Java", "TestNG"],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center px-6">
        <div className="max-w-6xl mx-auto w-full">
           <h1 className="text-2xl md:text-3xl mb-4 gap-x-4 font-semibold leading-tight">
            Rashika Thalloju
            <br />
            </h1>
            <h2 className="text-2xl md:text-3xl mb-4 gap-x-4 font-semibold leading-tight">
            Email: rashikat92@gmail.com
            <br />
            </h2>

             <h3 className="text-2xl md:text-3xl mb-4 gap-x-4 font-semibold leading-tight">
            Contact number: 123-456-7890
            <br />
            </h3>
          <h2 className="text-2xl md:text-3xl gap-x-4 font-semibold leading-tight">
            SDET | Software Development Engineer in Test
            <br />
            Web & Mobile Automation | API Testing
            <br />
          </h2>

          {/* Typing Animation */}
          <div className="text-cyan-400 mt-6 text-xl font-semibold">
            <span>{text}</span>
            <span className="cursor">|</span>
          </div>

          <p className="mt-8 max-w-3xl text-lg text-gray-400 text-justify">
            QA Automation Engineer 5+ Years Experience
            Building reliable web and mobile automation solutions using JavaScript, Playwright, Cypress, Appium, Selenium, Cucumber BDD, and Java. 
            Experienced in testing critical business workflows, API validation, CI/CD integration, and building scalable automation frameworks. 
            Passionate about delivering high-quality, reliable software through automation, collaboration, and continuous improvement.

          </p>

          <div className="flex flex-wrap gap-4 mt-10 mb-10">
            <a
              href="mailto:rashikat92@gmail.com"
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
              href="/resume.pdf"
              download="My-Resume.pdf"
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
          <div className="grid grid-cols-2 md:grid-cols-8 gap-x-12 gap-y-6 md:gap-x-5 text-center">
            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">5</h2>
              <p className="text-gray-400">Years Exp</p>
            </div>

            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">3</h2>
              <p className="text-gray-400">Companies</p>
            </div>

            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">50+</h2>
              <p className="text-gray-400">Automation Suites</p>
            </div>

            <div>
              <h2 className="text-3xl text-cyan-400 font-bold">20+</h2>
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

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Java",
              "JavaScript",
              "TypeScript",
              "Selenium",
              "Appium",
              "Playwright",
              "WebDriverIO",
              "Cucumber",
              "Jenkins",
              "GitHub Actions",
              "Postman",
              "REST Assured",
              "SuperTest",
              "MySQL",
              "BrowserStack",
            ].map((tech) => (
              <span
                key={tech}
                className="border border-cyan-400 px-4 py-2 rounded-full"
              >
                {tech}
              </span>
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
                {experience.description}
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
          href="mailto:rashikat92@gmail.com"
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          Email
        </a>

        {/* Phone */}
        <a
          href="tel:123-456-7890"
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          Phone
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/rashika-t-15138b1b6/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-cyan-400 rounded-lg px-6 py-4 hover:bg-cyan-400 hover:text-black transition"
        >
          LinkedIn
        </a>

        {/* Download Resume */}
        <a
          href="/resume.pdf"
          download="Rashika-Thalloju-Resume.pdf"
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
