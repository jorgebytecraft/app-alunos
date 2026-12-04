/* Página Home */
/* Componente Pai Home */
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import { MainLayout } from "@/presentation/components/layout/MainLayout";
import { Card } from "@/presentation/components/ui/Card";
import { useStudents } from "@/application/students/useStudents";
import { Student } from "@/domain/entities/Student";

export function Home() {
  /* Estado e Comportamentos */

  /* Estado */
  const { students, loading } = useStudents();
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);

  /* Ciclo de Vida */
  useEffect(() => {
    setFilteredStudents(students);
  }, [students]);

  /* Comportamentos */
  function handleSearch(term: string) {
    const filtered = students.filter(
      (student) =>
        student.name.toLowerCase().includes(term.toLowerCase()) ||
        student.email.toLowerCase().includes(term.toLowerCase()) ||
        student.course.toLowerCase().includes(term.toLowerCase()),
    );
    setFilteredStudents(filtered);
  }

  if (loading) {
    return <p>Carregando</p>;
  }

  const totalAlunos = students.length;
  const totalCursos = new Set(students.map((estudante) => estudante.course))
    .size;

  /* Layout */
  return (
    <>
      {/* Grid Principal */}

      {/*Componente Filho MainLayout*/}
      <MainLayout showSearch={true} onSearch={handleSearch}>
        <div className="space-y-6">
          {/* Saudação */}
          <div className="component-container-saudantion">
            <h1 className="text-2xl font-bold">Olá, Professor</h1>
            <p className="text-gray-500">
              Visão geral do seu sistema de alunos
            </p>
          </div>

          {/* Apresentação */}
          <div className="component-container-grid-apresetion">
            <Card className="border-l-4 border-blue-500">
              <p className="text-gray-500">Total de Alunos</p>
              <p className="text-3xl font-bold">{totalAlunos}</p>
            </Card>
            <Card className="border-l-4 border-red-500">
              <p className="text-gray-500">Total de Cursos</p>
              <p className="text-3xl font-bold">{totalCursos}</p>
            </Card>
          </div>

          {/* Ver Lista */}
          <div className="component-container-lists">
            <Link
              to="/students"
              className="bg-white border px-4 py-2 rounded-lg"
            >
              Ver Lista
            </Link>
          </div>

          {/* Últimos alunos */}
          <Card className="mt-4">
            <h2 className="font-bold mb-4">Últimos Alunos</h2>

            <div className="space-y-3">
              {filteredStudents.slice(-5).map((aluno) => (
                <div
                  key={aluno.id}
                  className="flex justify-between border-b pb-2"
                >
                  <div>
                    <p className="font-medium">{aluno.name}</p>
                    <p className="text-sm text-gray-500">{aluno.email}</p>
                    <p className="text-sm text-gray-500">{aluno.dateBirth}</p>
                    <p className="text-sm text-gray-500">{aluno.cnpj}</p>
                  </div>
                  <span className="text-sm bg-gray-100 px-2 py-1 rounded-lg h-fit">
                    {aluno.course}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </MainLayout>
    </>
  );
}
