import { Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./Component/NavBar/Navbar";
import Hero from "./Component/Hero/Hero";
import About from "./Component/About/About";
import Footer from "./Component/Footer/Footer";
import Publications from "./Component/Publications/Publications";
import Workshops from "./Component/WorkshopsandConferences/WorkshopsandConferences";
import GrantsHonorsPage from "./Component/GrantsHonors/GrantsHonors";
import Contact from "./Component/Contact/Contact";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <Navbar />
      <ToastContainer />

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/Home" element={<Hero />} />

        <Route path="/about" element={<About />} />
        <Route path="/Publications" element={<Publications />} />
        <Route path="/WorkshopsConferences" element={<Workshops />} />
        <Route path="/GrantsHonorsPage" element={<GrantsHonorsPage />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
