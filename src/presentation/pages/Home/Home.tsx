import { Link } from "react-router-dom";

import { MainLayout } from "@/presentation/components/layout/MainLayout";
import { Card } from "@/presentation/components/ui/Card";

export function Home() {
  const totalAlunos = 12;
  const totalCursos = 4;
  const novosHoje = 2;

  const ultimosAlunos = [
    {
      id: 1,
      name: "Jorge Borges",
      email: "jorge@teste.com",
      course: "React",
      dateBirth: "20-10-2001",
      cnpj: "12345678912345",
    },
  ];

  /*Grid */
  return (
    <>
      <MainLayout>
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
            <Card className="border-l-4 border-black">
              <p className="text-gray-500">Novos Hoje</p>
              <p className="text-3xl font-bold">{novosHoje}</p>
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
              {ultimosAlunos.map((aluno) => (
                <div
                  key={aluno.email}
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
