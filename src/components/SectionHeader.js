import React from "react";

/* Titre de section + trait, comme sur le design d'origine. */
export default function SectionHeader({ title }) {
  return (
    <div className="section-header">
      <h2 className="section-title">{title}</h2>
    </div>
  );
}
