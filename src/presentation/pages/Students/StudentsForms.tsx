import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";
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
        className="component-container-grid-form"
      >
        <div>
          <label className="block mb-1 font-medium">Nome</label>
          <Input
            placeholder="Nome"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <Input
            placeholder="Email"
            value={email}
            type="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Curso</label>
          <Input
            placeholder="Curso"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Data de Nascimento</label>
          <Input
            type="date"
            placeholder="Data de Nascimento"
            value={dateBirth}
            onChange={(event) => setDateBirth(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">CNPJ</label>
          <Input
            placeholder="CNPJ"
            value={cnpj}
            maxLength={14}
            onChange={(event) => setCnpj(event.target.value)}
          />
        </div>
        <div className="component-container-botton">
          <Button>Cadastrar Aluno</Button>
        </div>
      </form>
    </>
  );
}
