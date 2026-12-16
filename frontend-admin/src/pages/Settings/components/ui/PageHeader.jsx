// Settings/components/ui/PageHeader.jsx
import React from "react";

export default function PageHeader({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-3 border-b border-stone-800 pb-4">
      {Icon && <Icon className="h-5 w-5 text-amber-400" />}
      <h1 className="text-lg font-semibold text-stone-100">{title}</h1>
    </div>
  );
}