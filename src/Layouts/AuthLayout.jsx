import React from "react";
import NavBar from "../Components/Shared/NavBar/NavBar";
import { Outlet } from "react-router";
import Footer from "../Components/Shared/Footer/Footer";

const AuthLayout = () => {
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
};

export default AuthLayout;
