"use client";

import { useState } from "react";
import { Room } from "@prisma/client";
import BookingWizard from "./BookingWizard";

export default function RoomCard({ room }: { room: Room }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
        <div className="h-64 bg-gray-200 relative overflow-hidden flex-shrink-0">
          {/* Using img tag to avoid strict next.config domains in a lab environment */}
          <img 
            src={room.imageUrl || ""} 
            alt={room.type} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-serif text-xl font-bold text-gray-900">{room.type}</h3>
              <p className="text-sm text-gray-500">{room.capacity} Huéspedes • WiFi Incluido</p>
            </div>
            <div className="text-right">
              <span className="block text-gold font-bold text-xl">${room.price}</span>
              <span className="text-xs text-gray-400">por noche</span>
            </div>
          </div>
          <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
            {room.description}
          </p>
          <div className="flex gap-2 mb-6 flex-wrap">
            {room.amenities.split(',').map((amenity, i) => (
              <span key={i} className="bg-gray-50 text-gray-500 text-xs px-2 py-1 rounded-md border border-gray-100">
                {amenity}
              </span>
            ))}
          </div>
          <button 
            onClick={() => setIsBookingOpen(true)}
            className="w-full bg-gray-50 text-gray-900 border border-gray-200 py-3 rounded-xl text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors duration-300"
          >
            Reservar Ahora
          </button>
        </div>
      </div>

      {isBookingOpen && (
        <BookingWizard room={room} onClose={() => setIsBookingOpen(false)} />
      )}
    </>
  );
}
