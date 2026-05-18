import Navbar from "@/components/Navbar";
import { Calendar, Users } from "lucide-react";
import { getRooms } from "@/actions/hotel";
import RoomCard from "@/components/RoomCard";

export default async function Home() {
  const rooms = await getRooms();

  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-[#fdfdfd]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="w-full pt-32 pb-20 px-8 flex flex-col items-center text-center relative overflow-hidden min-h-[80vh] justify-center">
        {/* Abstract Background Element */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gold/10 blur-[120px] -z-10" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-100/40 blur-[120px] -z-10" />

        <h1 className="font-serif text-5xl md:text-7xl font-bold text-gray-900 max-w-4xl leading-tight mb-6">
          Experimenta el Lujo y <br />
          <span className="text-gold italic">Confort Absoluto</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12">
          Reserva tu estancia perfecta en Grand Horizon. Diseñado para ofrecerte la paz que necesitas con un servicio excepcional en el corazón de la ciudad.
        </p>

        {/* Quick Search Floating Bar */}
        <div className="bg-white p-4 md:p-6 rounded-3xl shadow-xl shadow-gray-200/50 flex flex-col md:flex-row items-center gap-4 w-full max-w-4xl border border-gray-100/50 backdrop-blur-sm">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 w-full">
            <Calendar className="text-gold w-5 h-5" />
            <div className="flex flex-col text-left">
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Llegada</span>
              <span className="text-sm font-medium text-gray-900">Seleccionar fecha</span>
            </div>
          </div>
          <div className="hidden md:block w-px h-10 bg-gray-200"></div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 w-full">
            <Calendar className="text-gold w-5 h-5" />
            <div className="flex flex-col text-left">
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Salida</span>
              <span className="text-sm font-medium text-gray-900">Seleccionar fecha</span>
            </div>
          </div>
          <div className="hidden md:block w-px h-10 bg-gray-200"></div>
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-100 w-full">
            <Users className="text-gold w-5 h-5" />
            <div className="flex flex-col text-left">
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Huéspedes</span>
              <span className="text-sm font-medium text-gray-900">2 Adultos</span>
            </div>
          </div>
          <button className="w-full md:w-auto bg-gray-900 text-white px-8 py-4 rounded-2xl font-medium hover:bg-gold transition-colors duration-300 shadow-md">
            Buscar
          </button>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="w-full py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold text-gray-900 mb-4">Nuestras Habitaciones</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra selección de espacios diseñados para tu máximo descanso. Cada habitación es un oasis de paz.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>
    </main>
  );
}
