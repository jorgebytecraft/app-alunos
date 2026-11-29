export function StudentsTable() {
  return (
    <>
      <div className="flex flex-column items-center text-center">
        <table className="border-2 w-full p-4">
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
            <tr>
              <td>1</td>
              <td>Jose</td>
              <td>ADS</td>
              <td>jose@gmail.com</td>
              <td>20-10-2001</td>
              <td>12345678912345</td>
              <button className="bg-red-600 text-white m-2 px-2 py-2 rounded-lg hover:bg-red-700">
                Deletar
              </button>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
