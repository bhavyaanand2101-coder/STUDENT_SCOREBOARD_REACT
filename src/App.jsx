import { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import './App.css';

function App() {
  // State: Store student data in the parent component
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", score: 85 },
    { id: 2, name: "Jane Smith", score: 35 }
  ]);

  // Logic to add a new student
  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  // Logic to update student scores dynamically
  const updateScore = (id, newScore) => {
    const updatedStudents = students.map(student => 
      student.id === id ? { ...student, score: parseInt(newScore) || 0 } : student
    );
    setStudents(updatedStudents);
  };

  return (
    <div className="container">
      <Header />
      <AddStudentForm onAdd={addStudent} />
      <StudentTable students={students} onUpdateScore={updateScore} />
    </div>
  );
}

export default App;