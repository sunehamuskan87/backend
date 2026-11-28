const express = require('express')
const app = express()
const cors = require('cors')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const cookieParser = require('cookie-parser')

app.use(cors({
  origin: 'http://localhost:5173', credentials: true
}));

app.use(express.json())
app.use(cookieParser())

let users = []

const JWT_SECRET = 'demo_secret_change_me'

app.post('/register',async (req,res)=> {
    try {
        const {name,email,password} = req.body;
        if(!name || !email || !password) {
            return res.status(400).json({
                message:"All fields are required"
            })
        }
        const existingUser = users.find(user=> user.email === email)
        if(existingUser) {
            //409 -conflict
            return res.status(409).json({
                message:"Email already registered"
            })
        }
        const hashPassword = await bcrypt.hash(password, 10)

        const newUser = {
            id:Date.now(),
            name,
            email,
            password:hashPassword,
            role: "user"
        }

        users.push(newUser)

        res.status(201).json({
            message:"registration successfull"
        })

    }catch(err) {
        res.status(500).json({
            message:"Server error"
        })
    }
})

//Login route
app.post('/login',async (req,res)=> {
    try{
        const {email,password} = req.body;

        const user = users.find(user => user.email === email)

        if(!user) {
            return res.status(401).json({
                message:"Invalid email or password"
            })
        }

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch) {
            return res.status(401).json({
                message:"Invalid email or password"
            }) 
        }

        //Creating the JWT token using jwt.sign()
        const token = jwt.sign(
            //Create a token containing this user's ID, sign it using my secret key, and make it expire in one hour.
            //it combines userid and jwt-secret to create a token
            {id:user.id, role: user.role},
            //secret key used to sign the token
            JWT_SECRET,
            {expiresIn:"1h"}
        )

        //accessing single cookie
        res.cookie("token", token, {
            httpOnly: true,
            // secure:process.env.NODE_ENV === 'production'
            sameSite: "lax",
            path:"/",
            maxAge:60*60*1000
        })

        res.json({
            message:"Login succesful",
            //Sending the token to the frontend
            // token
        })

    }catch(err) {
         res.status(500).json({
            message:"Server error"
        })
    }
})

//logout
app.post('/logout', (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        // secure: process.env.NODE_ENV === 'production'
        sameSite: "lax",
        path: "/"
    })

    res.json({
        message: "Logged Out successfully"
    })
})

//Authentication middleware
const authenicateToken = (req,res,next) => {
    // const authHeader = req.headers.authorization;
    // console.log(authHeader)
    // const token = authHeader && authHeader.split(" ")[1];
    // console.log(token)

    //from all cookies taking out only token
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).json({
            message:"Access denied. Token required"
        })
    }

    jwt.verify(token,JWT_SECRET, (err,decoded)=>{
        if(err) {
            return res.status(403).json({
                message:"Invalid or expired token"
            })
        }

        req.user = decoded
        next()
    })
}

const authorizeRole = (...allowedRoles) => {
    return (req,res,next) => {
        if(!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message:"Access denied! You don't have permission"
            })
        }
        next()
    }
}

app.get('/user/dashboard', authenicateToken, authorizeRole("user", "admin"), (req,res)=> {
    const user = users.find(user=> user.id === req.user.id)

    if(!user) {
        return res.status(404).json({
            message:"User not found"
        })
    }
    res.json({
        message:"Welcome to user dashboard",
        user:req.user.name
    })
})

app.get('/admin/dashboard', authenicateToken, authorizeRole("admin"), (req,res)=> {
    const user = users.find(user=> user.id === req.user.id)

    if(!user) {
        return res.status(404).json({
            message:"User not found"
        })
    }
    res.json({
        message:"welcome to admin",
        user:req.user.name
    })
})

app.get('/admin/users', authenicateToken, authorizeRole("admin"), (req,res) => {
    const allUsers = users.map(user=> ({
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role
    }))

    res.json(allUsers)
})

app.delete('/admin/users/:id', (req, res) => {
    
})

async function createAdmin() {
    const hashedPassword = await bcrypt.hash(
        "admin123",10
    )

    users.push({
        id:1,
        name:"Admin",
        email:"admin@gmail.com",
        password:hashedPassword,
        role:"admin"
    })
}

//Protected api
app.get('/profile', authenicateToken, (req,res)=> {
    const user = users.find(user=> user.id === req.user.id)

    if(!user) {
        return res.status(404).json({
            message:"User not found"
        })
    }

    res.json({
        id:user.id,
        name:user.name,
        email:user.email,
        role:user.role
    })
})



app.listen(3000, async ()=> {
    await createAdmin()
    console.log('App is listening at 3000')
})
