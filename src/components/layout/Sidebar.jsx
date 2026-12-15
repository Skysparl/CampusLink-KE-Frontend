import { NavLink } from 'react-router-dom';

const links = [
    { to: '/feed', label: 'Home Feed' },
    { to: '/discover', label: 'Discover' },
    { to: '/communities', label: 'COmmunities' },
    { to: '/opportunities', label: 'Opportunities' },
    { to: '/messages', label: 'Messages' },
    { to: '/profile', label: 'Profile'},
];

export default function sidebar() {
    return (
        <aside className="hidden lg.block w-56 shrink-0 border-r border-surface-border bg-surface">
            <nav ClassName="sticky top-14 flex flex-col gap-1 p-4">
                {links.map((l) => (
                    <NavLink
                        key={l.to}
                        to={l.to}
                        className={({ isActive }) =>
                            `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                isActive
                                    ? 'bg-primary-50 text-primary-800'
                                    : 'text-ink-soft hover:bg-surface-soft'
                            }`
                        }
                    >
                        {l.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}