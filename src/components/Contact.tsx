import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import type { Language } from "../types";
import SectionHeading from "./SectionHeading";
import "./Contact.css";

const username = "abodihb";
const email = "abdulrahmanbadawi034@gmail.com";
const contactCopy = {
  en: {
    label: "GET IN TOUCH",
    title: "Let's Connect",
    description: "I'm always open to connecting with developers, sharing ideas, collaborating on projects, and exploring new technologies. Feel free to reach out!",
    linkedin: "Connect on LinkedIn",
    github: "Explore my GitHub",
    email: "Send me an email",
    copy: "Copy Discord username",
    copied: "Discord username copied!",
    failed: "Couldn't copy. Select and copy the username above.",
    newTab: "opens in a new tab",
  },
  ar: {
    label: "تواصل معي",
    title: "لنتواصل",
    description: "يسعدني دائمًا التواصل مع المطورين، وتبادل الأفكار، والتعاون في المشاريع، واستكشاف التقنيات الجديدة. لا تتردد في التواصل معي!",
    linkedin: "تواصل معي عبر LinkedIn",
    github: "استكشف مشاريعي على GitHub",
    email: "راسلني عبر البريد الإلكتروني",
    copy: "نسخ اسم مستخدم Discord",
    copied: "تم نسخ اسم مستخدم Discord!",
    failed: "تعذر النسخ. حدد اسم المستخدم أعلاه وانسخه.",
    newTab: "يفتح في علامة تبويب جديدة",
  },
} satisfies Record<Language, Record<string, string>>;

function DiscordIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52c-.21.38-.46.89-.63 1.29a18.4 18.4 0 0 0-5.42 0c-.17-.4-.43-.91-.64-1.29a19.7 19.7 0 0 0-4.89 1.53C.76 8.94-.08 13.39.34 17.78a19.9 19.9 0 0 0 6 3.03c.49-.66.92-1.35 1.29-2.08-.71-.27-1.39-.6-2.04-.98l.5-.39c3.93 1.82 8.2 1.82 12.08 0l.5.39c-.65.38-1.34.71-2.05.98.37.73.8 1.43 1.29 2.08a19.8 19.8 0 0 0 6-3.03c.5-5.09-.85-9.5-3.59-13.41ZM8.02 15.1c-1.18 0-2.15-1.08-2.15-2.41s.95-2.42 2.15-2.42c1.21 0 2.17 1.09 2.15 2.42 0 1.33-.95 2.41-2.15 2.41Zm7.96 0c-1.18 0-2.15-1.08-2.15-2.41s.95-2.42 2.15-2.42c1.21 0 2.17 1.09 2.15 2.42 0 1.33-.94 2.41-2.15 2.41Z" />
    </svg>
  );
}

export default function Contact({ language }: { language: Language }) {
  const t = contactCopy[language];
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copyUsername() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(username);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    resetTimer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  const links = [
    { name: "LinkedIn", value: "Abdulrahman Badawi", href: "https://www.linkedin.com/in/abdulrahman-badawi-651907445/", Icon: LinkedInIcon, label: t.linkedin },
    { name: "GitHub", value: "Abdulrahman2127", href: "https://github.com/Abdulrahman2127", Icon: GitHubIcon, label: t.github },
  ];

  return (
    <section id="contact" className="section container contact-section" aria-label={t.title}>
      <SectionHeading label={t.label} title={t.title} description={t.description} />
      <div className="contact-grid">
        {links.map(({ name, value, href, Icon, label }) => (
          <a className="contact-card" key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (${t.newTab})`}>
            <span className="contact-icon"><Icon aria-hidden="true" /></span>
            <h3>{name}</h3>
            <p className="contact-value" dir="ltr">{value}</p>
            <span className="contact-action">{label}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
        ))}
        <article className="contact-card">
          <span className="contact-icon"><DiscordIcon /></span>
          <h3>Discord</h3>
          <p className="contact-value" dir="ltr">{username}</p>
          <button type="button" className="contact-action contact-copy" onClick={copyUsername} aria-label={`${t.copy}: ${username}`}>
            {t.copy}{status === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          </button>
          <p className="contact-status" role="status" aria-live="polite" aria-atomic="true">{status === "idle" ? "" : t[status]}</p>
        </article>
        <a className="contact-card" href={`mailto:${email}`} aria-label={`${t.email}: ${email}`}>
          <span className="contact-icon"><Mail aria-hidden="true" /></span>
          <h3>Email</h3>
          <p className="contact-value" dir="ltr">{email}</p>
          <span className="contact-action">{t.email}<ArrowUpRight size={16} aria-hidden="true" /></span>
        </a>
      </div>
    </section>
  );
}
