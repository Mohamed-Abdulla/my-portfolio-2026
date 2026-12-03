import React from "react";
import Link from "next/link";
import { resumeInfo, experienceTimeline } from "../../data/portfolioData";
import PrintButton from "../../components/ui/PrintButton";
import {
  Download,
  ArrowLeft,
  Mail,
  Phone,
  Globe,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Award,
  Sparkles,
  Code2,
  FolderGit2,
  CheckCircle2,
  Languages,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaPenNib } from "react-icons/fa";

function RenderBulletText({ text }: { text: string }) {
  if (text.startsWith("**") && text.includes("**:")) {
    const splitIndex = text.indexOf("**:", 2);
    const prefix = text.slice(2, splitIndex + 1);
    const rest = text.slice(splitIndex + 3);
    return (
      <span>
        <strong className="font-bold text-white print:text-black">{prefix}</strong>
        {rest}
      </span>
    );
  }
  if (text.startsWith("**") && text.includes("**")) {
    const splitIndex = text.indexOf("**", 2);
    const prefix = text.slice(2, splitIndex);
    const rest = text.slice(splitIndex + 2);
    return (
      <span>
        <strong className="font-bold text-white print:text-black">{prefix}</strong>
        {rest}
      </span>
    );
  }
  return <span>{text}</span>;
}

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#090C10] text-slate-100 py-10 px-4 sm:px-6 print:bg-white print:text-black print:p-0 print:m-0">
      {/* Floating Action Header (Hidden on Print) */}
      <div className="max-w-4xl mx-auto mb-8 flex items-center justify-between no-print bg-[#0d121a]/90 backdrop-blur-md border border-slate-800/80 p-4 rounded-2xl sticky top-4 z-40 shadow-xl">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-[#10B981] transition-colors uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4 text-[#10B981]" /> Back to Portfolio
        </Link>
        <div className="flex gap-2.5">
          <PrintButton />
          <a
            href="/assets/Mohamed-Abdulla-Resume.pdf"
            download="Mohamed-Abdulla-Resume.pdf"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#10B981] to-[#F59E0B] hover:opacity-90 text-[#090C10] font-extrabold text-xs uppercase tracking-wider transition-all shadow-md shadow-[#10B981]/20"
          >
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>
      </div>

      {/* Main Resume Sheet Container (ModernCV Banking Style) */}
      <main className="max-w-4xl mx-auto bg-[#0d121a] border border-slate-800/80 rounded-3xl p-6 sm:p-12 print:border-none print:p-0 print:bg-white print:text-black shadow-2xl print:shadow-none print-container">
        {/* ================= HEADER ================= */}
        <header className="border-b border-slate-800/80 pb-6 mb-7 text-center print:border-slate-300 print:pb-4 print:mb-5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display text-white print:text-black mb-2">
            {resumeInfo.name}
          </h1>

          <p className="text-sm sm:text-base font-bold text-[#10B981] print:text-black mb-1">
            {resumeInfo.title}
          </p>

          <p className="text-xs sm:text-[13px] text-[#F59E0B]/90 print:text-slate-700 font-medium mb-3.5">
            {resumeInfo.subtitle}
          </p>

          {/* Contact Bar */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-300 print:text-slate-800">
            <a
              href={`mailto:${resumeInfo.email}`}
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>{resumeInfo.email}</span>
            </a>
            <span className="text-slate-600 print:text-slate-400">·</span>
            <a
              href={`tel:${resumeInfo.phone}`}
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>{resumeInfo.phone}</span>
            </a>
            <span className="text-slate-600 print:text-slate-400">·</span>
            <a
              href={resumeInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <FaGithub className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>GitHub</span>
            </a>
            <span className="text-slate-600 print:text-slate-400">·</span>
            <a
              href={resumeInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <FaLinkedin className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>LinkedIn</span>
            </a>
            <span className="text-slate-600 print:text-slate-400">·</span>
            <a
              href={resumeInfo.hashnode}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <FaPenNib className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>Hashnode</span>
            </a>
            <span className="text-slate-600 print:text-slate-400">·</span>
            <a
              href={resumeInfo.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[#10B981] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-slate-400 print:text-black" />
              <span>Portfolio</span>
            </a>
          </div>

          {/* Published Apps Sub-header (only rendered if non-empty) */}
          {resumeInfo.publishedApps.length > 0 && (
            <div className="flex items-center justify-center gap-3 text-xs mt-3 pt-3 border-t border-slate-800/50 print:border-slate-200">
              {resumeInfo.publishedApps.map((app, idx) => (
                <React.Fragment key={app.name}>
                  {idx > 0 && <span className="text-slate-600 print:text-slate-400">·</span>}
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#10B981] hover:underline print:text-black"
                  >
                    <span>{app.name}</span>
                    <ExternalLink className="w-3 h-3 opacity-70" />
                  </a>
                </React.Fragment>
              ))}
            </div>
          )}
        </header>

        {/* ================= 1. PROFILE ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-2.5 flex items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Profile
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed text-justify">
            {resumeInfo.profileSummary}
          </p>
        </section>

        {/* ================= 2. SELECTED ENGINEERING HIGHLIGHTS ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-2.5 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Selected Engineering Highlights
            </h2>
          </div>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
            {resumeInfo.selectedHighlights.map((highlight, idx) => (
              <li key={idx}>
                <RenderBulletText text={highlight} />
              </li>
            ))}
          </ul>
        </section>

        {/* ================= 3. PROFESSIONAL EXPERIENCE ================= */}
        <section className="mb-7 print:mb-5">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-4 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Professional Experience
            </h2>
          </div>

          <div className="flex flex-col gap-6 print:gap-4">
            {experienceTimeline.map((exp) => {
              const work = exp.works[0];
              return (
                <div key={work.company} className="flex flex-col print-page-break-avoid">
                  {/* ModernCV Banking Row: Role / Location on left, Company / Dates on right */}
                  <div className="flex flex-row justify-between items-baseline mb-2">
                    <div>
                      <span className="text-sm sm:text-base font-bold text-white print:text-black">
                        {work.role}
                      </span>
                      <span className="block text-xs italic text-slate-400 print:text-slate-700">
                        {work.location}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm sm:text-base font-bold text-white print:text-black">
                        {work.company}
                      </span>
                      <span className="block text-xs italic text-[#F59E0B]/90 print:text-slate-700">
                        {work.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
                    {work.desc.map((bullet, idx) => (
                      <li key={idx}>
                        <RenderBulletText text={bullet} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= 4. INDEPENDENT PROJECTS ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <FolderGit2 className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Independent Projects
            </h2>
          </div>

          <div className="flex flex-col gap-4 print:gap-3">
            {resumeInfo.independentProjects.map((proj) => (
              <div key={proj.title} className="flex flex-col">
                <div className="flex flex-wrap items-baseline gap-2 mb-1.5">
                  <span className="text-sm sm:text-base font-bold text-white print:text-black">
                    {proj.title}
                  </span>
                  <span className="text-xs sm:text-sm italic text-slate-400 print:text-slate-700">
                    · {proj.subtitle}
                  </span>
                </div>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
                  {proj.bullets.map((b, idx) => (
                    <li key={idx}>
                      <RenderBulletText text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 5. SKILLS ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <Code2 className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs sm:text-sm print:grid-cols-2">
            {resumeInfo.skillsCategories.map((group) => (
              <div key={group.category} className="flex items-start gap-1.5 leading-relaxed">
                <span className="text-[#10B981] print:text-black shrink-0">•</span>
                <p className="text-slate-300 print:text-black">
                  <strong className="font-bold text-white print:text-black">{group.category}:</strong>{" "}
                  {group.skills.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 6. LICENSES & CERTIFICATIONS ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Licenses & Certifications
            </h2>
          </div>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
            {resumeInfo.certifications.map((cert, idx) => (
              <li key={idx}>
                <strong className="font-bold text-white print:text-black">{cert.title}</strong>{" "}
                <span className="text-slate-400 print:text-slate-700">· {cert.issuer}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ================= 7. AWARDS & ACHIEVEMENTS ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Awards & Achievements
            </h2>
          </div>
          <ul className="list-disc pl-5 flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
            {resumeInfo.awards.map((award, idx) => (
              <li key={idx}>
                <RenderBulletText text={award} />
              </li>
            ))}
          </ul>
        </section>

        {/* ================= 8. EDUCATION ================= */}
        <section className="mb-7 print:mb-5 print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Education
            </h2>
          </div>

          <div className="flex flex-col gap-3.5">
            {resumeInfo.education.map((edu) => (
              <div key={edu.degree} className="flex justify-between items-baseline gap-4 text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-white print:text-black block">
                    {edu.degree}
                  </span>
                  <span className="italic text-slate-400 print:text-slate-700 block">
                    {edu.location}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-white print:text-black block">
                    {edu.institution}
                  </span>
                  <span className="italic text-[#F59E0B]/90 print:text-slate-700 block">
                    {edu.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 9. INTERESTS & LANGUAGES ================= */}
        <section className="print-page-break-avoid">
          <div className="border-b border-slate-800/80 print:border-black pb-1 mb-3 flex items-center gap-2">
            <Languages className="w-4 h-4 text-[#F59E0B] print:hidden" />
            <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#10B981] print:text-black">
              Interests & Languages
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 print:text-black leading-relaxed">
            {resumeInfo.interests.join(" · ")}{" "}
            <span className="mx-2 text-slate-600 print:text-slate-400">|</span>{" "}
            {resumeInfo.languages.join(" · ")}
          </p>
        </section>
      </main>
    </div>
  );
}
