import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import CardSections from "./pages/CardSections";
import TentangPreview from "./pages/TentangPreview";
import GaleriPreview from "./pages/GaleriPreview";

import Belajar from "./pages/Belajar";
import Galeri from "./pages/Galeri";
import Tentang from "./pages/Tentang";

import DetailJilid from "./pages/DetailJilid";
import DetailSurat from "./pages/DetailSurat";
import DetailSholat from "./pages/DetailSholat";
import DetailPraktek from "./pages/DetailPraktek";

function HomePage() {
  return (
    <>
      <Home />
      <CardSections />
      <TentangPreview />
      <GaleriPreview />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="overflow-x-clip">
        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/belajar" element={<Belajar />} />
          <Route path="/belajar/jilid/:nomor" element={<DetailJilid />} />
          <Route path="/belajar/surat-pendek/:id" element={<DetailSurat />} />
          <Route path="/belajar/bacaan-sholat/:id" element={<DetailSholat />} />
          <Route path="/belajar/praktek-ibadah/:id" element={<DetailPraktek />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/tentang" element={<Tentang />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}