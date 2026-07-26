import HTMLFlipBook from "react-pageflip";
import { useRef, useEffect } from "react";


export default function FlipBook({ nomor, jumlahHalaman }) {
  const pages = Array.from(
    { length: jumlahHalaman },
    (_, i) => `/iqro/jilid${nomor}/${i + 1}.jpg`
  );

  return (
    <HTMLFlipBook
      width={300}
      height={450}
      size="stretch"
      minWidth={250}
      maxWidth={500}
      minHeight={350}
      maxHeight={700}
      showCover={true}
      className="mx-auto"
    >
      {pages.map((gambar, index) => (
        <div
          key={index}
          className="bg-white flex items-center justify-center"
        >
          <img
            src={gambar}
            alt={`Halaman ${index + 1}`}
            className="w-full h-full object-contain"
          />
        </div>
      ))}
    </HTMLFlipBook>
  );
}