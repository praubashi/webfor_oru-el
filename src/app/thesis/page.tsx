import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Thesis() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />

      <main className="px-8 max-w-6xl mx-auto pt-20 pb-24">
        <p className="text-[#c2c2c2] text-sm uppercase tracking-widest mb-6">
          Thesis
        </p>
        <h1
          className="font-playfair text-5xl md:text-6xl font-bold leading-tight max-w-3xl mb-16"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Why we&apos;re building Oru&apos;el.
        </h1>

        <div className="max-w-2xl space-y-10 text-[#c2c2c2] text-base leading-relaxed">
          <p>
            The world&apos;s most valuable compute is GPU compute. Training runs
            cost tens of millions of dollars. Inference clusters run
            continuously at massive scale. Yet the tools we use to monitor this
            infrastructure were built for a world of CPU servers.
          </p>
          <p>
            CPU-centric monitoring missed the GPU revolution. Prometheus,
            Datadog, and their contemporaries were not designed to reason about
            tensor cores, NVLink topologies, or GPU memory hierarchies. Operators
            fly blind — or worse, they retrofit tools that were never meant for
            this.
          </p>
          <p>
            We believe the next generation of AI infrastructure demands a new
            observability primitive: one that speaks the language of GPUs
            natively, that understands the semantics of distributed training
            workloads, and that scales to the size of modern hyperscale clusters.
          </p>
          <p>
            That&apos;s what Oru&apos;el is building. A monitoring layer born in
            the GPU era, for the teams running the world&apos;s most critical AI
            workloads.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
