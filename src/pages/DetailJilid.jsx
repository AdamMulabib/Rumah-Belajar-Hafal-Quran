import { useParams } from "react-router-dom";
import { iqroData } from "../data/iqroData";
import { useState } from "react";
import FlipBook from "../components/FlipBook";

export default function DetailJilid() {
  const { nomor } = useParams();

  const jumlahHalaman = iqroData[nomor];
  const [halamanAktif, setHalamanAktif] = useState(1);

  return (
    <section className="min-h-screen bg-[#EDE5D8] pt-28 pb-20">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="mb-8 text-center text-4xl font-black">
          IQRO Jilid {nomor}
        </h1>

        <div className="flex flex-col items-center">

          <FlipBook
            nomor={nomor}
            jumlahHalaman={jumlahHalaman}
            halamanAktif={halamanAktif}
          />

          <div className="mt-8 flex items-center justify-center gap-2">

          </div>

        </div>
      </div>
    </section>
  );
}