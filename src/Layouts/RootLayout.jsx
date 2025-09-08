import React from "react";
import { Outlet } from "react-router";
import NavBar from "../Components/Shared/NavBar/NavBar";
import Footer from "../Components/Shared/Footer/Footer";

export default function RootLayout() {
  return (
    <div>
      <nav className="sticky top-0 z-50">
        <NavBar />
      </nav>
      <main className="min-h-[calc(100vh-427px)]">
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
