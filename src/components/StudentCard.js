import React from "react";
import styles from "./StudentCard.module.css";

// this component just displays one student
// it gets all its data through props from StudentList
function StudentCard(props) {
  const { name, subject, marks } = props.student;

  // ternary operator - decide pass or fail
  const status = marks >= 40 ? "Pass" : "Fail";
  const statusClass = marks >= 40 ? styles.pass : styles.fail;

  // inline styling example - just for the topper badge
  const topperStyle = {
    marginLeft: "8px",
    color: "#f39c12",
    fontWeight: "bold",
  };

  return (
    // "card" and "shadow-sm" here are bootstrap classes,
    // styles.card comes from the CSS module
    <div className={`card shadow-sm p-3 ${styles.card}`}>
      <h3 className={styles.name}>{name}</h3>
      <p className="mb-1">Subject: {subject}</p>
      <p className="mb-2">Marks: {marks}</p>

      <span className={`${styles.status} ${statusClass}`}>{status}</span>

      {/* && operator - only show the topper badge if marks are above 90 */}
      {marks > 90 && <span style={topperStyle}>🏆 Topper</span>}
    </div>
  );
}

export default StudentCard;
