import express from 'express'
import { db_connection } from '../config/db.js'
const router = express.Router();

//Fetch all employers
router.get('/', async (req, res) => {
    try {
        const [employees] = await db_connection.execute(`SELECT * FROM employees`);

        res.status(200).json({
            message: "All employees are successfully fetched",
            employees: employees
        })
    }
    catch (err){
        res.status(500).json({
            message: err.message
        })
    }
})


//Get employee department-wise
router.get('/department', async (req,res) => {
    try {
        const {department} = req.query;

        const sql = `SELECT * FROM employees WHERE department = ?`;
        const [result] = await db_connection.execute(sql, [department]);

        if(result.length === 0){
            return res.status(404).json({
                message: "No Employees found in that Department"
            })
        }

        res.status(200).json({
            message: "Found employees in this Department",
            result: result
        })
    }
    catch(err) {
        res.status(500).json({
            message: err.message
        })  
    }
})

//Get employee by thier names
router.get('/search', async (req,res) => {
    try {
        const {name} = req.query;
        if(!name){
            return res.status(400).json({
                message: "Fill the search field"
            })
        }
        const sql = `SELECT * FROM employees WHERE name LIKE ?`;
        const [result] = await db_connection.execute(sql, [`%${name}%`]);

        if(result.length === 0){
            return res.status(404).json({
                message: "No Employees found with this name"
            })
        }

        res.status(200).json({
            message: "Employees found successfully",
            result: result
        })
    }
    catch(err) {
        res.status(500).json({
            message: err.message
        })  
    }
})

//Salary sorting (DESC)
router.get('/sort-salary', async (req,res) => {
    try {
        const [result] = await db_connection.execute(`SELECT * FROM employees ORDER BY salary DESC`);
        res.status(200).json({
            message: "Salary sorted in Descending Order",
            result: result
        })
    }
     catch(err) {
        res.status(500).json({
            message: err.message
        })  
    } 
})

//Employee count accoding to departement
router.get('/department-count', async (req,res) => {
    try {
        const [result] = await db_connection.execute(`SELECT department, COUNT(*) FROM employees GROUP BY department`);
        return res.status(200).json({
            message: "Fetched the employee count according to departments",
            result: result
        })
    }
     catch(err) {
        res.status(500).json({
            message: err.message
        })  
    } 
})

//Get employee by id
router.get('/:id', async (req, res) => {
    try{
        const {id} = req.params;

        const [employee] = await db_connection.execute(`SELECT * FROM employees WHERE id = ?`, [id]);

        if(employee.length === 0){
            return res.status(404).json({
                message: "No Employee found"
            })
        }

        return res.status(200).json({
            message: "Employee found successfully",
            employee: employee[0]
        })
    }
    catch (err){
        res.status(500).json({
            message: err.message
        })
    }
})
export default router;