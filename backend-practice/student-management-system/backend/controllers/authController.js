import db from "../config/db.js";
import {validationResult} from 'express-validator';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const register = async (req, res) => {
    try {
        const errors = validationResult(req);
        //errors will be array type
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

export const login = async (req,res) => {
    try {
        console.log("Login controller called");
        const errors = validationResult(req);

        if(!errors.isEmpty()) {
            console.log(errors);

            return res.status(400).json({
                success: false,
                errors: errors.array()
            })
        }

        const {email, password} = req.body;
        console.log(email, password);

        const [users] = await db.execute(
            `SELECT u.user_id,
            u.full_name,
            u.email,
            u.password_hash,
            r.role_name
            FROM users u JOIN roles r ON u.role_id=r.role_id
            WHERE email = ?`, 
            [email.trim().toLowerCase()]
        )
        console.log(users);

        if(users.length === 0){
            return res.status(401).json({
                success:false,
                message: "Inavlid email or password"
            })
        }
        const user = users[0];

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message: "Invalid email or password"
            })
        }

        const token = jwt.sign({
            role: user.role_name
        }, process.env.JWT_SECRET_KEY, {
            subject: String(user.user_id),
            expiresIn: process.env.JWT_EXPIRES_IN || '1h'
        })

        res.cookie('token', token, ({
            httpOnly: true,
            secure: true,
            sameSite:'lax',
            maxAge:60*60*1000,
            path:'/'
        }))

        return res.status(201).json({
            success:true,
            message:"Login successful",
            user: {
                userId: user.user_id,
                fullName: user.full_name,
                email: user.email,
                role:user.role_name
            }
        })
    }
    catch (err) {
        console.log("Login error:", err);
        return res.status(500).json({
            success:false,
            message: "Internal server error"
        })
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite:'lax',
            path:'/'
        })
        res.json({
            success: true,
            message: "Logged out successfully"
        })
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}