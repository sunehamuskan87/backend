import express from 'express'
const router = express.Router();
import { db_connection } from '../config/db.js';

router.post('/', async (req, res) => {
    try {
        const {name, age, course, city} = req.body;

        const sql = `
            INSERT INTO students (name, age, course, city)
            VALUES(?,?,?,?)
        `
        const [result] = await db_connection.execute(sql, [
            name,
            age,
            course,
            city
        ])

        res.status(201).json({
            message: "Student added successfully",
            studentId: result.insertId
        })
    }
    catch(err) {
        res.status(500).json({
            message: err.message
        })
    }
})

router.get('/', async (req, res) => {
    try {
        const sql = `SELECT * FROM students`;
        const [rows] = await db_connection.execute(sql)
        res.status(200).json({
            students:rows
        })
    }
    catch(err) {
        res.status(500).json({
            message: err.message
        })
    }
})

router.get('/:id', async (req, res) => {
    try{
        const {id} = req.params;
        // const sql = `
        //     SELECT * FROM students
        //     WHERE id = ?, [id]
        // `
        const [student] = await db_connection.execute(`SELECT * FROM students
            WHERE id = ? ` , [id]);

        res.status(200).json({
            message: "Fetched single student successfully",
            student: [student]
        })
    }
    catch(err) {
        res.status(500).json({
            message: err.message
        })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const {name, age, course, city} = req.body;

        const sql = `
            UPDATE students
            SET name = ?, age = ?, course = ?, city = ?  
            WHERE id = ?
        `

        const [result] = await db_connection.execute(sql, [
            name,
            age,
            course,
            city,
            id
        ])

        if(result.affectedRows === 0){
            res.status(404).json({
                message: "Student not found",
            })
        }

        return res.status(200).json({
            message: "Updated student successfully",
        })

    }
    catch (err) {
            res.status(500).json({
            message: err.message
        })
    }
})

router.delete('/:id', async(req, res) => {
    try{
        const {id} = req.params;
        const sql = `DELETE FROM students
            WHERE id = ?
        `

        const [result] = await db_connection.execute(sql, [id])

        if(result.affectedRows === 0){
                res.status(404).json({
                    message: "Student not found",
                })
            }

        return res.status(200).json({
            message: "Student deleted successfully",
        })
    }
    catch (err) {
        return res.status(500).json({
            message: err.message
        })
    }
})

export default router