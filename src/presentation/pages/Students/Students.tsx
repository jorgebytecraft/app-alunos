/* Página Students */
/* Componente Pai Students */
import { MainLayout } from "@/presentation/components/layout/MainLayout";
import { StudentsTable } from "@/presentation/pages/Students/components/StudentsTable";
import { StudentsForm } from "@/presentation/pages/Students/components/StudentsForms";
import { Card } from "../../components/ui/Card";
import { useStudents } from "@/application/students/useStudents";

export function Students() {
  /* Estado e Comportamentos */

  // Estado compartilhado e comportamentos
  const { students, loading, addStudent, removeStudent } = useStudents();

  /* Comportamentos */
  async function handleDeleteStudent(id: string) {
    await removeStudent(id);
  }

  if (loading) {
    return <p>Carregando.....</p>;
  }
  /* Layout */
  return (
    <>
      {/* Grid Principal */}

      {/*Componente Filho MainLayout*/}
      <MainLayout showSearch={false}>
        <div className="component-container-grid-students">
          {/* Formulário */}
          <Card>
            <StudentsForm onAddStudent={addStudent} />
          </Card>
          {/* Tabela */}
          <Card>
            <StudentsTable
              students={students}
              onDeleteStudent={handleDeleteStudent}
            />
          </Card>
        </div>
      </MainLayout>
    </>
  );
}
