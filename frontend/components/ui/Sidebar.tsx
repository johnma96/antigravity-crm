"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Building2,
    FileText,
    PieChart,
    Settings,
    LogOut
} from "lucide-react";

const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Propiedades", href: "/dashboard/properties", icon: Building2 },
    { name: "Clientes", href: "/dashboard/clients", icon: Users },
    { name: "Documentos", href: "/dashboard/documents", icon: FileText },
    { name: "Reportes", href: "/dashboard/reports", icon: PieChart },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div className="sidebar flex flex-col justify-between">
            <div>
                <div className="flex items-center gap-2 px-2 mb-8">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <Building2 className="text-white w-5 h-5" />
                    </div>
                    <span className="font-bold text-xl">InmoCRM</span>
                </div>

                <nav>
                    {navigation.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`nav-link ${isActive ? "active" : ""}`}
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div>
                <Link href="/dashboard/settings" className={`nav-link ${pathname === "/dashboard/settings" ? "active" : ""}`}>
                    <Settings className="w-5 h-5" />
                    <span>Configuración</span>
                </Link>
                <button
                    onClick={handleLogout}
                    className="nav-link w-full text-left text-destructive hover:bg-destructive/10 cursor-pointer"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </div>
    );
}
