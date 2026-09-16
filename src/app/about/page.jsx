import Image from "next/image";
import ContactCTA from "@/components/ContactCTA";
import FounderPlaceholder from "@/components/FounderPlaceholder";
import {
  FaChartLine,
  FaBuilding,
  FaBalanceScale,
  FaClipboardList,
  FaChartPie,
  FaCogs,
  FaSearchDollar,
  FaLink,
  FaHandshake,
} from "react-icons/fa";

export const metadata = {
  title: "About | FTM Elite Services",
  description:
    "FTM Elite Services identifies, develops, manages and optimises assets with a focus on performance, efficiency and long-term value.",
};

const APPROACH = [
  {
    icon: FaBalanceScale,
    title: "Analytical Thinking",
    desc: "We approach opportunities with structured analysis and careful planning, considering the factors that influence feasibility, cost, risk, performance and potential returns.",
  },
  {
    icon: FaBuilding,
    title: "Development & Execution",
    desc: "We turn viable opportunities into operational assets through practical project coordination, disciplined execution and attention to the decisions that influence long-term performance.",
  },
  {
    icon: FaChartLine,
    title: "Commercial Performance",
    desc: "We look beyond the physical asset to understand how capital, operations, utilisation, revenue and costs come together to create sustainable value.",
  },
];

const WHAT_WE_DO = [
  {
    icon: FaSearchDollar,
    title: "Investment & Opportunity Assessment",
    desc: "We assess opportunities by considering market conditions, development requirements, operating models, costs, risks and potential returns to understand their commercial viability.",
  },
  {
    icon: FaBuilding,
    title: "Asset Development",
    desc: "We take opportunities from planning through development, setup and readiness for operation, guided by the asset's intended use, investment objectives and performance potential.",
  },
  {
    icon: FaClipboardList,
    title: "Project Management & Coordination",
    desc: "We coordinate the different stages of development and execution, ensuring that planning, design, procurement and implementation remain aligned with the asset's objectives.",
  },
  {
    icon: FaChartPie,
    title: "Asset Management",
    desc: "We oversee the ongoing performance of income-generating assets, with attention to revenue, operating costs, utilisation, cash flow, efficiency and long-term value.",
  },
  {
    icon: FaCogs,
    title: "Operations",
    desc: "We manage the operational side of assets to ensure that day-to-day execution supports financial performance, efficiency and the intended customer or user experience.",
  },
  {
    icon: FaChartLine,
    title: "Asset Optimisation",
    desc: "We continuously identify opportunities to improve asset performance through pricing, positioning, utilisation, cost management, operational efficiency and strategic decision-making.",
  },
];

