import { ReactNode } from "react";

import { Header } from "@/presentation/components/layout/Header";
import { Sidebar } from "@/presentation/components/layout/Sidebar";
import { Container } from "@/presentation/components/layout/Container";

type LayoutProps = {
  children: ReactNode;
};
export function MainLayout({ children }: LayoutProps) {
  return (
    <div className="area-layout">
      <Header />
      {/* Flexbox Container */}
      <div className="area-container-layout">
        <Sidebar />

        <Container>{children}</Container>
      </div>
    </div>
  );
}
