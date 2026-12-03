import { MainLayout } from "@/presentation/components/layout/MainLayout";
import { StudentsTable } from "@/presentation/pages/Students/components/StudentsTable";
import { StudentsForm } from "@/presentation/pages/Students/components/StudentsForms";
import { Card } from "../../components/ui/Card";
import { useStudents } from "@/application/students/useStudents";

export function Students() {
  const { students, loading, addStudent, removeStudent } = useStudents();

  async function handleDeleteStudent(id: string) {
    await removeStudent(id);
  }

  if (loading) {
    return <p>Carregando.....</p>;
  }

  return (
    <>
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
