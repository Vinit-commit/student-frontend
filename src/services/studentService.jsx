
import axios from "axios";


const API_BASE_URL = "http://localhost:8080/api/students";

export const getStudentPaged = (page =0, size= 10) =>{
    return axios.get(`${API_BASE_URL}/paged?page=${page}&size=${size}`);
};

export const createStudent = (student) => {
    return axios.post(API_BASE_URL,student);
}

export const updateStudent = (id, student) => {
    return axios.put(`${API_BASE_URL}/${id}`, student);
}

export const deleteStudent = (id) => {
    return axios.delete(`${API_BASE_URL}/${id}`)
}

