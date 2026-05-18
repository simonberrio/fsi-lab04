"use client";

import { useState } from "react";
import { createReservation } from "@/actions/hotel";
import { Room } from "@prisma/client";

interface BookingWizardProps {
  room: Room;
  onClose: () => void;
}

export default function BookingWizard({ room, onClose }: BookingWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const calculateDays = () => {
    if (!formData.checkIn || !formData.checkOut) return 0;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diff = end.getTime() - start.getTime();
    const days = Math.ceil(diff / (1000 * 3600 * 24));
    return days > 0 ? days : 0;
  };

  const days = calculateDays();
  const totalPrice = days * room.price;

  const handleNext = () => {
    if (step === 1) {
      if (!formData.checkIn || !formData.checkOut) {
        setError("Por favor selecciona ambas fechas.");
        return;
      }
      if (days <= 0) {
        setError("La fecha de salida debe ser posterior a la de llegada.");
        return;
      }
      setError(null);
      setStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createReservation({
        roomId: room.id,
        checkIn: new Date(formData.checkIn),
        checkOut: new Date(formData.checkOut),
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        totalPrice: totalPrice,
      });
      setSuccess(true);
    } catch (err: any) {
      setError(err.message || "Ocurrió un error al reservar.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">¡Reserva Confirmada!</h2>
          <p className="text-gray-600 mb-6">Tu estancia en {room.type} ha sido reservada con éxito. Te hemos enviado un correo con los detalles.</p>
          <button onClick={onClose} className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gold transition-colors">
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative my-auto">
        <button onClick={onClose} className="absolute top-4 right-6 text-gray-400 hover:text-gray-600 text-2xl font-bold">×</button>
        
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-2">Reservar {room.type}</h2>
        <p className="text-gray-500 text-sm mb-6">Paso {step} de 2</p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 border border-red-100">
            {error}
          </div>
        )}

        {step === 1 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Llegada</label>
                <input 
                  type="date" 
                  value={formData.checkIn}
                  onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salida</label>
                <input 
                  type="date" 
                  value={formData.checkOut}
                  onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent text-gray-800"
                />
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl flex justify-between items-center border border-gray-100 mt-4">
              <span className="text-gray-600 font-medium">Total ({days} noches)</span>
              <span className="text-xl font-bold text-gold">${totalPrice}</span>
            </div>
            <button 
              onClick={handleNext}
              className="w-full mt-4 bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gold transition-colors"
            >
              Continuar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                <input required type="text" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
                <input required type="text" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo Electrónico</label>
              <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
              <input required type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-gold" />
            </div>
            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors">Volver</button>
              <button type="submit" disabled={loading} className="w-2/3 bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gold transition-colors disabled:opacity-70">
                {loading ? "Procesando..." : `Confirmar y Pagar $${totalPrice}`}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
