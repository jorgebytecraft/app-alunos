import { useState } from "react";

import { MainLayout } from "@/presentation/components/layout/MainLayout";
import { StudentsTable } from "@/presentation/pages/Students/components/StudentsTable";
import { StudentsForm } from "@/presentation/pages/Students/components/StudentsForms";
import { Student } from "@/domain/entities/Student";
import { Card } from "../../components/ui/Card";

export function Students() {
  const [students, setStudents] = useState<Student[]>([]);

  function handleAddStudent(newStudent: Student) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDeleteStudent(id: string) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }
  return (
    /*Grid */
    <>
      <MainLayout>
        <div className="component-container-grid-students">
          {/* Formulário */}
          <Card>
            <StudentsForm onAddStudent={handleAddStudent} />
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
