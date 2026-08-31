import React from "react";
import StudentCard from "./StudentCard";

// this component receives the full list of students as a prop
// and renders a StudentCard for each one using .map()
function StudentList(props) {
  const { students } = props;

  return (
    <div className="row g-3">
      {/* && operator - only show this message if there are no students */}
      {students.length === 0 && <p>No students found.</p>}

      {/* .map() - loop through the students array and render a card for each */}
      {students.map((student) => (
        <div className="col-12 col-md-6 col-lg-4" key={student.id}>
          <StudentCard student={student} />
        </div>
      ))}
    </div>
  );
}

export default StudentList;
