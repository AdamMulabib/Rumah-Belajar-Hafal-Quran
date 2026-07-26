import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { praktekIbadahList } from "../data/praktekData";

export default function DetailPraktek() {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const praktek = praktekIbadahList.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!praktek) {
    return (
      <div className="min-h-screen bg-[#EDE5D8] flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Materi Tidak Ditemukan</h2>
          <button onClick={() => navigate("/belajar")} className="bg-[#24584A] text-white px-6 py-2 rounded-full">
            Kembali ke Mode Belajar
          </button>
        </div>
      </div>
    );
  }

  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const step = praktek.steps[currentStep];

  const nextStep = () => {
    if (currentStep < praktek.steps.length - 1) setCurrentStep(c => c + 1);
  };

  const prevStep = () => {
    if (currentStep > 0) setCurrentStep(c => c - 1);
  };

  const handleComplete = () => {
    setIsCompleted(true);
    // Could save to localStorage here
  };

  const progressPercentage = ((currentStep + 1) / praktek.steps.length) * 100;

  return (
    <div ref={containerRef} className="min-h-screen bg-[#EDE5D8] pt-24 pb-32 overflow-x-hidden">
      
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Header Praktek */}
        <div className="bg-white rounded-[2rem] p-8 shadow-2xl text-center mb-8 border border-gray-200 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#24584A] opacity-5 rounded-full blur-3xl"></div>
          <div className="text-6xl mb-4 relative z-10">{praktek.ikon}</div>
          <h1 className="text-4xl sm:text-5xl font-black text-[#24584A] mb-4 relative z-10">{praktek.judul}</h1>
          <p className="text-gray-600 mb-6 relative z-10">{praktek.deskripsi}</p>
          
          {praktek.dalil && (
            <div className="bg-gray-50 p-4 rounded-xl text-sm italic text-gray-700 border-l-4 border-[#24584A] text-left relative z-10">
              <span className="font-bold block mb-1">📖 Dalil Singkat:</span>
              {praktek.dalil}
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-full h-3 mb-8 overflow-hidden shadow-inner border border-gray-100">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#24584A] to-[#2E6F63]"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        <div className="text-center mb-6 text-sm font-bold text-gray-500 uppercase tracking-widest">
          Langkah {currentStep + 1} dari {praktek.steps.length}
        </div>

        {/* Step Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 mb-8"
          >
            <div className="flex items-center gap-4 mb-6 border-b border-gray-100 pb-6">
              <div className="w-12 h-12 rounded-full bg-[#24584A] text-white flex items-center justify-center text-xl font-black shrink-0 shadow-md">
                {step.nomor}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-800">{step.judul}</h2>
            </div>

            {/* Gambar Ilustrasi */}
            <div className="w-full rounded-[20px] overflow-hidden shadow-md mb-8 relative aspect-video bg-gray-100 group">
              <img 
                src={`/assets/praktek-ibadah/${praktek.id}/${step.gambar}`}
                alt={`Ilustrasi ${step.judul}`}
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/assets/default/no-image.webp";
                }}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {step.penjelasan && (
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {step.penjelasan}
              </p>
            )}

            {(step.arab || step.latin || step.terjemah) && (
              <div className="bg-[#EDE5D8]/30 rounded-2xl p-6 border border-[#24584A]/10 mt-8">
                {step.arab && (
                  <p className="text-3xl sm:text-4xl font-bold text-black mb-6 text-right leading-loose font-arabic" dir="rtl">
                    {step.arab}
                  </p>
                )}
                
                {step.latin && (
                  <p className="text-[#2E6F63] font-medium text-lg mb-3">
                    {step.latin}
                  </p>
                )}
                
                {step.terjemah && (
                  <p className="text-gray-600">
                    {step.terjemah}
                  </p>
                )}

                {step.audio && (
                  <button className="mt-4 flex items-center gap-2 bg-[#24584A] text-white px-4 py-2 rounded-full hover:bg-[#1A4036] transition text-sm font-bold">
                    <span>▶</span> Putar Audio
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-4">
          <button 
            onClick={prevStep}
            disabled={currentStep === 0}
            className={`px-6 py-3 rounded-full font-bold transition flex items-center gap-2 ${currentStep === 0 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-white text-[#24584A] hover:bg-gray-50 shadow-md'}`}
          >
            <span>◀</span> <span className="hidden sm:inline">Sebelumnya</span>
          </button>

          {currentStep === praktek.steps.length - 1 ? (
            <button 
              onClick={handleComplete}
              className={`px-8 py-3 rounded-full font-bold transition flex items-center gap-2 shadow-lg ${isCompleted ? 'bg-[#E4C51A] text-black' : 'bg-[#24584A] text-white hover:bg-[#1A4036]'}`}
            >
              {isCompleted ? "✅ Selesai Dipelajari" : "✓ Tandai Sudah Dipelajari"}
            </button>
          ) : (
            <button 
              onClick={nextStep}
              className="px-6 py-3 bg-[#24584A] text-white rounded-full font-bold hover:bg-[#1A4036] transition shadow-md flex items-center gap-2"
            >
              <span className="hidden sm:inline">Selanjutnya</span> <span>▶</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
