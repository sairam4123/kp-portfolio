"use client";

import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import {
  Mic2,
  Train,
  Lightbulb,
  GraduationCap,
  ChevronRight,
  Mail,
  Phone,
  ExternalLink,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Navbar from "./components/Navbar";

/* ── animation config ── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delay },
  }),
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const cardIn = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

/* ── data ── */
type Project = {
  Icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    Icon: Mic2,
    title: "Podoli",
    subtitle: "AI Podcast Generator",
    description:
      "An AI-powered application that automatically generates podcasts from text using speech synthesis and content processing techniques.",
    tags: ["AI", "Python", "Speech Synthesis", "NLP"],
  },
  {
    Icon: Train,
    title: "AI-Based Train Simulator",
    subtitle: "Smart India Hackathon",
    description:
      "AI-based train simulation system to reduce waiting time and improve railway throughput efficiency through optimized scheduling and traffic management.",
    tags: ["AI", "Simulation", "Optimization", "SIH"],
  },
  {
    Icon: Lightbulb,
    title: "Ideas Tinder",
    subtitle: "AI Idea Generation Platform",
    description:
      "AI-based platform that generates personalized idea suggestions based on user interests and preferences with intelligent recommendation and matching features.",
    tags: ["AI", "Recommendations", "Web Dev"],
  },
];

const skillGroups = [
  { category: "Programming", skills: ["C", "C++", "Python", "Java"] },
  { category: "Databases", skills: ["MySQL", "MongoDB"] },
  { category: "Web Development", skills: ["HTML", "CSS", "JavaScript"] },
];

const achievements = [
  {
    event: "Technical Presentations & Hackathons",
    org: "SRM Institute of Science and Technology",
  },
  {
    event: "Innovation Events & Competitions",
    org: "Anna University",
  },
  {
    event: "Project Presentations & Technical Events",
    org: "K. Ramakrishnan College of Engineering",
  },
  {
    event: "Certifications in AI, Software Development & Innovation",
    org: "Various Institutions",
  },
];

