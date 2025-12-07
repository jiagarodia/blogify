import ReactMarkdown from "react-markdown";

export default function Preview({ markdown }) {
  return (
    <div className="w-full h-full p-6 prose max-w-none overflow-auto bg-white">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
