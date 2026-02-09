import { useEffect, useState } from "react";
import { deleteStudent, getStudentPaged } from "../services/studentService";
import StudentForm from "./StudentForm";



function StudentList() {

    const [students, setStudents] = useState([]);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [selectedStudent, setSelectedStudent] = useState(null);



    useEffect(() => {
        loadstudent(page);
    }, [page]);

    const loadstudent = (p) => {
        getStudentPaged(p, 5).then(res => {
            setStudents(res.data.content);
            setTotalPages(res.data.totalPages);
        });
    }

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            deleteStudent(id).then(() => loadstudent(page));
        }
    }
    

    return (
        <div>

            <StudentForm
                selectedStudent={selectedStudent}
                onStudentSaved={() => {
                    setSelectedStudent(null);
                    loadstudent(page);
                }}
            />


            <h2>Student List</h2>

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Roll No</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Year</th>
                        <th>Actions</th>
                        <th>Edit</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map(student => (
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.rollNumber}</td>
                            <td>{student.firstName} {student.lastName}</td>
                            <td>{student.department}</td>
                            <td>{student.year}</td>
                            <td>
                                <button onClick={() => handleDelete(student.id)}>
                                    Delete
                                </button>
                            </td>
                            <td>
                                <button onClick={() => setSelectedStudent(student)}>
                                    Edit
                                </button>

                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            <button
                disabled={page === 0}
                onClick={() => setPage(page - 1)}
            >
                Previous
            </button>

            <span> Page {page + 1} of {totalPages} </span>

            <button
                disabled={page === totalPages - 1}
                onClick={() => setPage(page + 1)}
            >
                Next
            </button>

        </div>

    );
}

export default StudentList;

