"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";

interface Property {
    id: number;
    title: string;
    price: string;
    city: string;
    status: string;
    area_sqm: number;
}

export default function PropertiesPage() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await api.get("/properties/");
                setProperties(response.data);
            } catch (err: any) {
                console.error("Error fetching properties:", err);
                setError("No se pudieron cargar las propiedades.");
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    if (loading) return <p className="text-muted-foreground">Cargando inmuebles...</p>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Gestión de Propiedades</h2>
                <button className="btn btn-primary">+ Nueva Propiedad</button>
            </div>

            {error ? (
                <div className="card bg-destructive/10 border-destructive text-destructive p-4">
                    {error}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.length === 0 ? (
                        <div className="card col-span-full py-12 text-center text-muted-foreground">
                            No hay inmuebles registrados todavía.
                        </div>
                    ) : (
                        properties.map((property) => (
                            <div key={property.id} className="card hover:border-primary transition-colors">
                                <div className="h-40 bg-secondary rounded-lg mb-4 flex items-center justify-center text-muted-foreground">
                                    Imagen Inmueble
                                </div>
                                <h3 className="font-bold text-lg truncate">{property.title}</h3>
                                <p className="text-primary font-bold mt-1">${parseFloat(property.price).toLocaleString('es-CO')}</p>
                                <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                                    <span>{property.city}</span>
                                    <span>{property.area_sqm} m²</span>
                                </div>
                                <div className={`inline-block mt-4 px-2 py-1 rounded text-xs font-bold ${property.status === "AVAILABLE" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                                    }`}>
                                    {property.status}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
