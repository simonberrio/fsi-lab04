"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function seedRooms() {
  const existingRooms = await prisma.room.count();
  if (existingRooms > 0) return;

  await prisma.room.createMany({
    data: [
      {
        number: "101",
        type: "Suite Presidencial",
        price: 350,
        capacity: 2,
        description: "Experimenta el lujo absoluto en nuestra suite con vista panorámica, jacuzzi privado y servicio de mayordomo las 24 horas.",
        imageUrl: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1000",
        amenities: "WiFi,Desayuno,Jacuzzi,Vista al mar",
      },
      {
        number: "201",
        type: "Habitación Doble Deluxe",
        price: 180,
        capacity: 4,
        description: "Ideal para familias o amigos. Amplia y luminosa con camas cómodas y balcón privado hacia la ciudad.",
        imageUrl: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000",
        amenities: "WiFi,TV Cable,Balcón",
      },
      {
        number: "301",
        type: "Sencilla Ejecutiva",
        price: 120,
        capacity: 1,
        description: "Perfecta para viajes de negocios. Equipada con escritorio ergonómico, internet de alta velocidad y ambiente tranquilo.",
        imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1000",
        amenities: "WiFi Rápido,Escritorio,Caja Fuerte",
      }
    ]
  });
}

export async function getRooms() {
  await seedRooms(); // Aseguramos que haya datos iniciales
  return await prisma.room.findMany();
}

export async function createReservation(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  roomId: string;
  checkIn: Date;
  checkOut: Date;
  totalPrice: number;
}) {
  const { firstName, lastName, email, phone, roomId, checkIn, checkOut, totalPrice } = data;

  // Verificamos disponibilidad básica en fechas
  const overlappingReservation = await prisma.reservation.findFirst({
    where: {
      roomId: roomId,
      status: { not: "CANCELLED" },
      AND: [
        { checkIn: { lt: checkOut } },
        { checkOut: { gt: checkIn } }
      ]
    }
  });

  if (overlappingReservation) {
    throw new Error("La habitación no está disponible en las fechas seleccionadas.");
  }

  // Encontrar o crear huésped
  let guest = await prisma.guest.findUnique({ where: { email } });
  if (!guest) {
    guest = await prisma.guest.create({
      data: { firstName, lastName, email, phone }
    });
  }

  // Buscar el nombre de la habitación para el correo
  const room = await prisma.room.findUnique({ where: { id: roomId } });

  // Crear la reserva
  const reservation = await prisma.reservation.create({
    data: {
      guestId: guest.id,
      roomId,
      checkIn,
      checkOut,
      totalPrice,
      status: "CONFIRMED"
    }
  });

  // Notificar a n8n
  try {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          email,
          roomId: room?.type || roomId,
          checkIn: checkIn.toISOString().split("T")[0],
          checkOut: checkOut.toISOString().split("T")[0],
          totalPrice
        })
      });
    }
  } catch (error) {
    console.error("Error notificando a n8n:", error);
  }

  revalidatePath("/");
  return reservation;
}
