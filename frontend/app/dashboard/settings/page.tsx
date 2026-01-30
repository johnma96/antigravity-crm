"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
    const [language, setLanguage] = useState("es");

    useEffect(() => {
        // Load saved language preference
        const savedLang = localStorage.getItem("language") || "es";
        setLanguage(savedLang);
    }, []);

    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLang = e.target.value;
        setLanguage(newLang);
        localStorage.setItem("language", newLang);

        // Show confirmation
        alert(`Idioma cambiado a: ${newLang === "es" ? "Español" : "English"}`);
    };

    return (
        <div className="card">
            <h2 className="text-xl font-bold mb-4">Configuración del Perfil</h2>
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium mb-2">Nombre de Usuario</label>
                    <input
                        type="text"
                        value="admin"
                        disabled
                        className="w-full px-3 py-2 bg-secondary border border-border rounded-md opacity-50"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">Idioma / Language</label>
                    <select
                        value={language}
                        onChange={handleLanguageChange}
                        className="w-full px-3 py-2 bg-background border border-border rounded-md cursor-pointer hover:border-primary transition-colors"
                    >
                        <option value="es">Español</option>
                        <option value="en">English</option>
                    </select>
                    <p className="text-xs text-muted-foreground mt-2">
                        {language === "es"
                            ? "Selecciona tu idioma preferido para la interfaz"
                            : "Select your preferred interface language"}
                    </p>
                </div>

                <div className="pt-4 border-t border-border">
                    <button className="btn btn-primary">
                        {language === "es" ? "Guardar Cambios" : "Save Changes"}
                    </button>
                </div>
            </div>
        </div>
    );
}
