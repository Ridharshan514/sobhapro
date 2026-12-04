import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import sobhaproLogo from "@/assets/sobhapro-logo.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-black/40 backdrop-blur-md border-b border-white/10 pointer-events-auto">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src={sobhaproLogo} alt="SobhaPro" className="h-14 sm:h-20 md:h-24 w-auto drop-shadow-lg" />
          <span className="text-white font-semibold text-xl md:text-2xl tracking-wide hidden sm:inline">Sobhapro</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-emerald-400",
                isActive(link.href) ? "text-emerald-400" : "text-white/80"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6">
            <Link to="/contact">Contact</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "md:hidden fixed inset-x-0 top-16 bg-black/90 backdrop-blur-md border-b border-white/10 shadow-lg transition-all duration-300",
          isOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        <div className="container py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-base font-medium py-2 text-center transition-colors",
                isActive(link.href) ? "text-emerald-400" : "text-white/80"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            asChild
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full"
            onClick={() => setIsOpen(false)}
          >
            <Link to="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}
