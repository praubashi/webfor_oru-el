import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

function FeatureItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="border-t border-white/10 pt-6 pb-6">
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-[#c2c2c2] text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default function Product() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />

      <main className="px-8 max-w-6xl mx-auto pt-20 pb-24">
        <p className="text-[#c2c2c2] text-sm uppercase tracking-widest mb-6">
          Product
        </p>
        <h1
          className="font-playfair text-5xl md:text-6xl font-bold leading-tight max-w-3xl mb-8"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          GPU-native monitoring for AI infrastructure.
        </h1>
        <p className="text-[#c2c2c2] text-lg leading-relaxed max-w-2xl mb-20">
          Oru&apos;el replaces CPU-bound observability stacks with monitoring
          that lives where your workloads do — on the GPU.
        </p>

        <div className="max-w-2xl">
          <FeatureItem
            title="Real-time GPU telemetry"
            description="Collect utilization, memory bandwidth, thermal, and power metrics directly from GPU hardware with sub-millisecond latency."
          />
          <FeatureItem
            title="Cluster-wide visibility"
            description="Monitor thousands of GPUs across racks, pods, and regions from a single unified dashboard."
          />
          <FeatureItem
            title="Anomaly detection"
            description="Catch thermal runaway, memory leaks, and utilization cliffs before they become outages — automatically."
          />
          <FeatureItem
            title="Integrations"
            description="Plug into existing workflows with Prometheus exporters, Grafana dashboards, and webhook alerts."
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
