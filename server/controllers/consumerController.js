import Consumer from '../models/Consumer.js';

export const registerConsumer = async (req, res, next) => {
  try {
    const { name, email, phoneNumber } = req.body;
    const consumer = await Consumer.create({ name, email, phoneNumber });
    return res.status(201).json({ success: true, message: 'Consumer registered successfully', data: consumer });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }
    return next(error);
  }
};

export const getConsumers = async (_req, res, next) => {
  try {
    const consumers = await Consumer.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: consumers.length, data: consumers });
  } catch (error) {
    return next(error);
  }
};
