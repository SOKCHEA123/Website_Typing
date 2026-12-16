import React from "react";
export default function ResultsHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-white">{title}</h2>
      <p className="text-sm text-stone-400">{subtitle}</p>
    </div>
  );
}