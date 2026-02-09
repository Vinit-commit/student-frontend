import { useEffect, useState } from "react";
import { createStudent, updateStudent } from "../services/studentService";

const StudentForm = ({ selectedStudent, onStudentSaved }) => {
    const [errors, setErrors] = useState({});
    const [student, setStudent] = useState({
        rollNumber: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        department: "",
        year: ""
    });

    // when edit button clicked
    useEffect(() => {
        if (selectedStudent) {
            setStudent(selectedStudent);
        }
    }, [selectedStudent]);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        if (student.id) {
            // UPDATE
            updateStudent(student.id, student)
                .then(() => {
                    alert("Student updated successfully");
                    onStudentSaved();
                })
                .catch(handleBackendErrors);
        } else {
            // CREATE
            createStudent(student)
                .then(() => {
                    alert("Student added successfully");
                    onStudentSaved();
                })
                .catch(handleBackendErrors);
        }

        const handleBackendErrors = (error) =>{
            if(error.response && error.response.status === 400){
                setErrors(error.response.data);
            }
            else{
                alert("something went wrong.")
            }
        }

        setStudent({
            rollNumber: "",
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            department: "",
            year: ""
        });
    };

    const validate = () => {
        let tempErrors = {};

        if (!student.rollNumber) tempErrors.rollNumber = "Roll number is required";
        if (!student.firstName) tempErrors.firstName = "First name is required";
        if (!student.lastName) tempErrors.lastName = "Last name is required";

        if (!student.email) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(student.email)) {
            tempErrors.email = "Invalid email format";
        }

        if (!student.phone) {
            tempErrors.phone = "Phone is required";
        } else if (!/^[0-9]{10}$/.test(student.phone)) {
            tempErrors.phone = "Phone must be 10 digits";
        }

        if (!student.department) tempErrors.department = "Department is required";

        if (!student.year || student.year < 1 || student.year > 4) {
            tempErrors.year = "Year must be between 1 and 4";
        }

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>{student.id ? "Edit Student" : "Add Student"}</h3>

            <input name="rollNumber" placeholder="Roll Number"
                value={student.rollNumber} onChange={handleChange} required />
            {errors.rollNumber && (
                <div style={{ color: "red" }}>{errors.rollNumber}</div>
            )}

            <input name="firstName" placeholder="First Name"
                value={student.firstName} onChange={handleChange} required />
            {errors.firstName && (
                <div style={{ color: "red" }}>{errors.firstName}</div>
            )}

            <input name="lastName" placeholder="Last Name"
                value={student.lastName} onChange={handleChange} required />
            {errors.lastName && (
                <div style={{ color: "red" }}>{errors.lastName}</div>
            )}

            <input name="email" placeholder="Email"
                value={student.email} onChange={handleChange} required />
            {errors.email && (
                <div style={{ color: "red" }}>{errors.email}</div>
            )}

            <input name="phone" placeholder="Phone"
                value={student.phone} onChange={handleChange} required />
            {errors.phone && (
                <div style={{ color: "red" }}>{errors.phone}</div>
            )}

            <input name="department" placeholder="Department"
                value={student.department} onChange={handleChange} required />
            {errors.department && (
                <div style={{ color: "red" }}>{errors.department}</div>
            )}

            
            <input name="year" type="number" placeholder="Year"
                value={student.year} onChange={handleChange} required />
            {errors.year && (
                <div style={{ color: "red" }}>{errors.year}</div>
            )}

            <br /><br />
            <button type="submit">
                {student.id ? "Update Student" : "Save Student"}
            </button>
        </form>
    );
};

export default StudentForm;
