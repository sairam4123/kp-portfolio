"use client";

import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating navbar */}
      <nav
        style={{
          position: "fixed",
          top: "18px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: "36px",
          padding: "12px 36px",
          borderRadius: "9999px",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          background: scrolled
            ? "rgba(8, 1, 1, 0.93)"
            : "rgba(8, 1, 1, 0.78)",
          border: `1px solid rgba(192, 57, 43, ${scrolled ? "0.55" : "0.32"})`,
          boxShadow: scrolled
            ? "0 4px 32px rgba(192, 57, 43, 0.18), 0 1px 0 rgba(192,57,43,0.12) inset"
            : "none",
          transition: "all 0.3s ease",
          whiteSpace: "nowrap",
        }}
        className="hidden sm:flex"
      >
        <a
          href="#about"
          style={{
            color: "#c0392b",
            fontWeight: 700,
            fontSize: "18px",
            letterSpacing: "3px",
            textDecoration: "none",
            fontFamily: "var(--font-geist-mono)",
          }}
        >
          KV
        </a>

        <div
          style={{
            width: "1px",
            height: "16px",
            background: "rgba(192, 57, 43, 0.35)",
          }}
        />

        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              fontSize: "13px",
              color: "#cfc8c8",
              textDecoration: "none",
              letterSpacing: "0.06em",
              fontWeight: 400,
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "#e74c3c")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "#cfc8c8")
            }
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Mobile navbar */}
      <nav
        style={{
          position: "fixed",
          top: "12px",
          left: "16px",
          right: "16px",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderRadius: "16px",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          background: "rgba(8, 1, 1, 0.9)",
          border: "1px solid rgba(192, 57, 43, 0.42)",
          boxShadow: "0 4px 24px rgba(192, 57, 43, 0.12)",
        }}
        className="flex sm:hidden"
      >
        <a
          href="#about"
          style={{
            color: "#c0392b",
            fontWeight: 700,
            fontSize: "18px",
            letterSpacing: "3px",
            textDecoration: "none",
          }}
        >
          KV
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                background: "#c0392b",
                borderRadius: "2px",
                transition: "all 0.25s ease",
                transform:
                  menuOpen
                    ? i === 0
                      ? "rotate(45deg) translate(5px, 5px)"
                      : i === 2
                      ? "rotate(-45deg) translate(5px, -5px)"
                      : "opacity(0) scale(0)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "72px",
            left: "16px",
            right: "16px",
            zIndex: 49,
            background: "rgba(8, 1, 1, 0.97)",
            border: "1px solid rgba(192, 57, 43, 0.42)",
            borderRadius: "16px",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            backdropFilter: "blur(14px)",
          }}
          className="sm:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: "#cfc8c8",
                textDecoration: "none",
                padding: "10px 12px",
                borderRadius: "8px",
                fontSize: "14px",
                letterSpacing: "0.05em",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(192, 57, 43, 0.12)";
                e.currentTarget.style.color = "#e74c3c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#cfc8c8";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
