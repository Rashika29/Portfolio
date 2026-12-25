"use client";

import { useEffect, useState } from "react";

const words = ["React.js and TypeScript", "Java and Spring Boot", "Node.js and Express.js", "Kafka and RabbitMQ", "AWS, Azure and GCP"];

export default function TypingText() {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let word = 0;
    let length = words[0].length;
    let deleting = true;
    let timer = setTimeout(step, 2200);

    function step() {
      length += deleting ? -1 : 1;
      setText(words[word].slice(0, length));
      let delay = deleting ? 20 : 45;
      if (deleting && length === 0) {
        deleting = false;
        word = (word + 1) % words.length;
      } else if (!deleting && length === words[word].length) {
        deleting = true;
        delay = 2200;
      }
      timer = setTimeout(step, delay);
    }
    return () => clearTimeout(timer);
  }, []);

  return <p className="type" aria-hidden="true"><span>{text}</span><i /></p>;
}
