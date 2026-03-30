const appointmentService = require('../services/appointmentService'); // Importar el servicio de citas



exports.getUserAppointments = async (req, res) => {
    try {
        const userId = req.params.id;       
        const appointments = await appointmentService.getUserAppointments(userId);
        res.json(appointments);
    } catch (error) {   
        console.error('Error al obtener el historial de citas del usuario:', error);
        res.status(500).json({ message: 'Error al obtener el historial de citas del usuario' });
    }   
};

