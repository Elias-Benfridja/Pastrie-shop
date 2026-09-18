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


const prisma = require('./prisma');
const bcrypt = require('bcrypt');

async function seedAdmin() {
    const adminCount = await prisma.admins.count();

    if (adminCount === 0) {
        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD || 'admin123',
            10
        );

        await prisma.admins.create({
            data: {
                username: process.env.ADMIN_USERNAME || 'admin',
                password: hashedPassword,
            },
        });

        console.log('Default admin created');
    }
};

seedAdmin().catch(console.error);

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
});