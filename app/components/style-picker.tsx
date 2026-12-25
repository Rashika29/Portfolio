"use client";

import { useEffect, useState } from "react";

const styles = [["midnight", "Midnight"], ["light", "Light"], ["emerald", "Emerald"]];
const graphics = [["stack", "Layers"], ["globe", "Globe"], ["code", "Code"]];

// The choices are set as data attributes on <html>; globals.css does the rest.
// To change what visitors see first, change the two defaults below.
export default function StylePicker() {
  const [style, setStyle] = useState("midnight");
  const [graphic, setGraphic] = useState("stack");

  useEffect(() => {
    document.documentElement.dataset.style = style;
    document.documentElement.dataset.graphic = graphic;
  }, [style, graphic]);

  return (
    <div id="pick" role="group" aria-label="Preview options">
      <div role="group" aria-label="Style">
        <span>Style</span>
        {styles.map(([id, label]) => <button key={id} type="button" aria-pressed={style === id} onClick={() => setStyle(id)}>{label}</button>)}
      </div>
      <div role="group" aria-label="Graphic">
        <span>Graphic</span>
        {graphics.map(([id, label]) => <button key={id} type="button" aria-pressed={graphic === id} onClick={() => setGraphic(id)}>{label}</button>)}
      </div>
    </div>
  );
}
