import React from "react";
import { Link } from "react-router-dom";
type SidebarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  return (
    /* Flexbox Container */
    <aside
      className={`area-container-sidebar fixed top-0 left-0 z-50
        overflow-y-auto transform transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:relative md:translate-x-0`}
    >
      <button className="md:hidden p-4" onClick={() => setSidebarOpen(false)}>
        ✕
      </button>
      {/*  Flexbox Componente  Parte de cima - Logo */}
      <div className="component-container-profile">
        <div className="w-20 h-20 rounded-lg flex items-center justify-center font-bold">
          <img src="/src/assets/course.jpg" alt="" />
        </div>
        <span className="font-bold text-lg">Sistema de Cadastro de Aluno</span>
      </div>

      {/* Flexbox Componente Parte do meio - Menu - cresce pra empurrar o resto pra baixo */}
      <nav className="component-container-nav">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10"
        >
          🏠 Home
        </Link>
        <Link
          to="/students"
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          🎓 Alunos
        </Link>
      </nav>
    </aside>
  );
}
