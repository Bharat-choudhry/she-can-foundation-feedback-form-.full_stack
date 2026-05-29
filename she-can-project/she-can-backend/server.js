const express = require('express');
const app = express();
const nodemailer = require('nodemailer');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');

app.use(express.json());

// NATIVE CORS HEADERS
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// ✅ 2. MySQL Connection Configuration
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'bharat@123', 
    database: 'she_can_db'
};

// seccret key for JWT (Admin Authentication)
const JWT_SECRET = 'SHE_CAN_SUPER_SECRET_KEY';

// nodemailer setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user:'bharatbadiyarr@gmail.com',
        pass:'xjso pjin vkja azgo'
    }
});


// Main Route
app.get('/', (req, res) => {
    res.send('she can form server is running successfully!');
});

// Form Submit Endpoint

app.post('/api/form/submit', async (req, res) => {
    console.log("👉 [Backend]: Data request received for Email!");
    const { name, email, message } = req.body;
// 1. Mail Options  (Admin Notification)
    const adminMailOptions = {
        from: 'bharatbadiyarr@gmail.com', 
        to: 'bharatbadiyarr@gmail.com',   
        subject: `📩 New Form Submission from ${name}`,
        text: `Hey Bharat,\n\nYou have received a new message:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    // 2. Mail Options for User  (Thank You Confirmation)
    const userMailOptions = {
        from: 'bharatbadiyarr@gmail.com', 
        to: email,                          
        subject: `✨ Thank you for contacting us, ${name}!`,
        text: `Hello ${name},\n\nThank you for reaching out to 'She Can'. We have successfully received your message.\n\nYour Message: "${message}"\n\nOur team will get back to you shortly.\n\nBest regards,\nShe Can Team`
    };

    try {
        // ✅ 3. DATABASE ME DATA SAVE KARO
        const connection = await mysql.createConnection(dbConfig);
        const insertQuery = `INSERT INTO form_submissions (name, email, message) VALUES (?, ?, ?)`;
        await connection.execute(insertQuery, [name, email, message]);
        await connection.end(); // Connection close karna zaroori hai
        console.log("💾 [Database]: Data saved in form_submissions table successfully!");

        // 4. EMAILS BHEJO (Parallel Processing)
        await Promise.all([
            transporter.sendMail(adminMailOptions),
            transporter.sendMail(userMailOptions)
        ]);   
        console.log("📧 [Email]: Both Admin and User emails sent successfully!");

        res.status(200).json({ success: true, message: 'Form submitted, saved to DB and emails sent!' });
        
    } catch (error) {
        console.error("❌ Backend Error:", error.message);
        res.status(500).json({ success: false, message: 'Internal Server Error' });
    }
});


// admin login endpoint
app.post('/api/admin/login', async (req, res) => {
    const { username, password } = req.body;
    console.log(`🔑 [Admin Auth]: Login attempt for user: ${username}`);

    try {
        const connection = await mysql.createConnection(dbConfig);
        
        // Database me check karo username exist karta hai ya nahi
        const [users] = await connection.execute('SELECT * FROM admin_users WHERE username = ?', [username]);
        await connection.end();

        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'Invalid Username or Password!' });
        }

        const user = users[0];

        // Password matching check (Direct comparison)
        if (password !== user.password) {
            return res.status(401).json({ success: false, message: 'Invalid Username or Password!' });
        }

         // jwt toekn 
        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1h' });

        console.log("🎟️ [Admin Auth]: Token generated successfully!");
        res.status(200).json({ success: true, message: 'Login successful!', token });

    } catch (error) {
        console.error("❌ Auth Error:", error.message);
        res.status(500).json({ success: false, message: 'Server Error during authentication' });
    }
});



// 3. ADMIN SIDE: Fetch All Messages Endpoint

app.get('/api/admin/messages', async (req, res) => {
    console.log("📋 [Backend]: Admin requesting all form submissions!");
    try {
        const connection = await mysql.createConnection(dbConfig);
        // Latest messages sabse upar dikhane ke liye ORDER BY lagaya hai
        const [messages] = await connection.execute('SELECT * FROM form_submissions ORDER BY created_at DESC');
        await connection.end();

        res.status(200).json({ success: true, data: messages });
    } catch (error) {
        console.error("❌ Fetch Error:", error.message);
        res.status(500).json({ success: false, message: 'Failed to fetch messages' });
    }
});


const PORT = 8000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Forceful Server listening on http://localhost:${PORT}`);
});