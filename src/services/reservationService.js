const { PrismaClient } = require('@prisma/client');
const { parse } = require('dotenv');
const prisma = new PrismaClient();


// Lógica para crear una nueva reserva
exports.createReservation = async (data) => {
    const conflic = await prisma.appointment.findFirst({
        where: {
            date: data.date,
            timeBlockId: data.timeBlockId
        }
    });

    if (conflic) {
        throw new Error('Ya existe una reserva para esa fecha y hora');
    }
    return prisma.appointment.create({ data });
}


exports.getReservation = async (id) => {
    return prisma.appointment.findUnique({
        where: { id: parseInt(id, 10) }
    });
}

exports.updateReservation = async (id, data) => {
    const conflic = await prisma.appointment.findFirst({
        where: { 
            date: data.date,
            timeBlockId: data.timeBlockId,
            id: { not: parseInt(id, 10) }
        }
    });

    if (conflic) {
        throw new Error('El horario seleccionado ya está reservado para esa fecha');
    }

    return prisma.appointment.update({
        where: { id: parseInt(id, 10) },
        data
    });
}


exports.deleteReservation = async (id) => {
    return prisma.appointment.delete({
        where: { id: parseInt(id, 10) }
    });
}
