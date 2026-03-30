
const reservationService = require('../services/reservationService');


exports.createReservation = async (req, res) => {
    try {
        // Lógica para crear una nueva reserva
        const reservation = await reservationService.createReservation(req.body);
        res.status(201).json(reservation);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.getReservation = async (req, res) => {
    try {
        // Lógica para obtener una reserva por ID
        const reservation = await reservationService.getReservation(req.params.id);
        if (!reservation) {
            return res.status(404).json({ error: 'Reserva no encontrada' });
        }
        res.status(200).json(reservation);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

exports.updateReservation = async (req, res) => {
  try {
    const reservation = await reservationService.updateReservation(req.params.id, req.body);
    if (!reservation) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }
    return res.status(200).json(reservation);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

exports.deleteReservation = async (req, res) => {
  try {
    const reservation = await reservationService.deleteReservation(req.params.id);
    if (!reservation) {
      return res.status(404).json({ error: "Reserva no encontrada" });
    }
    return res.status(204).send();
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};