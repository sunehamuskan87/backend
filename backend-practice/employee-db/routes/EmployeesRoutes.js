import { db_connection } from "../config/db.js";
import express from 'express';
const router = express.Router();

router.post('/', async (req, res) => {
    try{
        const {name, salary, department, city} = req.body;

        const sql = `INSERT INTO employees (name, salary, department, city) 
        VALUES (?, ?, ?, ?)
        `

        const [result] = await db_connection.execute(sql, [
            name,
            salary,
            department,
            city
        ])

        res.status(201).json({
            message: "Employee added successfully",
            employeeId: result.insertId
        })
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
})

router.get('/', async (req, res) => {
    try {
        const [employees] = await db_connection.execute(`SELECT * FROM employees`);

        res.status(201).json({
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

router.get('/:id', async (req, res) => {
    try{
        const {id} = req.params;

        const [employee] = await db_connection.execute(`SELECT * FROM employees WHERE id = ?`, [id]);

        if(employee.affectedRows === 0){
            res.status(404).json({
                message: "No Employee found"
            })
        }

        res.status(200).json({
            message: "Employee found successfully",
            employee: employee
        })
    }
    catch (err){
        res.status(500).json({
            message: err.message
        })
    }
})

router.put('/:id', async (req, res) => {
    try{
        const {id} = req.params;
        const {name, salary, department, city} = req.body;

        const sql = `UPDATE employees
                    SET name = ?, salary = ?, department = ?, city = ?
                    WHERE id =?`

        const [result] = await db_connection.execute(sql, [
            name,
            salary,
            department,
            city,
            id
        ])
        res.status(200).json({
            message: "Employee updated successfully",
            employee: result
        })
    }
     catch (err){
        res.status(500).json({
            message: err.message
        })
    }
})

router.delete('/:id', async (req, res) => {
    try{
        const {id} = req.params;

        const sql = `DELETE FROM employees 
                    WHERE id = ?`
        
        const [result] = await db_connection.execute(sql, [id]);

        if(result.affectedRows === 0){
            res.status(404).json({
                message: "Employee not found"
            })
        }
        res.status(200).json({
            message: "Employee deleted successfully"
        })
    }
    catch (err){
        res.status(500).json({
            message: err.message
        })
    }
})

export default router;