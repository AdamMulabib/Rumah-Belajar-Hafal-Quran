import { useParams, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { bacaanSholat } from "../data/dataBelajar";

export default function DetailSholat() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find current sholat reading
  const currentIndex = bacaanSholat.findIndex((b) => b.id === id);
  const bacaan = bacaanSholat[currentIndex];

  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Stop audio and reset state when changing page
  useEffect(() => {
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [id]);

  if (!bacaan) {
    return (
      <div className="min-h-screen bg-[#EDE5D8] flex items-center justify-center">
        <h2 className="text-2xl font-black text-[#1F1F1F]">Bacaan tidak ditemukan</h2>
        <button onClick={() => navigate('/belajar')} className="ml-4 px-4 py-2 bg-[#24584A] text-white rounded-lg">Kembali</button>
      </div>
    );
  }

  // Navigation Logic
  const prevBacaan = currentIndex > 0 ? bacaanSholat[currentIndex - 1] : null;
  const nextBacaan = currentIndex < bacaanSholat.length - 1 ? bacaanSholat[currentIndex + 1] : null;

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="min-h-screen bg-[#EDE5D8] pt-32 pb-20 px-4 sm:px-8">
      <div className="mx-auto max-w-3xl">
        
        {/* Header Content */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-3xl p-8 shadow-xl text-center mb-8"
        >
          <h2 className="text-3xl sm:text-4xl font-black text-[#24584A] mb-6">{bacaan.nama}</h2>
          
          {/* Audio Controls */}
          <div className="flex justify-center items-center gap-4">
            <button onClick={handlePlayPause} className="w-12 h-12 rounded-full bg-[#E4C51A] text-[#1F1F1F] font-bold shadow-md hover:scale-105 transition flex items-center justify-center">
              {isPlaying ? "⏸" : "▶"}
            </button>
          </div>
          {/* Audio Element (Hidden) */}
          {bacaan.audio && <audio ref={audioRef} src={bacaan.audio} onEnded={() => setIsPlaying(false)} />}
        </motion.div>

        {/* Content (Arab, Latin, Terjemahan) */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl mb-8"
        >
          <div className="mb-10 text-right">
            <p className="text-4xl sm:text-5xl leading-[1.8] font-arabic mb-6 text-[#1F1F1F]" style={{ lineHeight: '2.5' }}>
              {bacaan.arab}
            </p>
          </div>
          
          <div className="text-left space-y-4 border-t-2 border-gray-100 pt-6">
            <p className="text-lg text-[#2E6F63] italic font-medium">{bacaan.latin}</p>
            <p className="text-gray-700 text-md sm:text-lg">{bacaan.terjemah}</p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-gray-200 rounded-full h-12 px-8 flex items-center font-bold text-gray-600">
            Progress Belajar: <span className="text-[#24584A] ml-2">0%</span>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12 border-t-2 border-gray-300 pt-8">
          {prevBacaan ? (
            <button onClick={() => navigate(`/belajar/bacaan-sholat/${prevBacaan.id}`)} className="text-[#24584A] font-bold hover:underline flex items-center text-sm sm:text-base">
              ← {prevBacaan.nama}
            </button>
          ) : <div></div>}
          
          <button onClick={() => navigate('/belajar')} className="text-gray-500 font-bold hover:underline">
            Menu
          </button>

          {nextBacaan ? (
            <button onClick={() => navigate(`/belajar/bacaan-sholat/${nextBacaan.id}`)} className="text-[#24584A] font-bold hover:underline flex items-center text-sm sm:text-base">
              {nextBacaan.nama} →
            </button>
          ) : <div></div>}
        </div>

      </div>
    </section>
  );
}
