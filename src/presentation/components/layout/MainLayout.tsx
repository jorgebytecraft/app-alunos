import { ReactNode } from "react";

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
  return (
    <div className="area-layout">
      <Header showSearch={showSearch} onSearch={onSearch} />
      {/* Flexbox Container */}
      <div className="area-container-layout">
        <Sidebar />

        <Container>{children}</Container>
      </div>
    </div>
  );
}
