"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { BarChart3, PieChart, TrendingUp, Users, Home, DollarSign } from "lucide-react";

interface ReportData {
    propertiesByType: { [key: string]: number };
    propertiesByStatus: { [key: string]: number };
    clientsByType: { [key: string]: number };
    clientsBySource: { [key: string]: number };
    totalRevenue: number;
    avgPropertyPrice: number;
}

export default function ReportsPage() {
    const [data, setData] = useState<ReportData>({
        propertiesByType: {},
        propertiesByStatus: {},
        clientsByType: {},
        clientsBySource: {},
        totalRevenue: 0,
        avgPropertyPrice: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReportData = async () => {
            try {
                const [properties, clients] = await Promise.all([
                    api.get("/properties/"),
                    api.get("/clients/"),
                ]);

                // Process properties data
                const propsByType: { [key: string]: number } = {};
                const propsByStatus: { [key: string]: number } = {};
                let totalValue = 0;

                properties.data.forEach((prop: any) => {
                    propsByType[prop.property_type] = (propsByType[prop.property_type] || 0) + 1;
                    propsByStatus[prop.status] = (propsByStatus[prop.status] || 0) + 1;
                    totalValue += parseFloat(prop.price);
                });

                // Process clients data
                const clientsByType: { [key: string]: number } = {};
                const clientsBySource: { [key: string]: number } = {};

                clients.data.forEach((client: any) => {
                    clientsByType[client.client_type] = (clientsByType[client.client_type] || 0) + 1;
                    clientsBySource[client.source] = (clientsBySource[client.source] || 0) + 1;
                });

                setData({
                    propertiesByType: propsByType,
                    propertiesByStatus: propsByStatus,
                    clientsByType,
                    clientsBySource,
                    totalRevenue: totalValue,
                    avgPropertyPrice: properties.data.length > 0 ? totalValue / properties.data.length : 0,
                });
            } catch (err) {
                console.error("Error fetching report data:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchReportData();
    }, []);

    const renderBarChart = (data: { [key: string]: number }, title: string, color: string) => {
        const maxValue = Math.max(...Object.values(data));

        return (
            <div className="card">
                <h3 className="text-lg font-bold mb-4">{title}</h3>
                <div className="space-y-3">
                    {Object.entries(data).map(([key, value]) => (
                        <div key={key}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="font-medium">{key}</span>
                                <span className="text-muted-foreground">{value}</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2">
                                <div
                                    className={`h-2 rounded-full ${color}`}
                                    style={{ width: `${(value / maxValue) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (loading) {
        return <p className="text-muted-foreground">Cargando reportes...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Reportes y KPIs</h2>
                <p className="text-muted-foreground">Análisis detallado de tu operación inmobiliaria</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-green-500" />
                        </div>
                        <p className="text-sm text-muted-foreground">Valor Total Portafolio</p>
                    </div>
                    <h3 className="text-3xl font-bold">${(data.totalRevenue / 1000000000).toFixed(2)}B</h3>
                    <p className="text-xs text-muted-foreground mt-1">COP Mil Millones</p>
                </div>

                <div className="card bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                            <Home className="w-5 h-5 text-blue-500" />
                        </div>
                        <p className="text-sm text-muted-foreground">Precio Promedio</p>
                    </div>
                    <h3 className="text-3xl font-bold">${(data.avgPropertyPrice / 1000000).toFixed(0)}M</h3>
                    <p className="text-xs text-muted-foreground mt-1">Por Propiedad</p>
                </div>

                <div className="card bg-gradient-to-br from-purple-500/10 to-purple-500/5 border-purple-500/20">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-purple-500" />
                        </div>
                        <p className="text-sm text-muted-foreground">Tasa de Conversión</p>
                    </div>
                    <h3 className="text-3xl font-bold">
                        {Object.values(data.clientsByType).length > 0
                            ? ((data.clientsByType.BUYER || 0) / Object.values(data.clientsByType).reduce((a, b) => a + b, 0) * 100).toFixed(0)
                            : 0}%
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">Leads a Compradores</p>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {renderBarChart(data.propertiesByType, "Propiedades por Tipo", "bg-blue-500")}
                {renderBarChart(data.propertiesByStatus, "Propiedades por Estado", "bg-green-500")}
                {renderBarChart(data.clientsByType, "Clientes por Tipo", "bg-purple-500")}
                {renderBarChart(data.clientsBySource, "Clientes por Fuente", "bg-yellow-500")}
            </div>

            {/* Summary Card */}
            <div className="card bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                    <BarChart3 className="w-6 h-6 text-primary" />
                    <h3 className="text-lg font-bold">Resumen Ejecutivo</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="text-muted-foreground">Total Propiedades Activas</p>
                        <p className="font-bold text-lg">{Object.values(data.propertiesByStatus).reduce((a, b) => a + b, 0)}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Total Clientes Activos</p>
                        <p className="font-bold text-lg">{Object.values(data.clientsByType).reduce((a, b) => a + b, 0)}</p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Tipo de Propiedad Más Común</p>
                        <p className="font-bold text-lg">
                            {Object.entries(data.propertiesByType).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
                        </p>
                    </div>
                    <div>
                        <p className="text-muted-foreground">Principal Fuente de Clientes</p>
                        <p className="font-bold text-lg">
                            {Object.entries(data.clientsBySource).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
