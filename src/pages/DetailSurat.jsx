import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { suratPendek } from "../data/dataBelajar";

const pageVariants = {
  initial: (direction) => ({
    rotateY: direction > 0 ? 90 : -90,
    opacity: 0,
    transformOrigin: direction > 0 ? "left center" : "right center",
  }),
  animate: {
    rotateY: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.645, 0.045, 0.355, 1], // Custom ease for page flip feel
    },
  },
  exit: (direction) => ({
    rotateY: direction > 0 ? -90 : 90,
    opacity: 0,
    transformOrigin: direction > 0 ? "right center" : "left center",
    transition: {
      duration: 0.8,
      ease: [0.645, 0.045, 0.355, 1],
    },
  }),
};

const toArabicNumeral = (num) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().split('').map(digit => arabicNumbers[parseInt(digit)]).join('');
};

export default function DetailSurat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentIndex = suratPendek.findIndex((s) => s.id === id);
  const surat = suratPendek[currentIndex];

  const prevSurat = currentIndex > 0 ? suratPendek[currentIndex - 1] : null;
  const nextSurat = currentIndex < suratPendek.length - 1 ? suratPendek[currentIndex + 1] : null;

  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const [fontSizeArab, setFontSizeArab] = useState(36);
  const [fontSizeLatin, setFontSizeLatin] = useState(18);
  const [fontSizeTerjemah, setFontSizeTerjemah] = useState(16);

  const [isMemorized, setIsMemorized] = useState(false);
  const [activeAudioAyat, setActiveAudioAyat] = useState(null); // track which ayat is playing
  const [isPlayingFull, setIsPlayingFull] = useState(false);

  const fullAudioRef = useRef(null);
  const ayatAudioRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Load saved preferences
    const savedMemo = localStorage.getItem(`memo-${id}`);
    if (savedMemo) setIsMemorized(JSON.parse(savedMemo));
  }, [id]);

  if (!surat) {
    return (
      <div className="min-h-screen bg-[#EDE5D8] flex items-center justify-center">
        <h2 className="text-2xl font-black text-[#1F1F1F]">Surat tidak ditemukan</h2>
        <button onClick={() => navigate('/belajar')} className="ml-4 px-4 py-2 bg-[#24584A] text-white rounded-lg">Kembali</button>
      </div>
    );
  }

  const handleNavigate = (path, dir) => {
    setDirection(dir);
    // Slight delay to allow state update before navigation
    setTimeout(() => {
      navigate(path);
      window.scrollTo(0, 0);
    }, 50);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const toggleMemorized = () => {
    const newVal = !isMemorized;
    setIsMemorized(newVal);
    localStorage.setItem(`memo-${id}`, JSON.stringify(newVal));
  };

  // Audio Handlers (Full Surat)
  const playFullAudio = () => {
    if (fullAudioRef.current) {
      fullAudioRef.current.play();
      setIsPlayingFull(true);
      setActiveAudioAyat(null);
      if(ayatAudioRef.current) ayatAudioRef.current.pause();
    }
  };
  const pauseFullAudio = () => {
    if (fullAudioRef.current) {
      fullAudioRef.current.pause();
      setIsPlayingFull(false);
    }
  };
  const stopFullAudio = () => {
    if (fullAudioRef.current) {
      fullAudioRef.current.pause();
      fullAudioRef.current.currentTime = 0;
      setIsPlayingFull(false);
    }
  };

  // Audio Handlers (Per Ayat)
  const playAyatAudio = (audioUrl, nomor) => {
    stopFullAudio();
    if (ayatAudioRef.current) {
      if (activeAudioAyat === nomor && !ayatAudioRef.current.paused) {
        ayatAudioRef.current.pause();
        setActiveAudioAyat(null);
      } else {
        ayatAudioRef.current.src = audioUrl;
        ayatAudioRef.current.play();
        setActiveAudioAyat(nomor);
      }
    }
  };

  const themeClass = "bg-white text-gray-800";
  const bgClass = "bg-[#EDE5D8]";

  return (
    <div ref={containerRef} className={`min-h-screen ${bgClass} pt-24 pb-32 transition-colors duration-500 overflow-x-hidden`}>
      


      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={location.pathname}
          custom={direction}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10"
        >
          {/* Header Surat */}
          <div className={`${themeClass} rounded-[2rem] p-8 shadow-2xl text-center mb-8 border border-gray-200 relative overflow-hidden`}>
            {/* Decorative background element */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#24584A] opacity-5 rounded-full blur-3xl"></div>
            
            <h1 className="text-5xl sm:text-6xl font-black text-[#24584A] mb-2 relative z-10">{surat.nama}</h1>
            <h2 className="text-3xl font-arabic text-[#2E6F63] mb-4 relative z-10">{surat.namaArab}</h2>
            <p className="text-gray-500 font-bold mb-6 relative z-10">
              Surat ke-{surat.nomor} • {surat.jumlahAyat} Ayat • {surat.kategori}
            </p>
            <p className="text-sm italic opacity-80 mb-6 max-w-2xl mx-auto line-clamp-3 relative z-10">{surat.deskripsi}</p>
            
            {/* Full Audio Controls */}
            <div className="flex justify-center items-center gap-3 relative z-10 bg-gray-100 p-3 rounded-full w-max mx-auto">
              <span className="text-xs font-bold mr-2 opacity-70">MUROTTAL FULL</span>
              <button onClick={isPlayingFull ? pauseFullAudio : playFullAudio} className="w-10 h-10 rounded-full bg-[#E4C51A] text-[#1F1F1F] font-bold shadow-md hover:scale-105 transition flex items-center justify-center">
                {isPlayingFull ? "⏸" : "▶"}
              </button>
              <button onClick={stopFullAudio} className="w-10 h-10 rounded-full bg-red-500 text-white font-bold shadow-md hover:scale-105 transition flex items-center justify-center">
                ⏹
              </button>
              <button onClick={() => { stopFullAudio(); playFullAudio(); }} className="w-10 h-10 rounded-full bg-[#24584A] text-white font-bold shadow-md hover:scale-105 transition flex items-center justify-center">
                🔁
              </button>
            </div>
            {surat.audioFull && <audio ref={fullAudioRef} src={surat.audioFull} onEnded={() => setIsPlayingFull(false)} />}
          </div>

          {/* Font Controls */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm">
              <span className="font-bold text-gray-800">Arab:</span>
              <button onClick={() => setFontSizeArab(Math.max(24, fontSizeArab - 2))} className="px-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">-</button>
              <button onClick={() => setFontSizeArab(Math.min(60, fontSizeArab + 2))} className="px-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">+</button>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-sm hidden sm:flex">
              <span className="font-bold text-gray-800">Latin:</span>
              <button onClick={() => setFontSizeLatin(Math.max(12, fontSizeLatin - 1))} className="px-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">-</button>
              <button onClick={() => setFontSizeLatin(Math.min(24, fontSizeLatin + 1))} className="px-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">+</button>
            </div>
          </div>

          {/* Basmalah */}
          {surat.nomor !== 1 && (
            <div className={`${themeClass} rounded-2xl p-8 shadow-lg border border-gray-100 flex flex-col mb-8 text-center`}>
              <div className="mb-6">
                <p className="text-5xl mb-6 text-black font-bold font-arabic">﷽</p>
                <p className="text-black font-bold" style={{ fontSize: `${fontSizeArab}px`, lineHeight: '2.5', fontFamily: '"KFGQPC Uthmanic Script HAFS", "Amiri Quran", "Amiri", "Scheherazade New", "Noto Naskh Arabic", serif' }} dir="rtl">
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
              </div>
              <div className="space-y-3 pt-6 border-t border-gray-100">
                <p className="text-[#2E6F63] font-medium" style={{ fontSize: `${fontSizeLatin}px` }}>
                  Bismillāhir-raḥmānir-raḥīm
                </p>
                <p className="text-gray-700" style={{ fontSize: `${fontSizeTerjemah}px` }}>
                  Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang.
                </p>
              </div>
            </div>
          )}

          {/* Audio element for per-ayat */}
          <audio ref={ayatAudioRef} onEnded={() => setActiveAudioAyat(null)} />

          {/* List of Ayats */}
          <div className="space-y-6">
            {surat.ayat.map((a) => (
              <div key={a.nomor} className={`${themeClass} rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 flex flex-col hover:shadow-xl transition-shadow`}>
                
                {/* Audio Button */}
                <div className="flex justify-start mb-2">
                  <button 
                    onClick={() => playAyatAudio(a.audio, a.nomor)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition ${activeAudioAyat === a.nomor ? 'bg-[#E4C51A] text-black animate-pulse shadow-md' : 'bg-gray-100 text-[#24584A] hover:bg-gray-200 shadow-sm'}`}
                    title="Putar Ayat Ini"
                  >
                    {activeAudioAyat === a.nomor ? "⏸" : "▶"}
                  </button>
                </div>

                {/* Teks Arab */}
                <div className="mb-8 w-full flex justify-end pb-2 overflow-visible">
                  <p 
                    className="text-black font-bold leading-loose break-words whitespace-pre-wrap" 
                    style={{ fontSize: `${fontSizeArab}px`, textAlign: 'right', fontFamily: '"KFGQPC Uthmanic Script HAFS", "Amiri Quran", "Amiri", "Scheherazade New", "Noto Naskh Arabic", serif' }}
                    dir="rtl"
                  >
                    {a.arab}
                    <span 
                      className="inline-flex items-center justify-center w-12 h-12 rounded-full border-[3px] border-double border-[#24584A] text-[#24584A] font-normal mx-3 align-middle bg-gray-50/50 relative"
                      style={{ fontSize: `${Math.max(16, fontSizeArab * 0.5)}px`, top: '-4px' }}
                    >
                      {toArabicNumeral(a.nomor)}
                    </span>
                  </p>
                </div>
                
                {/* Latin & Terjemah */}
                <div className="text-left space-y-3 pt-4 border-t border-gray-100 bg-gray-50/50 -mx-6 -mb-6 p-6 rounded-b-2xl">
                  <p className="text-[#2E6F63] font-medium" style={{ fontSize: `${fontSizeLatin}px` }}>
                    {a.latin}
                  </p>
                  <p className="text-gray-700" style={{ fontSize: `${fontSizeTerjemah}px` }}>
                    {a.terjemah}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      </AnimatePresence>

      {/* Sticky Bottom Navigation (Floating) */}
      <div className="fixed bottom-6 left-0 w-full z-50 px-4 pointer-events-none">
        <div className="mx-auto max-w-4xl flex justify-between items-center bg-white/90 backdrop-blur-md px-6 py-4 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.2)] border border-gray-200 pointer-events-auto">
          
          <button 
            disabled={!prevSurat}
            onClick={() => prevSurat && handleNavigate(`/belajar/surat-pendek/${prevSurat.id}`, -1)} 
            className={`flex items-center gap-2 font-bold transition ${prevSurat ? 'text-[#24584A] hover:scale-105' : 'text-gray-400 cursor-not-allowed'}`}
          >
            <span className="text-xl">◀</span> 
            <span className="hidden sm:inline">{prevSurat ? prevSurat.nama : 'Awal'}</span>
          </button>
          
          <button 
            onClick={() => navigate('/belajar')} 
            className="flex items-center gap-2 bg-[#2E6F63] text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-[#1a4036] transition hover:scale-105"
          >
            📖 <span className="hidden sm:inline">Daftar Surat</span>
          </button>

          <button 
            disabled={!nextSurat}
            onClick={() => nextSurat && handleNavigate(`/belajar/surat-pendek/${nextSurat.id}`, 1)} 
            className={`flex items-center gap-2 font-bold transition ${nextSurat ? 'text-[#24584A] hover:scale-105' : 'text-gray-400 cursor-not-allowed'}`}
          >
            <span className="hidden sm:inline">{nextSurat ? nextSurat.nama : 'Akhir'}</span>
            <span className="text-xl">▶</span>
          </button>
        </div>
      </div>

    </div>
  );
}
