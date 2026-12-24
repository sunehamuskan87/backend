//Authentication middleware
import jwt from 'jsonwebtoken'

export const authenicateToken = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if(!token) {
            return res.status(401).json({
                message: "Access required. Token denied"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY) 
        req.user = {
            userId: Number(decoded.sub),
            role: decoded.role
        }
        next()
    }
    catch (err) {
        if(err.name === "TokenExpiredError" || err.name === "JsonWebTokenError"){
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            })
        } 
        console.log("Authentication middleware", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}

export const authoriseRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if(!req.user) {
            return res.status(401).json({
                success: false,
                message: "You need to Login first"
            })
        }

        if(!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to access this role"
            })
        }

        next();
    }
}