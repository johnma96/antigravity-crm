import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <main className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-bold text-primary">CRM Inmobiliario</h1>
        <p className="text-muted-foreground">Sistema de Gestión Inteligente</p>

        <div className="flex gap-4 mt-8">
          <Link href="/dashboard" className="btn btn-primary">
            Ir al Dashboard
          </Link>
          <Link href="/login" className="btn btn-outline">
            Iniciar Sesión
          </Link>
        </div>
      </main>
    </div>
  );
}
