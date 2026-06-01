import React from "react";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Footer from "./components/layout/Footer";

const App = () => {
  return (
    <div id="home" className="w-screen h-auto bg-whit dark:bg-[#0B0F19]">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
};

export default App;
