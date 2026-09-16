import Link from "next/link";
import {
  HiOutlineFolder,
  HiOutlinePhotograph,
  HiOutlinePencilAlt,
  HiOutlineChatAlt2,
  HiOutlineColorSwatch,
  HiOutlineCloudUpload,
  HiOutlineTerminal,
  HiOutlineQuestionMarkCircle,
} from "react-icons/hi";

export const metadata = {
  title: "Documentation | FTM Elite Services",
  description: "Guide for maintaining and updating the FTM Elite Services website.",
  robots: { index: false, follow: false },
};

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "structure", label: "Project Structure" },
  { id: "projects", label: "Updating Projects" },
  { id: "images", label: "Managing Images" },
  { id: "about", label: "Editing the About Page" },
  { id: "contact", label: "Contact & WhatsApp" },
  { id: "brand", label: "Brand & Colors" },
  { id: "running", label: "Running Locally" },
  { id: "deploy", label: "Deployment" },
  { id: "support", label: "Support" },
];

function CodeBlock({ children }) {
  return (
    <pre className="bg-ink text-cream/90 text-xs md:text-sm rounded-lg p-4 overflow-x-auto">
      <code>{children}</code>
    </pre>
  );
}

function Section({ id, icon: Icon, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 py-10 border-b border-ink/10 last:border-0">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
          <Icon className="w-5 h-5" />
        </span>
        <h2 className="font-display text-2xl md:text-3xl">{title}</h2>
      </div>
      <div className="text-sm text-stone leading-relaxed space-y-4 max-w-3xl">
        {children}
      </div>
    </section>
  );
}

