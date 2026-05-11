export const sendAppointmentConfirmation = async ({ clientName, clientEmail, startTime }) => {

    console.log (`
        📧 CONFIRMACIÓN DE RESERVA

        Para: ${clientEmail}

        Hola ${clientName},
        tu reserva fue confirmada.

        Fecha:
        ${startTime}
    `)

}
