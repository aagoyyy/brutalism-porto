import { contact } from "../data/profile";

function Navbar() {
  return (
    <header className="navbar">
      <a href="/" className="navbar-logo">
        Agoyy
      </a>
      <nav>
        <a href="/#work">Work</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </nav>
      <a
        className="button is-small"
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        WhatsApp me
      </a>
    </header>
  );
}

export default Navbar;
