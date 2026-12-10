import express from 'express'
import cors from 'cors'
import db from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import cookieParser from 'cookie-parser'

const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors());
app.use(cookieParser());

app.use('/api/auth', authRoutes)

app.get('/', (req,res) => {
    res.send("Mysql express api is working")
})

async function startServer() {
    try {
        const connection = await db.getConnection();
        console.log('Mysql database connected successfully');
        connection.release();

        app.listen(PORT, () =>{
            console.log(`Server is running at port ${PORT}`)
        })
    }
    catch (err) {
        console.error('Database connection failed', err);
        process.exit(1);
    }
}

startServer()

