import db from "../config/db.js";
import {validationResult} from 'express-validator';
import bcrypt from 'bcrypt'

const register = async (req, res) => {
    try {
        const errors = validationResult(req);
        if(!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            })
        }

        const {full_name, email, password} = req.body;

        const passwordHash = await bcrypt.hash(password, 12);

        const [roles] = await db.execute(
            `SELECT role_id FROM roles WHERE role_name = ?`,
            ['Student']
        );

        if(roles.length === 0) {
            return res.status(500).json({
                success: false,
                message: "Default student role is not configured"
            })
        }

        console.log(roles);
        const roleId = roles[0].role_id;

        const [result] = await db.execute(
            `INSERT INTO users (full_name, email, password_hash, role_id)
            VALUES (?,?,?,?)`,
            [full_name.trim(),email.trim().toLowerCase(),passwordHash, roleId]
        )

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            userId: result.insertId
        })
    }
    catch (err) {
        console.log(err);

        return res.status(500).json({
            success:false,
            message: "Internal server error"
        })
    }
}

export default register;