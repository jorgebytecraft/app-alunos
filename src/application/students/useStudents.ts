/*Estados e Comportamentos */
import { useEffect, useState } from "react";

import { Student } from "@/domain/entities/Student";
import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../../infrastructure/services/studentService";

export function useStudents() {
  /* Estado */

  // Armazena a lista atual de alunos
  const [students, setStudents] = useState<Student[]>([]);

  // Controla o estado de carregamento
  const [loading, setLoading] = useState(true);

  /* Comportamentos */

  // Busca os alunos na API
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

  // Adicionar um novo aluno
  async function addStudent(student: Student) {
    await createStudent(student);
    await loadingStudents();
  }

  // Remoção do aluno
  async function removeStudent(id: string) {
    await deleteStudent(id);
    await loadingStudents();
  }

  /* Ciclo de Vida */

  // Carrega os alunos na montagem inicial
  useEffect(() => {
    loadingStudents();
  }, []);

  /* Estado */
  return {
    students,
    loading,
    addStudent,
    removeStudent,
  };
}
