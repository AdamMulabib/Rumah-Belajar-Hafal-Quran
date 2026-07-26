import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { suratPendek, bacaanSholat } from "../data/dataBelajar";
import { praktekIbadahList } from "../data/praktekData";

export default function Belajar() {
  const navigate = useNavigate();

  const jilid = [
    { nomor: 1, warna: "#2B5B6E" },
    { nomor: 2, warna: "#2E6F63" },
    { nomor: 3, warna: "#9ADCE7" },
    { nomor: 4, warna: "#8A92D9" },
    { nomor: 5, warna: "#D84C4C" },
    { nomor: 6, warna: "#E4C51A" },
  ];

  // Helper to generate consistent colors based on index for variety
  const getCardColor = (index, type) => {
    const colors = ["#2B5B6E", "#2E6F63", "#9ADCE7", "#8A92D9", "#D84C4C", "#E4C51A"];
    // Offset slightly differently for different types to keep UI vibrant but consistent
    const offset = type === 'surat' ? 0 : 2; 
    return colors[(index + offset) % colors.length];
  };

  return (
    <section className="min-h-screen bg-[#EDE5D8] pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-12 text-center text-5xl font-black">
          Mode Belajar
        </h2>

        {/* QIROATI */}
        <div className="mb-16">
          <h3 className="mb-8 text-3xl font-black text-[#1F1F1F] border-b-4 border-[#24584A] inline-block pb-2">
            Qiroati
          </h3>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
            {jilid.map((item) => (
              <motion.div
                key={item.nomor}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  navigate(`/belajar/jilid/${item.nomor}`)
                }
                className="cursor-pointer rounded-2xl p-8 text-white shadow-lg"
                style={{ backgroundColor: item.warna }}
              >
                <h3 className="text-center text-2xl font-black">
                  Jilid {item.nomor}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SURAT PENDEK */}
        <div className="mb-16">
          <h3 className="mb-8 text-3xl font-black text-[#1F1F1F] border-b-4 border-[#24584A] inline-block pb-2">
            Surat Pendek
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {suratPendek.map((item, index) => {
              const bgColor = getCardColor(index, 'surat');
              // Make text dark if background is light (like yellow or light blue)
              const textColor = (bgColor === "#9ADCE7" || bgColor === "#E4C51A") ? "#1F1F1F" : "#FFFFFF";
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/belajar/surat-pendek/${item.id}`)}
                  className="cursor-pointer rounded-xl p-5 shadow-lg flex flex-col justify-center items-center h-28"
                  style={{ backgroundColor: bgColor, color: textColor }}
                >
                  <h4 className="text-center text-lg font-bold leading-tight">
                    {item.nama}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* BACAAN SHOLAT */}
        <div>
          <h3 className="mb-8 text-3xl font-black text-[#1F1F1F] border-b-4 border-[#24584A] inline-block pb-2">
            Bacaan Sholat
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {bacaanSholat.map((item, index) => {
              const bgColor = getCardColor(index, 'sholat');
              const textColor = (bgColor === "#9ADCE7" || bgColor === "#E4C51A") ? "#1F1F1F" : "#FFFFFF";
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/belajar/bacaan-sholat/${item.id}`)}
                  className="cursor-pointer rounded-2xl p-6 shadow-lg flex flex-col justify-center items-center h-24"
                  style={{ backgroundColor: bgColor, color: textColor }}
                >
                  <h4 className="text-center text-xl font-bold">
                    {item.nama}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PRAKTEK IBADAH */}
        <div className="mb-16">
          <h3 className="mb-8 text-3xl font-black text-[#1F1F1F] border-b-4 border-[#24584A] inline-block pb-2">
            Praktek Ibadah
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Pelajari tata cara ibadah sesuai tuntunan secara bertahap dan interaktif.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {praktekIbadahList.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/belajar/praktek-ibadah/${item.id}`)}
                className="cursor-pointer rounded-2xl p-6 bg-white shadow-lg border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-shadow"
              >
                <div 
                  className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 shadow-md text-white"
                  style={{ backgroundColor: item.warna }}
                >
                  {item.ikon}
                </div>
                <h3 className="text-xl font-bold text-[#1F1F1F] mb-2">{item.judul}</h3>
                <p className="text-sm text-gray-500 line-clamp-3">
                  {item.deskripsi}
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100 w-full">
                  <span className="text-[#24584A] font-bold text-sm">Mulai Belajar ➔</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}