import { useEffect } from 'react'
import { getStudentPaged } from './services/studentService'
import StudentList from './components/StudentList';


function App() {

  useEffect( () => {
    getStudentPaged().then(res => {
      console.log(res.data);
    })
  }, []);

  return (
    <>
      <h1>Student Management System</h1>
      <StudentList />
    </>
  )
}

export default App
