import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "wouter";
import { useContent } from "@/context/ContentContext";

export function Navbar() {
  const { content } = useContent();
  const { navbar } = content;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white ${
        isScrolled ? "py-3 shadow-sm border-b border-[#E5E7EB]" : "py-4"
      }`}
    >
      <div className="stride-container flex items-center justify-between">
        <Link href="/" className="flex items-center z-50 relative" data-testid="link-home">
          <img src="/logo.png" alt="Fletcher Sellwell" className="h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-7">
            {navbar.links.slice(0, 3).map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-[#1B4332] hover:text-[#163828] text-[13px] font-bold uppercase tracking-[0.08em] transition-colors relative group"
                  data-testid={`link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8612D] transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="text-white text-[13px] font-bold uppercase tracking-[0.08em] px-6 py-3 bg-[#E8612D] rounded-[4px] transition-all hover:bg-[#d65525]"
            data-testid="link-contact"
          >
            {navbar.ctaLabel}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#1B4332] z-50 relative p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav */}
        <div
          className={`fixed inset-0 bg-white flex flex-col items-center justify-center transition-transform duration-500 ease-in-out z-40 md:hidden ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <ul className="flex flex-col items-center gap-8">
            {navbar.links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="text-[#1B4332] text-xl font-heading font-bold uppercase tracking-wider"
                  data-testid={`mobile-link-${link.name.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="inline-block text-white bg-[#E8612D] text-base font-heading font-bold uppercase tracking-wider mt-2 px-8 py-4 rounded-[4px]"
                data-testid="mobile-link-book"
              >
                {navbar.ctaLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
