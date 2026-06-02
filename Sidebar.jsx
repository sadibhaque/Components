import { memo, useState } from "react";
import {
    LayoutDashboard,
    Folder,
    MessageSquare,
    Settings,
    ChevronLeft,
    LogOut,
    Layers,
} from "lucide-react";

const NavItem = memo(({ icon, label, isOpen }) => (
    <a
        href="#"
        className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 group"
    >
        <span className="shrink-0 transition-transform group-hover:scale-110">
            {icon}
        </span>
        {isOpen && (
            <span className="text-sm font-medium whitespace-nowrap overflow-hidden transition-all duration-300">
                {label}
            </span>
        )}
    </a>
));

NavItem.displayName = "NavItem";

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);

    const navItems = [
        {
            label: "Dashboard",
            icon: <LayoutDashboard size={20} />,
        },
        {
            label: "Projects",
            icon: <Folder size={20} />,
        },
        {
            label: "Messages",
            icon: <MessageSquare size={20} />,
        },
        {
            label: "Settings",
            icon: <Settings size={20} />,
        },
    ];

    return (
        <aside
            className={`flex flex-col h-screen border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-20"}`}
        >
            <div className="flex items-center justify-between p-4 mb-6">
                <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
                        <Layers size={20} strokeWidth={3} />
                    </div>
                    {isOpen && (
                        <span className="font-bold text-lg text-zinc-900 dark:text-zinc-100 truncate">
                            Concord
                        </span>
                    )}
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-500 transition-colors"
                    aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
                >
                    <ChevronLeft
                        size={18}
                        className={`transition-transform duration-300 ${!isOpen ? "rotate-180" : ""}`}
                    />
                </button>
            </div>

            <nav className="flex-1 px-3 space-y-1">
                {navItems.map((item) => (
                    <NavItem key={item.label} {...item} isOpen={isOpen} />
                ))}
            </nav>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 mt-auto">
                <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/10 text-zinc-500 hover:text-red-600 transition-colors group">
                    <LogOut size={20} className="shrink-0" />
                    {isOpen && (
                        <span className="text-sm font-medium">Logout</span>
                    )}
                </button>
            </div>
        </aside>
    );
};

export default memo(Sidebar);
