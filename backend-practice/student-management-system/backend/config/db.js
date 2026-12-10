import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config();

const db = mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    // Enable only for a trusted/local MySQL server when TLS or a pinned key
    // is not configured. For remote databases, use TLS instead.
    // allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL === 'true',
    waitForConnections:true,
    connectionLimit:10
})

export default db;
