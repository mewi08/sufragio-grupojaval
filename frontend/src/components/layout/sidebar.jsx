import { NavLink } from "react-router-dom";

const SECTIONS = [
  {
    title: "General",
    items: [
      { to: "/", label: "Inicio" },
      { to: "/trabajadores", label: "Trabajadores" },
      { to: "/equipos", label: "Equipos" },
      { to: "/sufragio", label: "Sufragio" },
    ],
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-brand">Sufragio</p>

      <nav>
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="sidebar-title">{section.title}</p>

            <ul className="sidebar-list">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className="sidebar-link">
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}