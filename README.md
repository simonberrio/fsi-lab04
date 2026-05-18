# 🌟 Sistema de Reservas Hoteleras: "Grand Horizon"

Este proyecto de reservas hoteleras fue desarrollado de principio a fin de manera autónoma en colaboración con **Antigravity AI (Agente Experto)**, como parte de un laboratorio práctico.

## 🧠 ¿Cómo se logró este proyecto?

El proceso de desarrollo estuvo guiado estrictamente por tres "habilidades" (skills) diseñadas específicamente para el agente:

1. **`protocolo-desarrollo`**: Impuso un marco de trabajo de 6 fases, obligando al agente a realizar una investigación, generar un plan de implementación, diseñar la interfaz, ejecutar el código, revisar y refinar.
2. **`disenador-landing-pages`**: Aseguró que la estética de la aplicación no fuera genérica. Instruyó al agente para utilizar Tailwind CSS, incorporar modos de "glassmorphism", tipografías elegantes (Inter y Playfair Display) y paletas de colores sofisticadas (tonos dorados y claros).
3. **`reservas-hoteleras`**: Proporcionó el modelo de dominio experto. Definió cómo estructurar la base de datos (Huéspedes, Habitaciones, Reservas) y las reglas de negocio (calcular totales y verificar disponibilidad antes de guardar).

### Interacción en el Chat
Durante el desarrollo, la IA y el usuario interactuaron estrechamente. La IA generó planes y código, mientras que el usuario asistió superando bloqueos de la terminal (como ejecutar `npm install` de forma interactiva).

*(Aquí van las imágenes de la conversación)*:
![Captura de pantalla de la interacción 1](./1.png)
![Captura de pantalla de la interacción 2](./2.png)
![Captura de pantalla de la interacción 3](./3.png)
![Captura de pantalla de la interacción 4](./4.png)
![Captura de pantalla de la interacción 5](./5.png)
![Captura de pantalla de la interacción 6](./6.png)

## 📄 Artefactos Generados por la IA

Durante el proceso, el agente generó documentos de arquitectura y planeación que quedaron registrados. Puedes revisarlos aquí:

1. **[Plan de Implementación (Fase 1 y 2)](C:\Users\simon\.gemini\antigravity\brain\0cf3439e-c5db-4aa8-9438-cfd3c70b9b7d\implementation_plan.md)**: El documento donde la IA propuso la estructura del proyecto y los requerimientos y esperó aprobación del usuario.
2. **[Scratchpad de Navegación del Agente](C:\Users\simon\.gemini\antigravity\brain\0cf3439e-c5db-4aa8-9438-cfd3c70b9b7d\browser\scratchpad_5pxwhndu.md)**: Registro interno del agente usando el navegador web para probar la página final.
3. **[Documento de Recorrido (Walkthrough)](C:\Users\simon\.gemini\antigravity\brain\0cf3439e-c5db-4aa8-9438-cfd3c70b9b7d\walkthrough.md)**: El reporte final de la aplicación con la demostración en video y las instrucciones para ejecutar el código.

## 🛠️ Stack Tecnológico
- **Framework:** Next.js 15 (App Router)
- **Base de Datos:** SQLite gestionado con Prisma ORM
- **Estilos:** Tailwind CSS v4
- **Iconos:** Lucide React
- **Automatización:** n8n (Integrado vía Model Context Protocol)

## 🤖 Automatización de Correos con n8n

Para notificar al huésped sobre su reserva exitosa, el agente autónomo diseñó, programó (usando el SDK de n8n) y desplegó de forma remota un flujo de automatización completo en un servidor de n8n, valiéndose de la tecnología **Model Context Protocol (MCP)** para controlar la instancia externa.

El flujo incluye:
1. **Webhook:** Captura un POST desde el Backend (Server Actions) de Next.js con los datos de la reserva.
2. **Set Fields:** Formatea el cuerpo del correo con detalles (nombre, total, fechas, tipo de habitación).
3. **Gmail:** Envia exitosamente la "Confirmación de Reserva" al correo real del huésped.

> **Enlace del Flujo Desplegado:** [Ver Flujo en n8n](https://simonberrioudea.app.n8n.cloud/workflow/cQ9qMDWeXe8OghVP)

## 🚀 Cómo correr el proyecto localmente

1. Clona el repositorio e instala dependencias:
```bash
npm install
```

2. Sincroniza la base de datos de Prisma:
```bash
npx prisma db push
```

3. Corre el servidor de desarrollo:
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la página. Las tarjetas de las habitaciones se cargarán automáticamente desde SQLite en el primer inicio.
