import Link from "next/link";
import { Hotel } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full py-6 px-8 flex items-center justify-between bg-white/80 backdrop-blur-md fixed top-0 z-50 border-b border-gray-100">
      <div className="flex items-center gap-2">
        <Hotel className="text-gold w-8 h-8" />
        <span className="font-serif text-2xl font-bold tracking-tight text-gray-900">
          Grand Horizon
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <Link href="#" className="hover:text-gold transition-colors">Inicio</Link>
        <Link href="#rooms" className="hover:text-gold transition-colors">Habitaciones</Link>
        <Link href="#" className="hover:text-gold transition-colors">Servicios</Link>
        <Link href="#" className="hover:text-gold transition-colors">Contacto</Link>
      </div>
      <div>
        <Link
          href="#rooms"
          className="bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Reservar Ahora
        </Link>
      </div>
    </nav>
  );
}
