import { MainLayout } from "../../components/layout/MainLayout";
import { StudentsTable } from "./StudentsTable";
import { StudentsForm } from "./StudentsForms";
export function Students() {
  return (
    /*Grid */
    <>
      <MainLayout>
        <div className="grid grid-cols-1 gap-3">
          {/* Formulário */}
          <div className="bg-white rounded-lg shadow p-4">
            <StudentsForm />
          </div>

          {/* Tabela */}
          <div className="bg-white rounded-lg shadow p-4">
            <StudentsTable />
          </div>
        </div>
      </MainLayout>
    </>
  );
}
