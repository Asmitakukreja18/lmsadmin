import React, { createContext, useContext, useState } from "react";

const AppDataContext = createContext();

export const AppDataProvider = ({ children }) => {

  const [users, setUsers] = useState([
    { id: 1, name: "Aarav Mehta", email: "aarav@example.com" },
    { id: 2, name: "Riya Kapoor", email: "riya@example.com" },
    { id: 3, name: "Kabir Sharma", email: "kabir@example.com" },
  ]);

  const [teachers, setTeachers] = useState([
    { id: 1, name: "Mr. Verma" },
    { id: 2, name: "Mrs. Iyer" },
    { id: 3, name: "Dr. Gupta" },
  ]);

  const [courses, setCourses] = useState([
    { id: 1, title: "React Mastery", price: 4999 },
    { id: 2, title: "Fullstack Bootcamp", price: 6999 },
    { id: 3, title: "Data Structures", price: 3999 },
  ]);

  const [enrollments, setEnrollments] = useState([
    {
      id: 101,
      studentId: 1,
      courseId: 1,
      teacherId: 1,
      date: "2024-01-10",
      price: 4999,
    },
    {
      id: 102,
      studentId: 2,
      courseId: 3,
      teacherId: 3,
      date: "2024-01-15",
      price: 3999,
    },
    {
      id: 103,
      studentId: 3,
      courseId: 2,
      teacherId: 2,
      date: "2024-02-01",
      price: 6999,
    },
  ]);

  return (
    <AppDataContext.Provider
      value={{
        users,
        setUsers,
        teachers,
        setTeachers,
        courses,
        setCourses,
        enrollments,
        setEnrollments,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
