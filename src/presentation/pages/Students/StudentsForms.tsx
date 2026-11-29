import { useState } from "react";

export function StudentsForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [dateBirth, setDateBirth] = useState("");
  const [cnpj, setCnpj] = useState("");

  function enviarFormulario(event: React.FormEvent) {
    event.preventDefault();

    console.log({
      name,
      email,
      course,
      dateBirth,
      cnpj,
    });
  }

  return (
    <>
      <form
        onSubmit={enviarFormulario}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-xl shadow"
      >
        <div>
          <label className="block mb-1 font-medium">Nome</label>
          <input
            type="text"
            placeholder="Nome"
            value={name}
            className="w-full border rounded-lg px-3 py-2"
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            className="w-full border rounded-lg px-3 py-2"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Curso</label>
          <input
            type="text"
            placeholder="Curso"
            value={course}
            className="w-full border rounded-lg px-3 py-2"
            onChange={(event) => setCourse(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Data de Nascimento</label>
          <input
            type="date"
            placeholder="Data de Nascimento"
            value={dateBirth}
            className="w-full border rounded-lg px-3 py-2"
            onChange={(event) => setDateBirth(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">CNPJ</label>
          <input
            type="text"
            placeholder="CNPJ"
            value={cnpj}
            className="w-full border rounded-lg px-3 py-2"
            maxLength={14}
            onChange={(event) => setCnpj(event.target.value)}
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Cadastrar Aluno
          </button>
        </div>
      </form>
    </>
  );
}
