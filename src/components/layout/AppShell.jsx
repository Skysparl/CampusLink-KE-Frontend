import { Outlet } from 'react-router-dom'
import Navbar from './Navbar';
import sidebar from './Sidebar';
import MobileNav from './MobileNav';

export default function AppShell() {
    return (
        <div className="min-h-screen bg-surface-soft">
            <Navbar />
            <div className="mx-auto flex max-w-7xl">
                <sidebar />
                <main className="flex-1 px-4 pb-24 pt-6 lg:pb-6">
                    <Outlet />
                    </main> 
            </div>
            <MobileNav />
        </div>
    );
}