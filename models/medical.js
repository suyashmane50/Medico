import db from './sql_connection.js';

const createTableQuery = `
CREATE TABLE IF NOT EXISTS signup_db (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fname VARCHAR(50) NOT NULL,
    lname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

(async () => {
    try {
        await db.query(createTableQuery);
        console.log('Users and Login tables created or already exist');
    } catch (err) {
        console.error('Error creating tables:', err);
    }
})();

export default db;
