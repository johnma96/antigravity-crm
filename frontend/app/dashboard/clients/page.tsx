"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Users, Mail, Phone, DollarSign } from "lucide-react";

interface Client {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    client_type: string;
    source: string;
    budget: string | null;
    interest: string;
}

export default function ClientsPage() {
    const [clients, setClients] = useState<Client[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const response = await api.get("/clients/");
                setClients(response.data);
            } catch (err: any) {
                console.error("Error fetching clients:", err);
                setError("No se pudieron cargar los clientes.");
            } finally {
                setLoading(false);
            }
        };

        fetchClients();
    }, []);

    const getClientTypeBadge = (type: string) => {
        const badges: Record<string, string> = {
            LEAD: "bg-yellow-500/10 text-yellow-500",
            PROSPECT: "bg-blue-500/10 text-blue-500",
            BUYER: "bg-green-500/10 text-green-500",
            SELLER: "bg-purple-500/10 text-purple-500",
        };
        return badges[type] || "bg-gray-500/10 text-gray-500";
    };

    if (loading) return <p className="text-muted-foreground">Cargando clientes...</p>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Gestión de Clientes</h2>
                <button className="btn btn-primary">+ Nuevo Cliente</button>
            </div>

            {error ? (
                <div className="card bg-destructive/10 border-destructive text-destructive p-4">
                    {error}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clients.length === 0 ? (
                        <div className="card col-span-full py-12 text-center text-muted-foreground">
                            No hay clientes registrados todavía.
                        </div>
                    ) : (
                        clients.map((client) => (
                            <div key={client.id} className="card hover:border-primary transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                                        <Users className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{client.first_name} {client.last_name}</h3>
                                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${getClientTypeBadge(client.client_type)}`}>
                                            {client.client_type}
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Mail className="w-4 h-4" />
                                        <span className="truncate">{client.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Phone className="w-4 h-4" />
                                        <span>{client.phone}</span>
                                    </div>
                                    {client.budget && (
                                        <div className="flex items-center gap-2 text-primary font-bold">
                                            <DollarSign className="w-4 h-4" />
                                            <span>${parseFloat(client.budget).toLocaleString('es-CO')}</span>
                                        </div>
                                    )}
                                </div>

                                {client.interest && (
                                    <p className="mt-4 text-sm text-muted-foreground line-clamp-2">
                                        {client.interest}
                                    </p>
                                )}
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
