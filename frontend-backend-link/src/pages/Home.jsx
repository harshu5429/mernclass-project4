import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Home.css';

function Home() {
    const [students, setStudents] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:3000/student")
            .then((response) => {
                setStudents(response.data);
            })
            .catch((err) => {
                console.error(err);
                setError(err.message);
            });
    }, []);

    return (
        <div className="home-container">
            <h2 className="home-title">Student Data</h2>
            {error && <p className="error-message">Error: {error}</p>}
            
            <div className="table-wrapper">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Roll No</th>
                            <th>Branch</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.length > 0 ? (
                            students.map((student, index) => (
                                <tr key={student._id || index}>
                                    <td>{student.name}</td>
                                    <td>{student.rno}</td>
                                    <td>{student.branch}</td>
                                </tr>
                            ))
                        )   : 
                                (
                                        <tr>
                                            <td colSpan="3" className="no-data">
                                                No student data available.
                                            </td>
                                        </tr>
                                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Home;
