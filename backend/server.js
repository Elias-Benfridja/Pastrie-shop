require('dotenv').config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan')
const cakesRouter = require('./routes/cakes')
const ordersRouter = require('./routes/orders')
const authRouter = require('./routes/auth');

const app = express();
const port = process.env.PORT || 3000


app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}))

app.use(express.json())

app.use(morgan('dev'))

app.use('/cakes', cakesRouter)

app.use('/orders', ordersRouter)

app.use('/auth', authRouter)

app.use(express.static('public'));

// pool.query('SELECT NOW()', (err, res) => {
//     if (err) {
//         console.error('Database connection error:', err);
//     } else {
//         console.log('Database connected:', res.rows[0]);
//     }
// });



app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
});