/* ── page ── */
export default function Home() {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], [0, -70]);
  const heroOpacity = useTransform(scrollY, [0, 450], [1, 0]);

  return (
    <div
      style={{ background: "#0d0d0d", color: "#f0ecec", minHeight: "100vh" }}
    >
      <Navbar />

      {/* ── HERO ── */}
      <section
        id="about"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* decorative glows */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "700px",
            height: "500px",
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(139,0,0,0.22) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: "10%",
            right: "5%",
            width: "400px",
            height: "400px",
            background:
              "radial-gradient(ellipse at 60% 60%, rgba(192,57,43,0.07) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />

        {/* parallax wrapper */}
        <motion.div
          style={{
            maxWidth: "1100px",
            width: "100%",
            position: "relative",
            zIndex: 1,
            y: heroY,
            opacity: heroOpacity,
            display: "flex",
            alignItems: "center",
            gap: "clamp(40px, 6vw, 96px)",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          {/* ── portrait ── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            custom={0}
            viewport={{ once: true }}
            style={{
              position: "relative",
              flexShrink: 0,
            }}
          >
            {/* outer glow ring */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: "-8px",
                borderRadius: "22px",
                background:
                  "radial-gradient(ellipse at 60% 30%, rgba(192,57,43,0.35) 0%, transparent 70%)",
                filter: "blur(12px)",
                zIndex: 0,
              }}
            />
            {/* border frame */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "18px",
                padding: "3px",
                background:
                  "linear-gradient(135deg, rgba(192,57,43,0.7) 0%, rgba(122,0,0,0.3) 50%, rgba(192,57,43,0.15) 100%)",
                boxShadow:
                  "0 0 40px rgba(192,57,43,0.25), 0 24px 64px rgba(0,0,0,0.6)",
              }}
            >
              <div
                style={{
                  borderRadius: "15px",
                  overflow: "hidden",
                  width: "clamp(220px, 28vw, 340px)",
                  aspectRatio: "3/4",
                  position: "relative",
                  background: "#0d0d0d",
                }}
              >
                <Image
                  src="/portrait.jpeg"
                  alt="Karpaga Vinayagam S"
                  fill
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                  priority
                />
              </div>
            </div>
          </motion.div>

          {/* ── text content ── */}
          <div style={{ flex: 1, minWidth: "280px" }}>
            {/* eyebrow */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.1}
              viewport={{ once: true }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(192,57,43,0.1)",
                border: "1px solid rgba(192,57,43,0.35)",
                borderRadius: "9999px",
                padding: "6px 18px",
                marginBottom: "28px",
              }}
            >
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#c0392b",
                  display: "inline-block",
                  boxShadow: "0 0 8px rgba(192,57,43,0.8)",
                }}
              />
              <span
                style={{
                  fontSize: "12px",
                  letterSpacing: "0.12em",
                  color: "#c0392b",
                  fontWeight: 500,
                  textTransform: "uppercase",
                }}
              >
                B.Tech Information Technology · 2023–2027
              </span>
            </motion.div>

            {/* name */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.18}
              viewport={{ once: true }}
              style={{
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.08,
                marginBottom: "20px",
                background:
                  "linear-gradient(135deg, #f0ecec 0%, #c8c0c0 60%, #8a8080 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Karpaga Vinayagam S
            </motion.h1>

            {/* tagline */}
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.26}
              viewport={{ once: true }}
              style={{
                fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
                color: "#8a8080",
                lineHeight: 1.75,
                maxWidth: "480px",
                marginBottom: "40px",
              }}
            >
              Motivated developer skilled in{" "}
              <span style={{ color: "#c0392b" }}>AI-powered applications</span>,
              problem-solving, and web technologies. Building intelligent
              systems that make a real-world impact.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              custom={0.34}
              viewport={{ once: true }}
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <motion.a
                href="#projects"
                whileHover={{
                  backgroundColor: "#e74c3c",
                  y: -2,
                  boxShadow: "0 6px 28px rgba(231,76,60,0.45)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "#c0392b",
                  color: "#fff",
                  padding: "13px 28px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  boxShadow: "0 4px 20px rgba(192,57,43,0.35)",
                }}
              >
                View Projects
                <ArrowRight size={14} />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{
                  borderColor: "rgba(192,57,43,0.55)",
                  color: "#e74c3c",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "transparent",
                  color: "#f0ecec",
                  padding: "13px 28px",
                  borderRadius: "9999px",
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "rgba(240,236,236,0.2)",
                }}
              >
                Get in Touch
              </motion.a>
            </motion.div>
          </div>

          {/* scroll indicator — full width, below both columns */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            custom={0.5}
            viewport={{ once: true }}
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "8px",
              opacity: 0.4,
              marginTop: "24px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#8a8080",
              }}
            >
              scroll
            </span>
            <div
              style={{
                width: "1px",
                height: "40px",
                background:
                  "linear-gradient(to bottom, rgba(192,57,43,0.7), transparent)",
              }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── PROJECTS ── */}
      <section
        id="projects"
        style={{ padding: "96px 24px", maxWidth: "1100px", margin: "0 auto" }}
      >
        <SectionHeader label="Work" title="Projects" />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
            marginTop: "48px",
          }}
        >
          {projects.map(({ Icon, title, subtitle, description, tags }, i) => (
            <motion.div
              key={i}
              variants={cardIn}
              whileHover={{
                y: -6,
                boxShadow: "0 16px 48px rgba(192,57,43,0.22)",
                borderColor: "rgba(192,57,43,0.55)",
              }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              style={{
                background: "#130303",
                borderWidth: "1px",
                borderStyle: "solid",
                borderColor: "rgba(192,57,43,0.22)",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* top accent */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "28px",
                  right: "28px",
                  height: "2px",
                  background:
                    "linear-gradient(90deg, #c0392b, rgba(192,57,43,0.1))",
                  borderRadius: "0 0 2px 2px",
                }}
              />

              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "12px",
                  background: "rgba(192,57,43,0.1)",
                  border: "1px solid rgba(192,57,43,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#c0392b",
                }}
              >
                <Icon size={24} strokeWidth={1.5} />
              </div>

              <div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#f0ecec",
                    marginBottom: "4px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {title}
                </h3>
                <span
                  style={{
                    fontSize: "12px",
                    color: "#c0392b",
                    fontWeight: 500,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {subtitle}
                </span>
              </div>

              <p
                style={{
                  fontSize: "14px",
                  color: "#8a8080",
                  lineHeight: 1.75,
                  flexGrow: 1,
                }}
              >
                {description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="skill-tag"
                    style={{
                      fontSize: "11px",
                      padding: "4px 12px",
                      borderRadius: "9999px",
                      background: "rgba(192,57,43,0.1)",
                      border: "1px solid rgba(192,57,43,0.25)",
                      color: "#c0a0a0",
                      letterSpacing: "0.05em",
                      cursor: "default",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── SKILLS ── */}
      <section
        id="skills"
        style={{
          padding: "96px 24px",
          background: "rgba(19,3,3,0.5)",
          borderTop: "1px solid rgba(192,57,43,0.1)",
          borderBottom: "1px solid rgba(192,57,43,0.1)",
        }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <SectionHeader label="Stack" title="Technical Skills" />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "36px",
              marginTop: "48px",
            }}
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.category}
                variants={cardIn}
                whileHover={{
                  borderColor: "rgba(192,57,43,0.45)",
                  boxShadow: "0 8px 32px rgba(192,57,43,0.12)",
                }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                style={{
                  background: "#130303",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "rgba(192,57,43,0.2)",
                  borderRadius: "16px",
                  padding: "28px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* top accent line */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "28px",
                    right: "28px",
                    height: "2px",
                    background:
                      "linear-gradient(90deg, #c0392b, rgba(192,57,43,0.08))",
                    borderRadius: "0 0 2px 2px",
                  }}
                />

                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#c0392b",
                    fontWeight: 600,
                    marginBottom: "20px",
                  }}
                >
                  {group.category}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{
                        backgroundColor: "rgba(192,57,43,0.22)",
                        color: "#e74c3c",
                        borderColor: "rgba(192,57,43,0.5)",
                      }}
                      transition={{ duration: 0.15 }}
                      style={{
                        padding: "8px 18px",
                        borderRadius: "9999px",
                        backgroundColor: "#160404",
                        borderWidth: "1px",
                        borderStyle: "solid",
                        borderColor: "rgba(192,57,43,0.28)",
                        color: "#d4cece",
                        fontSize: "14px",
                        fontWeight: 500,
                        cursor: "default",
                        letterSpacing: "0.02em",
                        display: "inline-block",
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <SectionHeader label="Background" title="Education" />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            custom={0}
            viewport={{ once: true, amount: 0.2 }}
            style={{
              marginTop: "48px",
              background: "#130303",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: "rgba(192,57,43,0.28)",
              borderRadius: "20px",
              padding: "40px",
              display: "flex",
              gap: "32px",
              alignItems: "flex-start",
              flexWrap: "wrap",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "300px",
                height: "300px",
                background:
                  "radial-gradient(ellipse at 90% 10%, rgba(192,57,43,0.07) 0%, transparent 60%)",
                pointerEvents: "none",
              }}
            />

            <div
              style={{
                background: "rgba(192,57,43,0.12)",
                border: "1px solid rgba(192,57,43,0.35)",
                borderRadius: "14px",
                padding: "18px",
                flexShrink: 0,
                color: "#c0392b",
              }}
            >
              <GraduationCap size={36} strokeWidth={1.4} />
            </div>

            <div style={{ flex: 1, minWidth: "200px" }}>
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#f0ecec",
                  marginBottom: "6px",
                  letterSpacing: "-0.01em",
                }}
              >
                Bachelor of Technology
              </h3>
              <p
                style={{
                  color: "#c0392b",
                  fontWeight: 600,
                  fontSize: "14px",
                  marginBottom: "14px",
                }}
              >
                Information Technology
              </p>
              <p
                style={{
                  fontSize: "16px",
                  color: "#c8c0c0",
                  marginBottom: "20px",
                  fontWeight: 500,
                }}
              >
                Mookambikai College of Engineering
              </p>

              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
                <Stat label="Duration" value="2023 – 2027" />
                <Stat label="CGPA" value="8.37 / 10" highlight />
                <Stat label="Location" value="Tamil Nadu, India" />
              </div>
            </div>
          </motion.div>

          {/* achievements */}
          <div style={{ marginTop: "32px" }}>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#c0392b",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              Achievements & Certifications
            </p>
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "14px",
              }}
            >
              {achievements.map((item, i) => (
                <motion.div
                  key={i}
                  variants={cardIn}
                  style={{
                    background: "#130303",
                    borderWidth: "1px",
                    borderStyle: "solid",
                    borderColor: "rgba(192,57,43,0.18)",
                    borderRadius: "12px",
                    padding: "18px 20px",
                    display: "flex",
                    gap: "14px",
                    alignItems: "flex-start",
                  }}
                >
                  <ChevronRight
                    size={16}
                    strokeWidth={2.5}
                    style={{
                      color: "#c0392b",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  />
                  <div>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#d4cece",
                        fontWeight: 500,
                        marginBottom: "4px",
                      }}
                    >
                      {item.event}
                    </p>
                    <p style={{ fontSize: "12px", color: "#6a6060" }}>
                      {item.org}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        style={{
          padding: "96px 24px 80px",
          borderTop: "1px solid rgba(192,57,43,0.1)",
          background: "rgba(19,3,3,0.4)",
        }}
      >
        <div
          style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}
        >
          <SectionHeader label="Say Hello" title="Get in Touch" centered />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            custom={0.1}
            viewport={{ once: true }}
            style={{
              color: "#8a8080",
              fontSize: "15px",
              lineHeight: 1.75,
              marginTop: "16px",
              marginBottom: "48px",
            }}
          >
            I&apos;m open to internships, collaborations, and interesting
            projects. Feel free to reach out!
          </motion.p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              alignItems: "center",
            }}
          >
            <ContactLink
              href="mailto:karpagavinayagamhcr@gmail.com"
              Icon={Mail}
              label="karpagavinayagamhcr@gmail.com"
            />
            <ContactLink
              href="tel:+918668145791"
              Icon={Phone}
              label="+91 86681 45791"
            />
            <ContactLink
              href="https://www.linkedin.com/in/karpaga-vinayagam-s-90a019371"
              Icon={ExternalLink}
              label="linkedin.com/in/karpaga-vinayagam-s"
              external
            />
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid rgba(192,57,43,0.12)",
          padding: "24px",
          textAlign: "center",
          color: "#4a4040",
          fontSize: "13px",
          letterSpacing: "0.04em",
        }}
      >
        © 2025 Karpaga Vinayagam S · Built with Next.js
      </footer>
    </div>
  );
}

