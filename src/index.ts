import express from 'express';
import drinkRouter from './routes/drinks.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use('/api/drinks', drinkRouter);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', message: 'API is running' });
});

app.listen(PORT, () => {
    console.log( 'Server running on http://localhost:${PORT}');
});