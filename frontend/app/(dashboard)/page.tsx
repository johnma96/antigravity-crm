export default function DashboardPage() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* KPI Cards Placeholder */}
            <div className="card">
                <h3 className="text-sm font-medium text-muted-foreground">Propiedades Activas</h3>
                <p className="text-2xl font-bold mt-2">24</p>
            </div>
            <div className="card">
                <h3 className="text-sm font-medium text-muted-foreground">Clientes Nuevos</h3>
                <p className="text-2xl font-bold mt-2 text-green-500">+12%</p>
            </div>
            <div className="card">
                <h3 className="text-sm font-medium text-muted-foreground">Ventas del Mes</h3>
                <p className="text-2xl font-bold mt-2">$150M</p>
            </div>

            {/* Recent Activity Placeholder */}
            <div className="card col-span-full mt-4">
                <h3 className="text-lg font-bold mb-4">Actividad Reciente</h3>
                <div className="h-32 flex items-center justify-center text-muted-foreground border border-dashed rounded-lg">
                    Gráficos y tablas vendrán aquí
                </div>
            </div>
        </div>
    );
}
