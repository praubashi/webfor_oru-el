import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 px-8 py-10 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p
            className="font-playfair text-lg font-bold mb-2"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Oru&apos;el
          </p>
          <p className="text-[#c2c2c2] text-sm max-w-sm leading-relaxed">
            Oru&apos;el is a team of three folks in their early 20s. The sheer
            excitement about solving hard problems at scale keeps all three of us
            alive.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link
            href="/contact"
            className="text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
          >
            Contact
          </Link>
          <Link
            href="/product"
            className="text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
          >
            Product
          </Link>
          <Link
            href="/thesis"
            className="text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
          >
            Thesis
          </Link>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-2 text-[#c2c2c2] text-sm">
        <p>&copy; Oru&apos;el 2026</p>
        <a
          href="mailto:contact@oru-el.com"
          className="hover:text-white transition-colors"
        >
          contact@oru-el.com
        </a>
      </div>
    </footer>
  );
}
