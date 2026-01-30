"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { FileText, Download, Calendar } from "lucide-react";

interface Document {
    id: number;
    title: string;
    document_type: string;
    file: string;
    created_at: string;
    client: number | null;
    property: number | null;
}

export default function DocumentsPage() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDocuments = async () => {
            try {
                const response = await api.get("/documents/");
                setDocuments(response.data);
            } catch (err: any) {
                console.error("Error fetching documents:", err);
                setError("No se pudieron cargar los documentos.");
            } finally {
                setLoading(false);
            }
        };

        fetchDocuments();
    }, []);

    const getDocumentIcon = (type: string) => {
        return <FileText className="w-8 h-8 text-primary" />;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (loading) return <p className="text-muted-foreground">Cargando documentos...</p>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Documentación Legal</h2>
                <button className="btn btn-primary">+ Subir Documento</button>
            </div>

            {error ? (
                <div className="card bg-destructive/10 border-destructive text-destructive p-4">
                    {error}
                </div>
            ) : (
                <div className="space-y-4">
                    {documents.length === 0 ? (
                        <div className="card py-12 text-center text-muted-foreground">
                            No hay documentos registrados todavía.
                        </div>
                    ) : (
                        documents.map((doc) => (
                            <div key={doc.id} className="card hover:border-primary transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                                            {getDocumentIcon(doc.document_type)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{doc.title}</h3>
                                            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                                <span className="px-2 py-1 bg-secondary rounded text-xs font-bold">
                                                    {doc.document_type}
                                                </span>
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>{formatDate(doc.created_at)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="btn btn-secondary flex items-center gap-2">
                                        <Download className="w-4 h-4" />
                                        Descargar
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
