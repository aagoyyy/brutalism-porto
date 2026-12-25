const links = ["Work", "About", "Contact"];

function Navbar() {
  return (
    <header className="navbar">
      <a href="/#home" className="navbar-logo">
        AGOYY<sup>®</sup>
      </a>

      <nav className="navbar-links">
        {links.map((label) => (
          <a key={label} href={`/#${label.toLowerCase()}`}>
            <span className="roll" data-text={label}>
              {label}
            </span>
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
