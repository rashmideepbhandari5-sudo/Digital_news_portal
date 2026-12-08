import { useState } from "react";
import Container from "./Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

const links = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/#contact" },
  { label: "Terms & Conditions", to: "/terms" },
];

function NavLink({ link, className, onClick }) {
  // Page routes use <Link> so the app does not reload.
  // Section links start with "/" so they also work when you are on /terms.
  if (link.to) {
    return (
      <Link to={link.to} onClick={onClick} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a href={link.href} onClick={onClick} className={className}>
      {link.label}
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-20 border-b border-[#1f4540] bg-[#0b3b36]/95
backdrop-blur"
    >
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold text-[#ffffff]">
          Digital News Portal
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              link={link}
              className="text-[#a8cfc4] hover:text-white"
            />
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button as={Link} to="/login" variant="light">
            Log in
          </Button>
          <Button as={Link} to="/register">
            Get started
          </Button>
        </div>
        <button
          type="button"
          className="min-h-11 rounded-lg px-4 font-semibold text-white
hover:bg-white/10 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>
      {open && (
        <div className="border-t border-[#1f4540] bg-[#0b3b36] md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <NavLink
                key={link.label}
                link={link}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base text-[#a8cfc4]
hover:bg-white/10"
              />
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button as={Link} to="/login" variant="light">
                Log in
              </Button>
              <Button as={Link} to="/register">
                Get started
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
