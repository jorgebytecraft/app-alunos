import { api } from "@/infrastructure/api/api";
import { StudentApiResponse } from "@/infrastructure/dto/StudentApiResponse";
import { Student } from "@/domain/entities/Student";

export async function getStudents(): Promise<Student[]> {
  const response = await api.get<StudentApiResponse[]>("");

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
