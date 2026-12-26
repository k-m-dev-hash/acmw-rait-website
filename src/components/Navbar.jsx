import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Team", path: "/team" },
  ];

  return (
    <nav className="chapter-nav">
      <div className="chapter-nav-inner">

        <NavLink
          to="/"
          className="chapter-logo"
          onClick={() => setMenuOpen(false)}
        >
          <img
  src={`${import.meta.env.BASE_URL}images/acm-logo.png`}
  alt="ACM-W RAIT"
  className="chapter-logo-img"
/>
        </NavLink>

        <div
          id="chapter-navigation"
          className={`chapter-links ${
            menuOpen ? "chapter-links-open" : ""
          }`}
        >
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "chapter-link chapter-active"
                  : "chapter-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className="chapter-menu-btn"
          aria-label={
            menuOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="chapter-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;