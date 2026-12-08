import express from 'express'
import dotenv from 'dotenv'
import EmployeesRoutes from './routes/EmployeesRoutes.js'
import AdminRoutes from './routes/AdminRoutes.js'
import cors from 'cors'

dotenv.config();
const PORT = process.env.PORT || 3001;
const app = express();

//Middleware
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use('/api/employees', EmployeesRoutes);
app.use('/api/admin/employees', AdminRoutes);

app.get('/', (req, res) => {
    res.send("Mysql is running");
})

app.listen(PORT, () => {
    console.log(`Server is running on the port: ${PORT}`);
})
