import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import roleRoutes from './routes/RoleRoutes.js';
import userRoutes from './routes/UserRoutes.js';
import setupSwagger from './config/swagger.js';

dotenv.config();

const app = express();

// Connect to Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/roles', roleRoutes);
app.use('/users', userRoutes);

// Setup Swagger documentation
setupSwagger(app);

// Keep base API route
app.get('/api', (req, res) => {
  res.redirect('/api-docs');
});
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
