import { NavLink } from 'react-router-dom';

const links = [
  { to: '/feed', label: 'Feed' },
  { to: '/discover', label: 'Discover' },
  { to: '/opportunities', label: 'Opps' },
  { to: '/messages', label: 'DMs' },
  { to: '/profile', label: 'Me' },
];

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-surface-border bg-surface lg:hidden">
      <ul className="grid grid-cols-5">
        {links.map((l) => (
          <li key={l.to}>
            <NavLink
              to={l.to}
              className={({ isActive }) =>
                `flex items-center justify-center py-3 text-xs font-medium ${
                  isActive ? 'text-primary-700' : 'text-ink-muted'
                }`
              }
            >
              {l.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}