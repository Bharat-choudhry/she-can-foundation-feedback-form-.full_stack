# 🌟 She Can Foundation - Full Stack Contact System

## 🚀 Overview
This project is a complete, production-ready Full-Stack Contact System built for the "She Can Foundation" selection task. It goes beyond a simple frontend form by integrating a robust backend, a secure database, an authentication system, and automated email processing.

## ✨ Key Features
* **Modern Frontend:** A beautiful, responsive contact form built with React.js and Tailwind CSS.
* **Secure Admin Dashboard:** A hidden `/admin` route protected by **JWT (JSON Web Tokens)** authentication. Only authorized users can view the submitted messages.
* **Automated Email Notifications:** Integrated **Nodemailer** for parallel processing. It instantly sends a "Thank You" confirmation email to the user and a notification email to the Admin upon form submission.
* **Relational Database:** Real-time data storage using **MySQL**, ensuring no user messages are ever lost.
* **RESTful API:** Custom backend built with Node.js and Express.js handling POST requests, database queries, and secure login routes.

## 💻 Tech Stack
* **Frontend:** React.js, Tailwind CSS, Axios
* **Backend:** Node.js, Express.js, JWT (jsonwebtoken), Bcrypt
* **Database:** MySQL (mysql2 promise wrapper)
* **Additional Tools:** Nodemailer (Email handling)

## 📸 Screenshots
*(Note for evaluators: Since the backend requires a local MySQL setup and environment variables, here is a quick visual walkthrough of the working project)*

**1. User Contact Form**
![User Form Screenshot]-<img width="2940" height="1706" alt="Image 29-05-26 at 12 18 PM" src="https://github.com/user-attachments/assets/43176b11-568f-4bba-99ad-e3d87372a9af" />

   feedback-<img width="2940" height="1912" alt="Image 29-05-26 at 12 28 PM" src="https://github.com/user-attachments/assets/63f65f39-e527-4ebd-96a3-06fb4448fd28" />





**2. JWT Secured Admin Login**
![Admin Login Screenshot]-<img width="2940" height="1912" alt="Image 29-05-26 at 12 25 PM" src="https://github.com/user-attachments/assets/bdaf4b82-2bbd-40a4-a8da-acc607191399" />


**3. Admin Dashboard (Fetching Database Records)**
![Admin Dashboard Screenshot]- <img width="2940" height="1912" alt="Image 29-05-26 at 12 26 PM" src="https://github.com/user-attachments/assets/7eb328ec-e676-4270-a78e-38dbf9d92118" />







## ⚙️ Local Setup Instructions
If you wish to run this project locally:
1. Clone the repository.
2. Run `npm install` in both the frontend and backend directories.
3. Create a MySQL database named `she_can_db` and execute the provided SQL queries to create the tables.
4. Update the MySQL password and Nodemailer credentials in `server.js`.
5. Run `node server.js` for the backend and `npm run dev` for the frontend.
