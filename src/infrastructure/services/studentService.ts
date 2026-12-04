/* Comunicação HTTP Desserializacao e Serializacao*/

import { api } from "@/infrastructure/api/api";
import { StudentApiResponse } from "@/domain/types/StudentApiResponse";
import { Student } from "@/domain/entities/Student";

/* Request HTTP */
export async function getStudents(): Promise<Student[]> {
  // Realiza a busca dos alunos na API
  const response = await api.get<StudentApiResponse[]>("");

  /* Desserialização */

  // Converte o DTO recebido da API
  // para a Entidade utilizada pela aplicação
  return response.data.map((student) => ({
    id: String(student.id),
    name: student.nome,
    email: student.email,
    course: student.curso,
    dateBirth: student.dataNascimento,
    cnpj: student.cnpj,
  }));
}

export async function createStudent(student: Student) {
  /* Serialização */

  // Converte a Entidade da aplicação
  // para o formato esperado pela API
  const response = await api.post("", {
    nome: student.name,
    email: student.email,
    curso: student.course,
    dataNascimento: student.dateBirth,
    cnpj: student.cnpj,
  });

  return response.data;
}

export async function deleteStudent(id: string) {
  await api.delete(`/${id}`);
}
