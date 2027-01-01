import { useLanguage } from "@/lib/LanguageContext";
import { orderCertificates } from "@/lib/certificate-order";
import pmpBadge from "@/assets/pmp-badge.jpeg";

const PMI = [
  { name: "Business Continuity", issuer: "Project Management Institute", year: "2025" },
  { name: "Data Landscape of GenAI for Project Managers", issuer: "Project Management Institute", year: "2024" },
  { name: "Generative AI Overview for Project Managers", issuer: "Project Management Institute", year: "2023" },
  { name: "Project Management for Beginners", issuer: "Project Management Institute", year: "2023" },
];

const PROFESSIONAL = [
  { name: "INTERNATIONAL COACH", issuer: "CoachingUP University", year: "21.12.2026", details: "66.5 hours of live training, including 60 hours studying Core Competencies according to ICF standards.", detailsKa: "66.5 საათი ცოცხალი ტრენინგი, მათ შორის 60 საათი ძირითადი კომპეტენციების შესწავლა ICF-ის სტანდარტების შესაბამისად." },
  { name: "ინოვაციების ბანაკი - ექსპერტი", issuer: "JA Georgia", year: "26.12.2026", details: "Participation as an expert: sharing professional knowledge and experience, supporting innovative ideas and strengthening entrepreneurial skills in young people.", detailsKa: "ექსპერტის სტატუსით მონაწილეობა, პროფესიული ცოდნისა და გამოცდილების გაზიარება, ინოვაციური იდეების განვითარება და ახალგაზრდებში სამეწარმეო უნარების გაძლიერება." },
  { name: "ინოვაციების ბანაკი - ჟიურის წევრი", issuer: "JA Georgia", year: "26.12.2026", details: "Participation as a jury member: professional and objective evaluation of students’ innovative ideas and supporting entrepreneurial aspirations in young people.", detailsKa: "ჟიურის წევრის სტატუსით მონაწილეობა, მოსწავლეთა ინოვაციური იდეების პროფესიული და ობიექტური შეფასება და ახალგაზრდებში სამეწარმეო მისწრაფებების განვითარება." },
  { name: "Mastering the Art of Cross-Functional Collaboration", issuer: "University of Colorado System", year: "2026" },
  { name: "Executive Leadership", issuer: "LinkedIn", year: "2025" },
  { name: "Becoming an Agile Coach", issuer: "LinkedIn Learning", year: "2025" },
  { name: "Leveraging Generative AI for Project Management", issuer: "LinkedIn", year: "2025" },
  { name: "Radical Product Thinking: Vision Setting", issuer: "Pendo.io", year: "2025" },
  { name: "Megaprojects Conference 2025", issuer: "P3GQA", year: "2025" },
  { name: "Scrum for Beginners + Scrum Master Certification Prep", issuer: "Udemy", year: "2023" },
  { name: "General Management", issuer: "Georgian Institute of Public Affairs (GIPA)", year: "2018–2019" },
  { name: "Communication Psychology & Interpersonal Relationships", issuer: "GIPA", year: "2022" },
  { name: "Personal & Professional Competence Development", issuer: "Academy of the Ministry of Finance", year: "2023" },
  { name: "Standards of Investors Service", issuer: "Ministry of Development Funds, Republic of Poland", year: "2023" },
  { name: "საზოგადოებრივი მონაწილეობა ადგილობრივი განვითარებისთვის", issuer: "სამოქალაქო საზოგადოების ინსტიტუტი", year: "2022–2023" },
  { name: "Inventory Management in Public Organizations", issuer: "Public Audit Institute", year: "2022" },
];

const EDUCATION = [
  { name: "საერთაშორისო ბიზნესის მენეჯმენტი - მაგისტრი", issuer: "Caucasus International University", year: "2025 – დღემდე" },
  { name: "ბიზნეს ადმინისტრირება და ფინანსები - ბაკალავრი", issuer: "Gori State Teaching University", year: "2007–2011" },
];

const ALL_CERTS = orderCertificates([...PMI, ...PROFESSIONAL]);
const EDUCATION_EN = [
  { name: "MA in International Business Management", issuer: "Caucasus International University", year: "2025 – Present" },
  { name: "BA in Business Administration and Finance", issuer: "Gori State Teaching University", year: "2007–2011" },
];
const ALL_CERTS_EN = ALL_CERTS.map((cert) => ({
  ...cert,
  name: cert.name === "საზოგადოებრივი მონაწილეობა ადგილობრივი განვითარებისთვის" ? "Public Participation for Local Development" : cert.name,
  issuer: cert.issuer === "სამოქალაქო საზოგადოების ინსტიტუტი" ? "Civil Society Institute" : cert.issuer,
}));

function CertItem({ i, english }: { i: { name: string; issuer: string; year: string; details?: string; detailsKa?: string }; english: boolean }) {
  return (
    <li className="h-full rounded-2xl border border-line bg-white p-4 md:p-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="font-semibold text-sm md:text-[15px] text-ink leading-snug">{i.name}</p>
        <p className="text-xs md:text-sm text-ink-soft mt-1">{i.issuer}</p>
        {i.details && <p className="text-xs md:text-sm text-ink-soft mt-2 leading-relaxed">{english ? i.details : i.detailsKa}</p>}
      </div>
      {i.year && (
        <span className="shrink-0 text-xs font-black mt-0.5 tabular-nums" style={{ color: "var(--navy)" }}>{i.year}</span>
      )}
    </li>
  );
}


