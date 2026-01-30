"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Home, Users, FileText, DollarSign, TrendingUp } from "lucide-react";

interface Stats {
    totalProperties: number;
    totalClients: number;
    totalDocuments: number;
    totalValue: number;
    recentProperties: any[];
    recentClients: any[];
}

export default function DashboardPage() {
    const [stats, setStats] = useState<Stats>({
        totalProperties: 0,
        totalClients: 0,
        totalDocuments: 0,
        totalValue: 0,
        recentProperties: [],
        recentClients: [],
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [properties, clients, documents] = await Promise.all([
                    api.get("/properties/"),
                    api.get("/clients/"),
                    api.get("/documents/"),
                ]);

                const totalValue = properties.data.reduce(
                    (sum: number, prop: any) => sum + parseFloat(prop.price),
                    0
                );

                setStats({
                    totalProperties: properties.data.length,
                    totalClients: clients.data.length,
                    totalDocuments: documents.data.length,
                    totalValue,
                    recentProperties: properties.data.slice(0, 3),
                    recentClients: clients.data.slice(0, 3),
                });
            } catch (err) {
                console.error("Error fetching stats:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <p className="text-muted-foreground">Cargando estadísticas...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
                <p className="text-muted-foreground">Resumen general de tu CRM inmobiliario</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Propiedades</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.totalProperties}</h3>
                        </div>
                        <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                            <Home className="w-6 h-6 text-blue-500" />
                        </div>
                    </div>
                </div>

                <div className="card bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Clientes</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.totalClients}</h3>
                        </div>
                        <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <Users className="w-6 h-6 text-green-500" />
                        </div>
                    </div>
                </div>

                <div className="card bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Documentos</p>
                            <h3 className="text-3xl font-bold mt-1">{stats.totalDocuments}</h3>
                        </div>
                        <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                            <FileText className="w-6 h-6 text-purple-500" />
                        </div>
                    </div>
                </div>

                <div className="card bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Valor Total</p>
                            <h3 className="text-2xl font-bold mt-1">
                                ${(stats.totalValue / 1000000).toFixed(0)}M
                            </h3>
                        </div>
                        <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-6 h-6 text-yellow-500" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold">Propiedades Recientes</h3>
                        <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-3">
                        {stats.recentProperties.map((prop) => (
                            <div key={prop.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                                <div>
                                    <p className="font-medium">{prop.title}</p>
                                    <p className="text-sm text-muted-foreground">{prop.city}</p>
                                </div>
                                <p className="text-primary font-bold">
                                    ${(parseFloat(prop.price) / 1000000).toFixed(0)}M
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold">Clientes Recientes</h3>
                        <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="space-y-3">
                        {stats.recentClients.map((client) => (
                            <div key={client.id} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                                <div>
                                    <p className="font-medium">{client.first_name} {client.last_name}</p>
                                    <p className="text-sm text-muted-foreground">{client.client_type}</p>
                                </div>
                                <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                                    {client.source}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
