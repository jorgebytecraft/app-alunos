/*Estados e Comportamentos */
import { useEffect, useState } from "react";

import { Student } from "@/domain/entities/Student";
import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../../infrastructure/services/studentService";

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadingStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }
  async function addStudent(student: Student) {
    await createStudent(student);
    await loadingStudents();
  }
  async function removeStudent(id: string) {
    await deleteStudent(id);
    await loadingStudents();
  }

  useEffect(() => {
    loadingStudents();
  }, []);

  return {
    students,
    loading,
    addStudent,
    removeStudent,
  };
}
