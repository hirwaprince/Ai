// src/components/Layout.tsx

import { ReactNode } from "react";
import Sidebar from "./Sidebar";
import { useSidebar } from "../App";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { isOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-dark-900">
      <Sidebar />
      
      {/* Main Content */}
      <main
        className={`
          min-h-screen transition-all duration-300
          lg:${isOpen ? "ml-64" : "ml-20"}
          pt-16 lg:pt-0
        `}
        style={{
          marginLeft: typeof window !== "undefined" && window.innerWidth >= 1024 
            ? (isOpen ? "16rem" : "5rem") 
            : "0"
        }}
      >
        {children}
      </main>
    </div>
  );
}