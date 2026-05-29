import React, { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard({ onLogout }) {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/admin/messages');
                if (response.data.success) {
                    setMessages(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching messages:", error);
                alert("Failed to load messages!");
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, []);

    return (
        <div style={{ padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>📊 Admin Dashboard - Messages Received</h2>
                <button onClick={onLogout} style={{ padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Logout</button>
            </div>

            {loading ? <p>Loading messages from database...</p> : (
                <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: '#f2f2f2' }}>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Date & Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {messages.length === 0 ? (
                            <tr><td colSpan="5" style={{ textAlign: 'center' }}>No messages found!</td></tr>
                        ) : (
                            messages.map((msg) => (
                                <tr key={msg.id}>
                                    <td>{msg.id}</td>
                                    <td>{msg.name}</td>
                                    <td>{msg.email}</td>
                                    <td>{msg.message}</td>
                                    <td>{new Date(msg.created_at).toLocaleString()}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default AdminDashboard;