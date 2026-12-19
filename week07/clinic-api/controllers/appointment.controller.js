import { Appointment } from "../models/appointment.model.js";

// bouns
export async function getAll(req, res) {
  try {
    const { status, doctorName, sort, limit } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (doctorName) filter.doctorName = doctorName;

    let query = Appointment.find(filter);

    if (sort) {
      query = query.sort(sort);
    } else {
      query = query.sort({ createdAt: -1 });
    }

    if (limit !== undefined) {
      const parsedLimit = Number(limit);
      if (!Number.isInteger(parsedLimit) || parsedLimit <= 0) {
        return res
          .status(400)
          .json({ message: "limit must be a positive integer" });
      }
      query = query.limit(parsedLimit);
    }

    const appointments = await query;
    return res.status(200).json(appointments);
  } 
  catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function getOne(req, res) {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    return res.status(200).json(appointment);
  } 
  catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function create(req, res) {
  try {
    const appointment = await Appointment.create(req.body);
    return res.status(201).json(appointment);
  } 
  catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
}

export async function update(req, res) {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after", runValidators: true }
    );
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    return res.status(200).json(appointment);
  } 
  catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
}

export async function remove(req, res) {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }
    return res.status(200).json({ message: "Appointment deleted", appointment });
  } 
  catch (error) {
    return res.status(500).json({ message: error.message });
  }
}