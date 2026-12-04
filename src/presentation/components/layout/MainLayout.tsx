/*Componente Pai MainLayout*/
import { ReactNode, useState } from "react";
import { Menu } from "lucide-react";

import { Header } from "@/presentation/components/layout/Header";
import { Sidebar } from "@/presentation/components/layout/Sidebar";
import { Container } from "@/presentation/components/layout/Container";

type LayoutProps = {
  children: ReactNode;
  showSearch?: boolean;
  onSearch?: (term: string) => void;
};
export function MainLayout({
  children,
  showSearch = true,
  onSearch,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    /* Grid Layout */
    <div className="area-layout">
      {/* Flexbox Container */}

      {/* Componente Filho - Header */}
      <Header showSearch={showSearch} onSearch={onSearch} />

      {/* Flexbox Componente  - Botao Hamburger */}
      <button
        className="md:hidden m-1 bg-white p-2 rounded-lg shadow"
        onClick={() => setSidebarOpen(true)}
      >
        <Menu size={22} />
      </button>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Flexbox Container */}

      {/* Componente Filho - Sidebar */}
      <div className="area-container-layout">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        {/* Componente Filho - Container*/}
        <Container>{children}</Container>
      </div>
    </div>
  );
}
