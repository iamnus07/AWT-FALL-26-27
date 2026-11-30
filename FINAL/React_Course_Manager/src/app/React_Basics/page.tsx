"use client"; // useState, useEffect, onClick

import { useState, useEffect } from "react";
import "./basic.css";

// component
function Header() {
    return <h1 className="header-title">My 1st React Code</h1>;
}

// Props (TypeScript: name is text, students is number)
// Student counter state is lifted here so popularity reacts to Add/Remove
function CourseCard({ name, students }: { name: string; students: number }) {
    const [count, setCount] = useState(students); // ← shared state

    return (
        <div className="course-card">
            <h3 className="course-name">{name}</h3>
            {count >= 40 && <p className="popular-label">Popular Course</p>}

            {/* Student Counter */}
            <div className="student-counter">
                <p className="student-count-label">Students: {count}</p>
                <button
                    className="btn btn-add"
                    onClick={() => setCount(count + 1)}
                >
                    Add
                </button>
                <button
                    className="btn btn-remove"
                    onClick={() => setCount(count > 0 ? count - 1 : 0)}
                >
                    Remove
                </button>
            </div>
        </div>
    );
}

// State and Events
function Counter() {
    const [count, setCount] = useState(0);

    // useEffect
    useEffect(() => {
        document.title = "Count: " + count;
    }, [count]);

    return (
        <div className="counter-box">
            <h3 className="counter-title">Counter: {count}</h3>
            <button onClick={() => setCount(count + 1)} className="btn btn-add">+1</button>
            <button onClick={() => setCount(count - 1)} className="btn btn-remove">-1</button>
            <button onClick={() => setCount(0)} className="btn btn-reset">reset</button>
            <p className="counter-status">{count >= 0 ? "Positive" : "Negative"}</p>
        </div>
    );
}

// list + add + show/hide
function CourseList() {
    const [course, setCourse] = useState([
        { id: 1, name: "AWT", students: 40 },
        { id: 2, name: "DS", students: 30 },
    ]);

    const [newName, setName] = useState("");
    const [show, setShow] = useState(true);

    function addCourse() {
        if (newName === "") return;
        setCourse([...course, { id: Date.now(), name: newName, students: 0 }]);
        setName("");
    }


    return (
        <div>
            <h2 className="course-list-title">Course({course.length})</h2>
            <input value={newName}
                onChange={(e) => setName(e.target.value)}
                placeholder=" New Course Name"
                className="course-input"
            />
            <button onClick={addCourse} className="btn btn-add"> Add</button>
            <button onClick={() => setShow(!show)} className="btn btn-reset">
                {show ? "Hide" : "Show"}</button>
            {show && course.map((c) => (<CourseCard key={c.id} name={c.name} students={c.students} />)
            )}
        </div>
    )


}

//Main Page 
export default function ReactBasicsPage() {
    return (
        <main className="main-container">
            <Header />
            <Counter />
            <CourseList />
        </main>
    );
}
