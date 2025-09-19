import React, { useState } from "react";

// Base Person class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

// Student subclass
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}

// Teacher subclass
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}

export default function App() {
  const student = new Student("Alice", 20, "Computer Science");
  const teacher = new Teacher("Mr. Smith", 40, "Mathematics");

  const [info, setInfo] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Person Class Hierarchy Demo</h1>

      <div style={{ marginTop: "20px" }}>
        <h2>Student</h2>
        <p>{student.displayInfo()}</p>
        <button onClick={() => setInfo(student.displayInfo())}>
          Show Student Info
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Teacher</h2>
        <p>{teacher.displayInfo()}</p>
        <button onClick={() => setInfo(teacher.displayInfo())}>
          Show Teacher Info
        </button>
      </div>

      {info && (
        <div
          style={{
            marginTop: "30px",
            padding: "10px",
            border: "1px solid gray",
            borderRadius: "5px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3>Selected Info</h3>
          <p>{info}</p>
        </div>
      )}
    </div>
  );
}
