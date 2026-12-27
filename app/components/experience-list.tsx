"use client";

import { useState } from "react";
import { jobs } from "../resume-data";

export default function ExperienceList() {
  const [openCompany, setOpenCompany] = useState<string | null>(null);

  return (
    <div className="list">
      {jobs.map((job, index) => {
        const isOpen = openCompany === job.company;
        const detailsId = `job-details-${index}`;

        return (
          <article className="job" id={`experience-${index}`} key={job.company}>
            <button
              type="button"
              className="job-toggle"
              aria-expanded={isOpen}
              aria-controls={detailsId}
              onClick={() => setOpenCompany(isOpen ? null : job.company)}
            >
              <span className="job-role" role="heading" aria-level={3}>{job.role}</span>
              <span className="job-company">{job.company}</span>
              <span className="job-period">
                <span className="job-period-dot" aria-hidden="true" />
                {job.period}
              </span>
            </button>
            <div className="job-details" id={detailsId} hidden={!isOpen}>
              <p className="o">{job.summary}</p>
              <p className="job-location">{job.location}</p>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <p className="t">{job.tech}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
