import { MainLayout } from "../../components/layout/MainLayout";
import { StudentsTable } from "./StudentsTable";
import { StudentsForm } from "./StudentsForms";
import { Card } from "../../components/ui/Card";
export function Students() {
  return (
    /*Grid */
    <>
      <MainLayout>
        <div className="component-container-grid-students">
          {/* Formulário */}
          <Card>
            <StudentsForm />
          </Card>

          {/* Tabela */}
          <Card>
            <StudentsTable />
          </Card>
        </div>
      </MainLayout>
    </>
  );
}
