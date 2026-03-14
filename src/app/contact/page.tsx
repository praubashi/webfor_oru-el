import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Nav />

      <main className="px-8 max-w-6xl mx-auto pt-20 pb-24">
        <p className="text-[#c2c2c2] text-sm uppercase tracking-widest mb-6">
          Contact
        </p>
        <h1
          className="font-playfair text-5xl md:text-6xl font-bold leading-tight max-w-3xl mb-16"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Let&apos;s talk.
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
          <div>
            <h2 className="text-white font-semibold text-lg mb-3">Email</h2>
            <a
              href="mailto:contact@oru-el.com"
              className="text-[#0099ff] hover:underline text-base"
            >
              contact@oru-el.com
            </a>
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg mb-3">
              Based in
            </h2>
            <p className="text-[#c2c2c2] text-base">
              Building remotely, shipping globally.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
