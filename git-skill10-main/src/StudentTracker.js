import React, { useState } from "react";

function StudentTracker() {

  const [records, setRecords] = useState([
    { id: 101, name: "Amit", course: "ReactJS", dept: "CSE" },
    { id: 102, name: "Meera", course: "Spring Boot", dept: "IT" },
    { id: 103, name: "Vikram", course: "Machine Learning", dept: "AI" },
    { id: 104, name: "Pooja", course: "Cloud Computing", dept: "CSE" }
  ]);

  const [formData, setFormData] = useState({
    id:"",
    name:"",
    course:"",
    dept:""
  });

  const handleInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };

  const addRecord = () => {
    if(formData.id && formData.name && formData.course && formData.dept){
      setRecords([...records, formData]);
      setFormData({id:"",name:"",course:"",dept:""});
    }
  };

  const removeRecord = (id) => {
    const updatedList = records.filter(student => student.id !== id);
    setRecords(updatedList);
  };

  return (
    <div>

      <h2 className="title">Student Course Tracker</h2>

      <input
        type="number"
        name="id"
        placeholder="Student ID"
        value={formData.id}
        onChange={handleInput}
      />

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={formData.name}
        onChange={handleInput}
      />

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={formData.course}
        onChange={handleInput}
      />

      <input
        type="text"
        name="dept"
        placeholder="Department"
        value={formData.dept}
        onChange={handleInput}
      />

      <button onClick={addRecord}>Add Student</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {records.map((student)=>(
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.dept}</td>
              <td>
                <button
                  className="deleteBtn"
                  onClick={()=>removeRecord(student.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default StudentTracker;