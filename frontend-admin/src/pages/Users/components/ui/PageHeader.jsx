// components/ui/PageHeader.jsx
import React from "react";

export default function PageHeader({ icon: Icon, title, action }) {
  return (
    <div className="flex items-center justify-between border-b border-stone-800 pb-4">
      <div className="flex items-center gap-3">
        {Icon && <Icon className="h-5 w-5 text-amber-400" />}
        <h1 className="text-lg font-semibold text-stone-100">{title}</h1>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}