const WHY_US = [
  {
    icon: FaSearchDollar,
    title: "We Think Beyond the Physical Asset",
    desc: "We look at an asset not simply for what it is today, but for its potential, its economics and the opportunities to improve its performance over time.",
  },
  {
    icon: FaBuilding,
    title: "We Think Like Owners",
    desc: "We consider the financial and operational implications of decisions, with attention to capital efficiency, performance and long-term value.",
  },
  {
    icon: FaLink,
    title: "We Connect Development With Performance",
    desc: "We understand that decisions made during planning, development and setup can have a direct impact on how an asset performs once operational.",
  },
  {
    icon: FaHandshake,
    title: "We Stay Involved",
    desc: "From opportunity assessment and development through to operations and optimisation, we remain involved in the stages that influence the performance and value of an asset.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] flex items-end overflow-hidden">
        <Image
          src="/images/oniru/view02.jpg"
          alt="FTM Elite Services managed living room"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10 pb-14 w-full text-cream">
          <p className="text-xs tracking-[0.2em] text-gold-light mb-3">ABOUT US</p>
          <h1 className="font-display text-4xl md:text-5xl leading-[1.1] max-w-2xl">
            Turning Investment Opportunities into High-Performing Assets
          </h1>
          <p className="text-sm text-cream/85 leading-relaxed max-w-md mt-4">
            We identify, develop, manage and optimise assets with a focus on
            performance, efficiency and long-term value.
          </p>
          <p className="text-sm text-cream/85 leading-relaxed max-w-md mt-3">
            From evaluating opportunities and assessing their commercial
            potential to coordinating development, managing operations and
            improving asset performance, we take an owner&apos;s approach
            throughout the asset lifecycle.
          </p>
          <div className="w-16 h-px bg-gold my-6" />
        </div>
      </section>

      {/* Who we are / Our approach */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs tracking-[0.2em] text-gold mb-3">WHO WE ARE</p>
            <h2 className="font-display text-2xl md:text-3xl leading-tight mb-4">
              An Owner&apos;s Approach to Investment, Development and Asset
              Performance
            </h2>
            <div className="text-sm text-stone leading-relaxed space-y-4">
              <p>
                FTM Elite Services approaches assets from an investment and
                performance perspective — understanding not only what an
                asset is, but what it can become, what it requires to
                perform, and how it can create value over time.
              </p>
              <p>
                Our approach combines engineering discipline, business
                thinking and practical experience in investment assessment,
                asset development, project execution and operations. We
                evaluate opportunities based on their potential, consider
                the costs, risks and requirements involved in development,
                and remain focused on the commercial and operational
                factors that determine performance.
              </p>
              <p>
                Our practical experience includes residential and
                hospitality assets, where we have developed hands-on
                expertise across property development, space planning,
                project coordination, operations, financial performance,
                revenue optimisation and asset management.
              </p>
              <p>
                These experiences have given us a practical understanding
                of how investment decisions, development choices and
                operational execution come together to influence the
                performance of an asset.
              </p>
              <p>
                From initial assessment through development, operations and
                optimisation, we remain involved in the decisions that
                shape value.
              </p>
              <p className="font-display text-lg text-ink">
                We see every asset as an opportunity to create, preserve and
                grow value.
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold mb-3">OUR APPROACH</p>
            <div className="grid sm:grid-cols-3 gap-8">
              {APPROACH.map((item) => (
                <div key={item.title}>
                  <item.icon className="w-7 h-7 text-gold mb-4" />
                  <h3 className="font-display text-lg mb-2">{item.title}</h3>
                  <p className="text-xs text-stone leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meet the founder */}
      <section className="bg-cream-dark">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[380px] md:h-[440px] w-full">
            <FounderPlaceholder className="absolute inset-0 h-full w-full" />
            <span className="absolute bottom-3 left-3 text-[10px] tracking-widest uppercase text-cream/70 bg-black/25 px-2 py-1 rounded">
              Founder photo coming soon
            </span>
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] text-gold mb-3">MEET THE FOUNDER</p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight mb-4">
              Driven by Analysis. Focused on Value. Built for Execution.
            </h2>
            <div className="text-sm text-stone leading-relaxed space-y-4 mb-6">
              <p>
                FTM Elite Services was founded by{" "}
                <strong className="text-ink">Tosin Adebusola</strong>,
                whose professional journey combines engineering, business,
                investment, and practical experience in developing and
                managing income-generating assets.
              </p>
              <p>
                His engineering background developed a strong foundation in
                analytical thinking, problem-solving and structured
                decision-making, while his business training strengthened
                his understanding of finance, economics and commercial
                strategy.
              </p>
              <p>
                Over time, his work has evolved into the practical
                evaluation and development of investment opportunities,
                with experience spanning property acquisition assessment,
                feasibility analysis, project coordination, asset setup,
                financial performance monitoring, revenue optimisation and
                ongoing asset management.
              </p>
              <p>
                Today, he applies this combination of technical and
                commercial thinking to identifying opportunities,
                developing assets and improving their performance. His
                approach is grounded in understanding the relationship
                between capital, development, operations, risk and
                returns — with a focus on making sound decisions and
                creating long-term value.
              </p>
            </div>
            <p className="font-display text-xl mb-1">Tosin Adebusola</p>
            <p className="text-xs tracking-widest text-stone uppercase">Founder &amp; Managing Director</p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
          <p className="text-xs tracking-[0.2em] text-gold mb-3">WHAT WE DO</p>
          <h2 className="font-display text-3xl md:text-4xl mb-10">
            End-to-end solutions across the asset lifecycle.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className="text-center px-2">
                <item.icon className="w-8 h-8 mx-auto mb-4 text-ink" />
                <h3 className="font-display text-lg mb-2">{item.title}</h3>
                <p className="text-xs text-stone leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The FTM difference */}
      <section className="bg-forest text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-16">
          <p className="text-xs tracking-[0.2em] text-gold-light mb-3">THE FTM DIFFERENCE</p>
          <h2 className="font-display text-3xl md:text-4xl mb-10">
            What Sets Us Apart
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {WHY_US.map((item) => (
              <div key={item.title} className="border-l border-cream/20 pl-6">
                <item.icon className="w-6 h-6 text-gold-light mb-4" />
                <h3 className="font-display text-lg mb-2">{item.title}</h3>
                <p className="text-xs text-cream/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA
        heading="Let's Unlock the Potential of Your Investment"
        body="Whether you are evaluating an opportunity, developing a new asset or looking to improve the performance of an existing investment, we bring an owner's perspective to investment assessment, development, management and optimisation. Let's talk."
      />
    </>
  );
}
