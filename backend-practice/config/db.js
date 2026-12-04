const mysql = require('mysql2');
//connect dotenv as we have kept db details there and import its details
require('dotenv').config();

const db = mysql.createPool({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    waitForConnections:true,
    connectionLimit:10
})

export const db_connection=db.promise()
