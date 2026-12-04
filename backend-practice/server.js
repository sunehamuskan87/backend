import express from 'express'
import dotenv from 'dotenv'
import studentRoutes from './routes/StudentRoutes.js' 

const app = express();
dotenv.config();
// Port 3001 is already used by macOS Control Center on this machine.
const PORT = process.env.APP_PORT || 3001;

app.use(express.json())
app.use('/api/students', studentRoutes)

app.get('/', (req, res) => {
    res.send("Mysql express api is working")
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
