import { useState } from "react";
import { Button } from "@/presentation/components/ui/Button";

type HeaderProps = {
  showSearch?: boolean;
  onSearch?: (term: string) => void;
};

//Flexbox Container
export function Header({ showSearch = true, onSearch }: HeaderProps) {
  const [search, setSearch] = useState("");

  return (
    /* Flexbox Container */
    <header className="area-container-header">
      {/* Flexbox Componente Esquerda - Título da página */}
      <div className="component-container-title">
        <h1 className="font-bold text-lg">Dashboard</h1>
        <span className="text-xs text-zinc-500">Bem-vindo de volta, Jorge</span>
      </div>
      {/* Flexbox Componente Direita - Botão de Pesquisa da página */}
      {showSearch && (
        <div className="component-container-search">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar aluno..."
            className="
            w-64
            rounded-lg
            border
            border-zinc-300
            px-3
            py-2
            outline-none
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-200
          "
          />

          <Button onClick={() => onSearch?.(search)}>Buscar</Button>
        </div>
      )}
    </header>
  );
}
