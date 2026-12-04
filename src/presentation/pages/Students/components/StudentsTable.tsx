/* Componente Tabela */
/* Componente Pai StudentsTable */
import { Button } from "@/presentation/components/ui/Button";
import { Student } from "@/domain/entities/Student";

/* Props */
type StudentsTableProps = {
  students: Student[];
  onDeleteStudent: (id: string) => void;
};

export function StudentsTable({
  students,
  onDeleteStudent,
}: StudentsTableProps) {
  if (students.length === 0) {
    return (
      <p className="p-4 text-zinc-500">
        Nenhum aluno cadastrado ainda. Cadastre o primeiro ali em cima.
      </p>
    );
  }
  /* Layout */
  return (
    <>
      <div className="component-container-table">
        <table className="border-2 w-3xl p-4">
          <thead className="border-2">
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Curso</th>
              <th>Data de Nascimento</th>
              <th>CNPJ</th>
              <th>Remover</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-2">
                <td className="p-2">{student.id.slice(0, 8)}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.course}</td>
                <td>{student.dateBirth}</td>
                <td>{student.cnpj}</td>
                <td>
                  <Button
                    className="bg-red-600 m-2 px-2  hover:bg-red-700"
                    onClick={() => onDeleteStudent(student.id)}
                  >
                    Deletar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
