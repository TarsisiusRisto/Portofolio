import { FaDownload } from "react-icons/fa";

export default function DownloadCV() {
  return (
    <a
      href="/assets/CV/CV_TarsisiusRistoA.pdf"
      download="CV_TarsisiusRistoA.pdf"
      className="inline-flex w-auto items-center relative z-10 space-x-2 px-6 py-3 border border-white hover:bg-white hover:text-black text-white rounded-xl shadow-lg transition-all"
    >
      <FaDownload />
      <span>Download CV</span>
    </a>
  );
}