import { useState, useEffect } from "react";
import Editor from "../components/Editor";
import Preview from "../components/Preview";

export default function Home() {
  const [text, setText] = useState("");

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem("blogify-content");
    if (saved) setText(saved);
  }, []);

  // Autosave
  useEffect(() => {
    localStorage.setItem("blogify-content", text);
  }, [text]);

  return (
    <div className="h-screen flex">
      {/* Left Side - Editor */}
      <div className="w-1/2 h-full">
        <Editor value={text} onChange={setText} />
      </div>

      {/* Right Side - Preview */}
      <div className="w-1/2 h-full overflow-auto bg-gray-100">
        <Preview markdown={text} />
      </div>
    </div>
  );
}
