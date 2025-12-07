import { useState, useEffect } from "react";

export default function Editor({ value, onChange }) {
  return (
    <textarea
      className="w-full h-full p-4 text-lg bg-gray-50 border-r border-gray-200 
                 focus:outline-none"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Start writing in Markdown..."
    />
  );
}
