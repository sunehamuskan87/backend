import { body } from "express-validator";
//get data from req.body so imported {body}

export const registerValidator = [
    body('full_name').trim().notEmpty().withMessage("Full name is required"),

    body('email').trim().isEmail().withMessage("Please enter valid email"),

    body('password').isLength( {min:8} ).withMessage("Password must be atleast 8 characters long")
]

export const loginValidator = [
    body('email').trim().isEmail().withMessage("Please enter valid email"),

    body('password').notEmpty().withMessage("Please enter valid password")
]