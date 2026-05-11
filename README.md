# 📅 Booking API SaaS-ready - Backend

API RESTful desarrollada con Node.js, Express y MongoDB enfocada en la gestión avanzada de reservas para negocios.

Este proyecto fue diseñado como una simulación real de un sistema SaaS de turnos, priorizando la lógica de negocio, la arquitectura backend y la 
resolución de problemas complejos relacionados con disponibilidad, manejo de fechas, concurrencia y prevención de solapamientos.

---

# 🛠️ Tecnologías Utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- express-validator
- node-cron

---

# 🧠 Características principales

## ✅ Disponibilidad Dinámica

Los horarios disponibles no se almacenan en la base de datos.

La API genera dinámicamente los slots disponibles utilizando:

- horarios del negocio
- duración del servicio
- reservas existentes
- bloqueos manuales

Esto evita inconsistencias y permite mayor flexibilidad y escalabilidad.

## ✅ Prevención de Double Booking

La lógica de reservas implementa validaciones de solapamiento utilizando rangos de tiempo:

```txt
A.start < B.end && A.end > B.start
Además, las operaciones críticas utilizan MongoDB Transactions para evitar race conditions y reservas duplicadas en escenarios concurrentes.

## ✅ Sistema de Cancelaciones

Las reservas utilizan soft delete mediante estados (confirmed, cancelled) en lugar de eliminar registros físicamente.

Esto permite:

- mantener historial
- auditoría
- liberar automáticamente horarios cancelados

## ✅ Blocked Slots

El sistema permite bloquear manualmente franjas horarias para casos como:

- vacaciones
- almuerzos
- reuniones
- feriados
- mantenimiento

## ✅ Notificaciones Simuladas

Se implementó una capa desacoplada de notificaciones para simular:

- confirmaciones de reservas
- cancelaciones
- recordatorios automáticos

Actualmente se simulan mediante console.log, pero la arquitectura está preparada para integrar servicios reales como:
Nodemailer, Resend o AWS SES

## ✅ Cron Jobs

El proyecto incluye tareas programadas utilizando node-cron para automatizar recordatorios de reservas próximas.

---

# 📡 Endpoints principales

- GET /api/availability
- POST /api/appointments
- PATCH /api/appointments/:id/cancel
- GET /api/appointments 
- POST /api/blocked-slots

---

# 🚀 Objetivos del Proyecto

El objetivo principal fue construir un backend profesional capaz de manejar:

- Disponibilidad dinámica
- Reservas en tiempo real
- Prevención de double-booking
- Cancelaciones y liberación automática de horarios
- Bloqueo manual de franjas horarias
- Automatización de recordatorios
- Arquitectura limpia y escalable
