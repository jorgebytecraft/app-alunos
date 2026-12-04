/* Componente Formulário */
/* Componente Pai StudentsForm */

import { Button } from "@/presentation/components/ui/Button";
import { Input } from "@/presentation/components/ui/Input";
import { Student } from "@/domain/entities/Student";

import { useState } from "react";

/* Props */
type StudentsFormProps = {
  onAddStudent: (student: Student) => void;
};

export function StudentsForm({ onAddStudent }: StudentsFormProps) {
  /* Estado */
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [dateBirth, setDateBirth] = useState("");
  const [cnpj, setCnpj] = useState("");

  /* Comportamentos */
  function enviarFormulario(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert("Preencha nome e email");
      return;
    }

    /* Entidade */
    const newStudent: Student = {
      id: crypto.randomUUID(),
      name,
      email,
      course,
      dateBirth,
      cnpj,
    };

    /* Events Up */

    // Envia os dados para o componente pai
    onAddStudent(newStudent);

    setName("");
    setEmail("");
    setCourse("");
    setDateBirth("");
    setCnpj("");
  }
  /* Layout */
  return (
    <>
      <form
        onSubmit={enviarFormulario}
        className="component-container-grid-form"
      >
        <div>
          <label className="block mb-1 font-medium">Nome</label>
          {/* Componente Filhos - Input */}
          <Input
            placeholder="Nome"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          {/* Componente Filhos - Input */}
          <Input
            placeholder="Email"
            value={email}
            type="email"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Curso</label>
          {/* Componente Filhos - Input */}
          <Input
            placeholder="Curso"
            value={course}
            onChange={(event) => setCourse(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Data de Nascimento</label>
          {/* Componente Filhos - Input */}
          <Input
            type="date"
            placeholder="Data de Nascimento"
            value={dateBirth}
            onChange={(event) => setDateBirth(event.target.value)}
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">CNPJ</label>
          {/* Componente Filhos - Input */}
          <Input
            placeholder="CNPJ"
            value={cnpj}
            maxLength={14}
            onChange={(event) => setCnpj(event.target.value)}
          />
        </div>
        <div className="component-container-botton">
          {/* Componente Filhos - Button */}
          <Button type="submit">Cadastrar Aluno</Button>
        </div>
      </form>
    </>
  );
}
