import { MainLayout } from "../../components/layout/MainLayout";
import { Link } from "react-router-dom";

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
          <div>
            <h1 className="text-2xl font-bold">Olá, Professor</h1>
            <p className="text-gray-500">
              Visão geral do seu sistema de alunos
            </p>
          </div>

          {/* Cards de resumo */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Total de Alunos</p>
              <p className="text-3xl font-bold">{totalAlunos}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Total de Cursos</p>
              <p className="text-3xl font-bold">{totalCursos}</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <p className="text-gray-500">Novos Hoje</p>
              <p className="text-3xl font-bold">{novosHoje}</p>
            </div>
          </div>

          {/* Ações rápidas */}
          <div className="flex gap-3">
            <Link
              to="/students"
              className="bg-white border px-4 py-2 rounded-lg"
            >
              Ver Lista
            </Link>
          </div>

          {/* Últimos alunos */}
          <div className="bg-white p-6 rounded-xl shadow">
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
          </div>
        </div>
      </MainLayout>
    </>
  );
}
