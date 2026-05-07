import MenuItem from '../models/MenuItem.js';

export const addMenuItem = async (req, res, next) => {
  try {
    const menuItem = await MenuItem.create(req.body);
    return res.status(201).json({ success: true, message: 'Menu item added successfully', data: menuItem });
  } catch (error) {
    return next(error);
  }
};

export const getMenuItems = async (req, res, next) => {
  try {
    const { filter } = req.query;
    const query = {};

    if (filter === 'below100') query.price = { $lt: 100 };
    if (filter === '100to500') query.price = { $gte: 100, $lte: 500 };

    const items = await MenuItem.find(query).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    return next(error);
  }
};
