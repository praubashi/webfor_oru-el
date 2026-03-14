import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

function CardPlaceholder({ label }: { label: string }) {
  return (
    <div className="w-full aspect-[4/3] bg-[#111] rounded-xl flex items-center justify-center border border-white/10">
      <span className="text-[#c2c2c2] text-xs uppercase tracking-widest">
        {label}
      </span>
    </div>
  );
}

function PageCard({
  href,
  title,
  description,
}: {
  href: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-2xl border border-white/10 overflow-hidden hover:border-white/30 transition-colors hover:no-underline"
    >
      <CardPlaceholder label={title} />
      <div className="p-5">
        <h3 className="text-white font-semibold text-base mb-1 group-hover:text-[#0099ff] transition-colors">
          {title}
        </h3>
        <p className="text-[#c2c2c2] text-sm leading-relaxed">{description}</p>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />

      <main className="px-8 max-w-6xl mx-auto">
        {/* Hero */}
        <section className="pt-20 pb-24">
          <p className="text-[#c2c2c2] text-sm uppercase tracking-widest mb-6">
            AI Infrastructure
          </p>
          <h1
            className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            AI Datacenters run on GPUs.{" "}
            <em className="italic">Monitoring still runs on CPUs.</em>{" "}
            Oru&apos;el builds the bridge.
          </h1>
        </section>

        {/* Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20">
          <PageCard
            href="/contact"
            title="Contact"
            description="Get in touch with the Oru'el team."
          />
          <PageCard
            href="/product"
            title="Product"
            description="GPU-native monitoring infrastructure for AI datacenters."
          />
          <PageCard
            href="/thesis"
            title="Thesis"
            description="Our foundational thinking on the AI infrastructure stack."
          />
        </section>

        {/* About */}
        <section className="pb-16 max-w-2xl">
          <p className="text-[#c2c2c2] text-base leading-relaxed">
            Oru&apos;el is a team of three folks in their early 20s. The sheer
            excitement about solving hard problems at scale keeps all three of us
            alive. We thank you for spending time on our digital corner of the
            internet as we keep building Oru&apos;el.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
