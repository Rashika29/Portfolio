"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email address");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email address copied");
    } catch {
      setLabel("Copy blocked: select the address instead");
    }
  };

  return <button type="button" className="full" onClick={copy}>{label}</button>;
}
