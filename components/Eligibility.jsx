"use client";

import { useState } from "react";
import { drives, students } from "../data/profile";

// The same rule as PlacementService.getEligibleStudents: cgpa >= the drive's minimum, highest first.
export default function Eligibility() {
  const [i, setI] = useState(4);
  const d = drives[i];
  const eligible = students.filter(([, c]) => c >= d.min);
  return (
    <div className="elig cut">
      <div className="elig-tray" role="radiogroup" aria-label="Pick a drive">
        {drives.map((x, n) => (
          <button key={x.company} type="button" role="radio" aria-checked={n === i}
            className={`tray-key${n === i ? " is-on" : ""}`} onClick={() => setI(n)}>
            {x.company}
          </button>
        ))}
      </div>
      <div className="elig-result" aria-live="polite">
        <p className="elig-figure"><span className="num">{eligible.length}</span> of {students.length}</p>
        <p className="muted">eligible for {d.role}, minimum CGPA {d.min.toFixed(1)}</p>
        <div className="meter" aria-hidden="true">
          {students.map(([n, c]) => <span key={n} className={c >= d.min ? "on" : ""} />)}
        </div>
      </div>
      <ol className="elig-list">
        {eligible.slice(0, 5).map(([n, c]) => (
          <li key={n}><span>{n}</span><code>{c.toFixed(2)}</code></li>
        ))}
      </ol>
      <p className="elig-note">Sample rows from the repo’s sample-data.sql. The names are made up.</p>
    </div>
  );
}