/* ── reusable components ── */

function SectionHeader({
  label,
  title,
  centered = false,
}: {
  label: string;
  title: string;
  centered?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      custom={0}
      viewport={{ once: true }}
      style={{ textAlign: centered ? "center" : "left" }}
    >
      <p
        style={{
          fontSize: "11px",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "#c0392b",
          fontWeight: 600,
          marginBottom: "10px",
        }}
      >
        {label}
      </p>
      <h2
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
          fontWeight: 800,
          color: "#f0ecec",
          letterSpacing: "-0.02em",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: "40px",
          height: "3px",
          background: "linear-gradient(90deg, #c0392b, rgba(192,57,43,0.2))",
          borderRadius: "2px",
          marginTop: "14px",
          marginLeft: centered ? "auto" : 0,
          marginRight: centered ? "auto" : 0,
        }}
      />
    </motion.div>
  );
}

function Stat({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <p
        style={{
          fontSize: "11px",
          color: "#6a6060",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          marginBottom: "4px",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: "16px",
          fontWeight: 700,
          color: highlight ? "#c0392b" : "#d4cece",
        }}
      >
        {value}
      </p>
    </div>
  );
}

function ContactLink({
  href,
  Icon,
  label,
  external = false,
}: {
  href: string;
  Icon: LucideIcon;
  label: string;
  external?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      variants={cardIn}
      whileHover={{
        borderColor: "rgba(192,57,43,0.55)",
        color: "#e74c3c",
        backgroundColor: "rgba(192,57,43,0.08)",
      }}
      transition={{ duration: 0.18 }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        backgroundColor: "#130303",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "rgba(192,57,43,0.22)",
        borderRadius: "12px",
        padding: "16px 28px",
        color: "#c8c0c0",
        textDecoration: "none",
        fontSize: "14px",
        width: "100%",
        maxWidth: "380px",
      }}
    >
      <Icon size={18} style={{ color: "#c0392b", flexShrink: 0 }} />
      {label}
    </motion.a>
  );
}
