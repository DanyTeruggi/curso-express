const {createTimeBlockService, listReservationsService} = require('../services/adminService');

const createTimeBlock = async (req, res) => {
    if(req.user.role !== 'ADMIN') {
        return res.status(403).json({message: 'Acceso denegado'});
    }

    const {startTime, endTime} = req.body;

    try {
        const newTimeBlock = await createTimeBlockService(startTime, endTime);
        res.status(201).json(newTimeBlock);
    } catch (error) {
        res.status(500).json({message: 'Error al crear el bloque de tiempo'});
    };
}

const listReservations = async (req, res) => {
    if(req.user.role !== 'ADMIN') {
        return res.status(403).json({message: 'Acceso denegado'});
    }

    try {
        const reservations = await listReservationsService();
        res.status(200).json(reservations);
    } catch (error) {
        res.status(500).json({message: 'Error al listar las reservas'});
    }
}

module.exports = {
    createTimeBlock,
    listReservations
}