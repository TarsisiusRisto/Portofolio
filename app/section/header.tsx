'use client'
import { useEffect, useState } from "react";

export const Header = () => {
  const [activeSection, setActiveSection] = useState("");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const isWhite = hovered || activeSection !== "";

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-5 left-0 mt-2 w-full flex justify-center items-center py-2 z-50">
      <nav
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`flex gap-1 p-0.5 border rounded-full transition-colors duration-300
          ${isWhite
            ? "bg-white text-black border-gray-200"
            : "bg-white/10 text-white border-white/15 backdrop-blur-md"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold transition duration-300 ${
              activeSection === link.id
                ? "bg-black text-white"
                : "hover:bg-black/10"
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
};