export default function DocsPage() {
  return (
    <div className="bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-forest text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
          <p className="text-xs tracking-[0.2em] text-gold-light mb-3">DOCUMENTATION</p>
          <h1 className="font-display text-4xl md:text-5xl leading-tight max-w-2xl">
            Website Guide &amp; Maintenance
          </h1>
          <p className="text-sm text-cream/75 max-w-xl mt-4 leading-relaxed">
            A practical reference for keeping the FTM Elite Services website
            up to date — from adding new projects to updating contact
            details. No coding experience required for most tasks.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10 grid lg:grid-cols-[220px_1fr] gap-12 py-4">
        {/* Sidebar nav */}
        <aside className="hidden lg:block">
          <nav className="sticky top-28 text-sm">
            <p className="text-xs tracking-widest text-stone mb-4">ON THIS PAGE</p>
            <ul className="space-y-3">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-stone hover:text-gold transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Content */}
        <div>
          <Section id="overview" icon={HiOutlineQuestionMarkCircle} title="Overview">
            <p>
              This site is built with <strong>Next.js 16</strong> and{" "}
              <strong>Tailwind CSS</strong>. Content lives in a small number
              of files, and images live in the <code>public/images</code>{" "}
              folder. You don&apos;t need to touch any styling to update text,
              photos, or contact details — just the files described below.
            </p>
          </Section>

          <Section id="structure" icon={HiOutlineFolder} title="Project Structure">
            <p>Here&apos;s where everything lives:</p>
            <CodeBlock>{`src/
  app/
    page.jsx            → Home page
    about/page.jsx       → About page
    projects/page.jsx    → Projects listing
    projects/[slug]/     → Individual project pages
    docs/page.jsx         → This documentation page
  components/            → Reusable UI (Header, Footer, cards, etc.)
  lib/
    projects.js          → Project data (titles, tags, images)
    whatsapp.js           → WhatsApp number, email, Instagram handle

public/
  images/
    abuja/                → Airport Road Residence photos
    oniru/                → Oniru Residence photos
    hero/                  → Homepage hero background
    brand/                 → Logo files`}</CodeBlock>
          </Section>

          <Section id="projects" icon={HiOutlinePencilAlt} title="Updating Projects">
            <p>
              All project details live in one file:{" "}
              <code>src/lib/projects.js</code>. To add a new project, copy an
              existing entry and update the fields:
            </p>
            <CodeBlock>{`{
  slug: "new-project-slug",       // used in the URL: /projects/new-project-slug
  title: "Project Name",
  location: "Area, City",
  tags: ["Tag One", "Tag Two"],
  images: [
    "/images/new-project/view01.jpg",
    "/images/new-project/view02.jpg",
  ],
}`}</CodeBlock>
            <p>
              The first image in the array becomes the cover photo shown on
              the project card. Leave <code>images: []</code> empty and the
              page will show a &quot;Photos coming soon&quot; placeholder
              automatically.
            </p>
          </Section>

          <Section id="images" icon={HiOutlinePhotograph} title="Managing Images">
            <p>
              Add new photos into a folder under <code>public/images/</code>{" "}
              — for example <code>public/images/new-project/</code> — then
              reference them in <code>projects.js</code> using that path.
            </p>
            <p>
              <strong>Recommended:</strong> keep photos under 300KB and no
              wider than 1600px for fast loading. Large uncompressed files
              (10MB+) will slow the site down noticeably on mobile.
            </p>
          </Section>

          <Section id="about" icon={HiOutlinePencilAlt} title="Editing the About Page">
            <p>
              The About page content lives in{" "}
              <code>src/app/about/page.jsx</code>. Text for each section
              (Who We Are, Our Approach, Meet the Founder, What We Do, Why
              Clients Choose Us) is written directly in the file as plain
              paragraphs — edit the wording there and save.
            </p>
            <p>
              The founder photo is currently a placeholder graphic. Replace
              it by adding a real photo to <code>public/images/</code> and
              swapping the <code>FounderPlaceholder</code> component for an{" "}
              <code>Image</code> tag pointing to the new file.
            </p>
          </Section>

          <Section id="contact" icon={HiOutlineChatAlt2} title="Contact & WhatsApp">
            <p>
              All contact details are centralized in{" "}
              <code>src/lib/whatsapp.js</code>:
            </p>
            <CodeBlock>{`export const WHATSAPP_NUMBER = "2348066794774";
export const CONTACT_EMAIL = "hello@ftmeliteservices.com";
export const CONTACT_PHONE_DISPLAY = "+234 806 679 4774";
export const INSTAGRAM_HANDLE = "ftm_eliteservices";`}</CodeBlock>
            <p>
              Update these values and every WhatsApp button, phone link, and
              Instagram link across the site updates automatically.
            </p>
          </Section>

          <Section id="brand" icon={HiOutlineColorSwatch} title="Brand & Colors">
            <p>
              Colors and fonts are defined once in{" "}
              <code>src/app/globals.css</code> as CSS variables — cream
              background, forest green, and gold accent. Changing a value
              there updates it site-wide.
            </p>
            <p>
              The logo file lives at{" "}
              <code>public/images/brand/logo.png</code>. Replacing this file
              updates the logo in both the header and footer.
            </p>
          </Section>

          <Section id="running" icon={HiOutlineTerminal} title="Running Locally">
            <p>To preview changes on your own computer:</p>
            <CodeBlock>{`cd ftm-elite
npm install
npm run dev`}</CodeBlock>
            <p>
              Then open <code>http://localhost:3000</code> in your browser.
            </p>
          </Section>

          <Section id="deploy" icon={HiOutlineCloudUpload} title="Deployment">
            <p>
              This project is a standard Next.js app and deploys cleanly to{" "}
              <strong>Vercel</strong>, <strong>Netlify</strong>, or any
              Node.js hosting environment. For Vercel: push the project to a
              Git repository, import it at vercel.com, and it will detect the
              Next.js framework automatically.
            </p>
            <CodeBlock>{`npm run build
npm run start`}</CodeBlock>
          </Section>

          <Section id="support" icon={HiOutlineQuestionMarkCircle} title="Support">
            <p>
              For structural changes, new features, or anything beyond the
              scope of this guide, reach out to{" "}
              <a
                href="https://jktl.com.ng/services/website-systems"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold hover:text-gold-light underline underline-offset-2"
              >
                JK Technology Limited (JKTL)
              </a>
              , who built and maintain this site.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 mt-2 bg-forest text-cream text-xs tracking-widest px-6 py-4 hover:bg-forest-dark transition-colors"
            >
              ← BACK TO HOME
            </Link>
          </Section>
        </div>
      </div>
    </div>
  );
}
