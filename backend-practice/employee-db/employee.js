import express from 'express'
import dotenv from 'dotenv'
import EmployeesRoutes from './routes/EmployeesRoutes.js'

dotenv.config();
const PORT = process.env.PORT || 3001;
const app = express.app();
app.use(express.json());

app.get('/api/employees', EmployeesRoutes);

app.get('/', (req, res) => {
    res.send("Mysql is running");
})

app.listen(PORT, () => {
    console.log(`Server is running on the port: ${PORT}`);
})