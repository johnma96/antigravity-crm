import { Sidebar } from "@/components/ui/Sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="main-content">
                <header className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
                    <h2 className="text-2xl font-bold">Dashboard</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-primary">
                            JS
                        </div>
                        <span className="text-sm text-muted-foreground">Juan Soldado</span>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
}
