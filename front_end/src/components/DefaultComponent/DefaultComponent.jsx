import React from "react";
import Header from "../Layout/Header";
import Footer from "../Layout/Footer";

function DefaultComponent({ children }) {
  return (
    <div className="relative w-screen top-0 left-0">
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer/>
    </div>
  );
}

export default DefaultComponent;
