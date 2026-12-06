import { createFileRoute } from "@tanstack/react-router";
import campus from "@/assets/campus-students.jpg";
import skillsLab from "@/assets/skills-lab.jpg";
import midwifery from "@/assets/midwifery.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Michael Chilufya Sata College of Nursing" },
      { name: "description", content: "Train as a nurse or midwife at Michael Chilufya Sata College of Nursing. Explore programmes and apply online." },
    ],
  }),
  component: Index,
});

const programmes = [
  { t: "Diploma in Nursing", d: "Three-year training in general nursing care, clinical practice and health promotion.", img: skillsLab },
  { t: "Diploma in Midwifery", d: "Three-year training in safe motherhood, from antenatal care to delivery and newborn care.", img: midwifery },
  { t: "Diploma in Public Health Nursing", d: "Preparation for community health, disease prevention and primary health care services.", img: campus },
];
const steps = [
  ["Create an account", "Register on the applicant portal with your email."],
  ["Complete your application", "Choose a programme and fill in your details."],
  ["Upload documents", "Add your certificates, ID and supporting papers."],
  ["Track your status", "Follow your application from review to offer."],
];
const portals = [
  ["Applicants", "Apply, upload documents and track applications."],
  ["Students", "View results and your class timetable."],
  ["Lecturers", "Manage classes and student records."],
  ["Administration", "Oversee admissions, programmes and users."],
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#" className="font-display text-lg font-semibold">MCS<span className="text-primary">CN</span></a>
          <nav className="hidden gap-7 text-sm md:flex">
            <a href="#programmes" className="hover:text-primary">Programmes</a>
            <a href="#admissions" className="hover:text-primary">Admissions</a>
            <a href="#portals" className="hover:text-primary">Portals</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </nav>
          <a href="#admissions" className="shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Apply now</a>
        </div>
      </header>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:py-28">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.2em] text-accent">Chilonga · Muchinga Province · Zambia</p>
            <h1 className="font-display text-4xl leading-tight md:text-6xl">Michael Chilufya Sata College of Nursing</h1>
            <p className="mt-6 max-w-xl text-lg opacity-90">A government college of nursing and midwifery on the Great North Road, approved by the Nursing and Midwifery Council of Zambia, training caring professionals for communities across the country.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#admissions" className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground">Start your application</a>
              <a href="#programmes" className="rounded-full border border-primary-foreground/40 px-6 py-3 font-medium">View programmes</a>
            </div>
          </div>
          <div className="grid gap-4 self-end">
            <img src={campus} alt="Nursing students walking on campus" width={1600} height={1008} className="aspect-[16/10] w-full rounded-2xl object-cover" />
          <div className="grid grid-cols-2 gap-4">
            {[["3", "Diploma programmes"], ["3 yrs", "Typical training"], ["HEA", "Accredited"], ["NMCZ", "Approved"]].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-primary-foreground/20 p-5">
                <div className="font-display text-3xl">{n}</div>
                <div className="mt-1 text-sm opacity-80">{l}</div>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      <section id="programmes" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl md:text-4xl">Our programmes</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Diploma programmes accredited by the Higher Education Authority, combining classroom learning with hands-on hospital experience.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {programmes.map((p) => (
            <article key={p.t} className="rounded-2xl border bg-card p-4">
              <img src={p.img} alt={p.t} loading="lazy" width={1200} height={900} className="mb-5 aspect-[4/3] w-full rounded-xl object-cover" />
              <h3 className="font-display text-xl">{p.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{p.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="admissions" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-3xl md:text-4xl">How to apply</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-2xl bg-card p-6">
                <span className="font-display text-3xl text-primary">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
          <a href="#portals" className="mt-10 inline-block rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">Go to applicant portal</a>
        </div>
      </section>

      <section id="portals" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl md:text-4xl">College portals</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portals.map(([t, d]) => (
            <a key={t} href="#" className="group rounded-2xl border p-6 transition hover:border-primary">
              <h3 className="font-display text-xl group-hover:text-primary">{t} →</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </a>
          ))}
        </div>
      </section>

      <footer id="contact" className="bg-foreground text-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-3">
          <div>
            <div className="font-display text-xl">Michael Chilufya Sata College of Nursing</div>
            <p className="mt-2 text-sm opacity-70">Caring. Competent. Committed.</p>
          </div>
          <div className="text-sm opacity-80">
            <div className="font-semibold opacity-100">Find us</div>
            <p className="mt-2">Great North Road, Chilonga</p>
            <p>Mpika District, Muchinga Province, Zambia</p>
          </div>
          <div className="text-sm opacity-60 md:text-right">© 2026 MCSCN. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
