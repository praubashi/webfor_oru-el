import Link from "next/link";

export default function Nav() {
  return (
    <nav className="flex items-center justify-between px-8 py-6 max-w-6xl mx-auto">
      <Link href="/" className="flex items-center gap-2 hover:no-underline">
        <span
          className="font-playfair text-xl font-bold tracking-tight text-white"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Oru&apos;el
        </span>
      </Link>
      <div className="flex items-center gap-8">
        <Link
          href="/contact"
          className="text-sm text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
        >
          Contact
        </Link>
        <Link
          href="/product"
          className="text-sm text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
        >
          Product
        </Link>
        <Link
          href="/thesis"
          className="text-sm text-[#c2c2c2] hover:text-white transition-colors hover:no-underline"
        >
          Thesis
        </Link>
      </div>
    </nav>
  );
}
