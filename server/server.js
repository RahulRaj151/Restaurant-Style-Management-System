import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import consumerRoutes from './routes/consumerRoutes.js';
import menuRoutes from './routes/menuRoutes.js';
import errorHandler from './middleware/errorMiddleware.js';

dotenv.config();
connectDB();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (_req, res) => res.status(200).json({ success: true, message: 'API is running' }));
app.use('/api/consumers', consumerRoutes);
app.use('/api/menu', menuRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