export function Certifications() {
  const { language } = useLanguage();
  const english = language === "en";
  const education = english ? EDUCATION_EN : EDUCATION;
  const certifications = english ? ALL_CERTS_EN : ALL_CERTS;
  return (
    <section id="certifications" className="section-y bg-surface scroll-mt-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">{english ? "Education & Certifications" : "განათლება & სერტიფიკატები"}</span>
          <h2 className="heading-lg mt-4 text-balance">
            {english ? "International Knowledge, " : "საერთაშორისო ცოდნა, "}<span className="text-navy">{english ? "Continuous Learning" : "უწყვეტი განვითარება"}</span>{english ? " and Practical Experience" : " და პრაქტიკული გამოცდილება"}
          </h2>
          <p className="mt-4 text-ink-soft text-base md:text-lg">
            {english ? "PMP® certification, learning programs from PMI and other international institutions, and higher education, all brought together in one professional profile." : <> PMP® სერტიფიცირება, PMI-ის და სხვა საერთაშორისო ინსტიტუტების სასწავლო პროგრამები,
            უმაღლესი განათლება - ერთ პროფესიულ პროფილში. </>}
          </p>
        </div>

        {/* PMP® main block */}
        <div
          className="mt-12 grid lg:grid-cols-12 items-center gap-8 rounded-3xl overflow-hidden border border-line shadow-[var(--shadow-soft)] p-8 md:p-10"
          style={{ background: "var(--navy-deep)", color: "white" }}
        >
          <div className="lg:col-span-4 flex items-center justify-center">
            <div
              className="rounded-3xl w-full max-w-[300px] flex items-center justify-center p-6"
              style={{ background: "white" }}
            >
              <img
                src={pmpBadge}
                alt="PMP® Project Management Professional - Project Management Institute"
                className="block h-auto w-[200px] md:w-[230px]"
                style={{ mixBlendMode: "multiply" }}
                loading="lazy"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <span className="eyebrow" style={{ color: "var(--mint-bright)" }}>{english ? "PMP® Certification" : "PMP® სერტიფიცირება"}</span>
            <h3 className="heading-md mt-4 text-balance" style={{ color: "white" }}>
              Project Management Professional <span style={{ color: "var(--mint)" }}>(PMI)</span>
            </h3>
            <p className="mt-4 text-white/80 max-w-2xl leading-relaxed">
              {english ? "One of the most widely recognized credentials in project management worldwide. It demonstrates the ability to plan, deliver, monitor, and successfully complete projects in line with international standards and established best practices." : <> მსოფლიოში ერთ-ერთი ყველაზე პრესტიჟული და ფართოდ აღიარებული სერტიფიცირება პროექტების მართვის სფეროში.
              ადასტურებს პროექტების დაგეგმვის, შესრულების, მონიტორინგისა და წარმატებით დასრულების უნარს
              საერთაშორისო სტანდარტებისა და საუკეთესო პრაქტიკის შესაბამისად. </>}
            </p>
            <p className="mt-4 text-sm font-bold" style={{ color: "var(--mint-bright)" }}>2024–2027</p>
          </div>
        </div>

        {/* Higher education - horizontal */}
        <div className="mt-8 surface-card p-7 md:p-8">
          <div className="flex items-center gap-3">
            <span
              className="h-8 w-8 shrink-0 rounded-lg inline-flex items-center justify-center text-xs font-black border"
              style={{ background: "var(--mint-soft)", color: "var(--navy-deep)", borderColor: "var(--mint)" }}
            >
              ✦
            </span>
            <h3 className="font-extrabold text-lg md:text-xl text-ink">{english ? "Higher Education" : "უმაღლესი განათლება"}</h3>
          </div>
          <div className="mt-5 grid md:grid-cols-2 gap-4 items-stretch">
            {education.map((e) => (
              <div key={e.name} className="h-full rounded-2xl border border-line bg-white p-5">
                <p className="font-semibold text-sm md:text-base text-ink">{e.name}</p>
                <p className="text-xs md:text-sm text-ink-soft mt-1">{e.issuer}</p>
                <p className="mt-3 text-xs font-black tabular-nums" style={{ color: "var(--navy)" }}>{e.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications - unified grid */}
        <div className="mt-8 surface-card p-6 md:p-8">
          <div className="flex items-center gap-3">
            <span
              className="h-8 w-8 shrink-0 rounded-lg inline-flex items-center justify-center text-xs font-black border"
              style={{ background: "var(--mint-soft)", color: "var(--navy-deep)", borderColor: "var(--mint)" }}
            >
              ✦
            </span>
            <h3 className="font-extrabold text-lg md:text-xl text-ink">{english ? "Certifications and Professional Development" : "სერტიფიკატები და პროფესიული განვითარება"}</h3>
          </div>
          <ul
            className="mt-5 grid md:grid-cols-2 md:grid-flow-col gap-4 items-stretch md:grid-rows-[repeat(var(--certificate-rows),auto)]"
            style={{ "--certificate-rows": Math.ceil(certifications.length / 2) } as React.CSSProperties}
          >
            {certifications.map((i) => (
              <CertItem key={i.name} i={i} english={english} />
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
