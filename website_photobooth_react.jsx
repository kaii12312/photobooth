import { useState, useRef } from "react";

export default function PhotoBoothApp() {
  const [step, setStep] = useState(0); // 0 layout,1 capture,2 filter,3 edit,4 result
  const [layout, setLayout] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [filter, setFilter] = useState("none");
  const fileInput = useRef(null);

  const layouts = ["Layout A", "Layout B", "Vintage", "Classic", "With Love"];
  const filters = [
    "none",
    "grayscale(1)",
    "sepia(1)",
    "contrast(1.2)",
    "brightness(1.1)",
    "saturate(1.5)",
  ];

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const imgs = files.map((f) => URL.createObjectURL(f));
    setPhotos(imgs);
  };

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-6 gap-6">
      <h1 className="text-2xl font-bold text-pink-600">Photobooth App</h1>

      {/* STEP 1: PILIH LAYOUT */}
      {step === 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {layouts.map((l) => (
            <button
              key={l}
              onClick={() => {
                setLayout(l);
                setStep(1);
              }}
              className="bg-white rounded-xl shadow p-4 hover:scale-105 transition"
            >
              <div className="h-32 bg-pink-100 rounded mb-2" />
              <p className="text-center text-sm">{l}</p>
            </button>
          ))}
        </div>
      )}

      {/* STEP 2: FOTO / UPLOAD */}
      {step === 1 && (
        <div className="flex flex-col items-center gap-4">
          <div className="w-80 h-56 bg-black rounded-xl" />
          <input
            type="file"
            ref={fileInput}
            multiple
            hidden
            onChange={handleUpload}
          />
          <button
            onClick={() => fileInput.current.click()}
            className="px-6 py-2 bg-pink-500 text-white rounded-full"
          >
            Upload Foto
          </button>
          {photos.length > 0 && (
            <button
              onClick={() => setStep(2)}
              className="text-pink-600 underline"
            >
              Lanjut
            </button>
          )}
        </div>
      )}

      {/* STEP 3: FILTER */}
      {step === 2 && (
        <div className="flex flex-col items-center gap-4">
          <img
            src={photos[0]}
            alt="preview"
            style={{ filter }}
            className="w-64 rounded-xl"
          />
          <div className="flex gap-2 flex-wrap justify-center">
            {filters.map((f, i) => (
              <button
                key={i}
                onClick={() => setFilter(f)}
                className="px-3 py-1 bg-white rounded shadow text-xs"
              >
                Filter {i + 1}
              </button>
            ))}
          </div>
          <button
            onClick={() => setStep(3)}
            className="px-6 py-2 bg-pink-500 text-white rounded-full"
          >
            Edit Foto
          </button>
        </div>
      )}

      {/* STEP 4: EDIT */}
      {step === 3 && (
        <div className="flex flex-col items-center gap-4">
          <img
            src={photos[0]}
            alt="edit"
            style={{ filter }}
            className="w-64 rounded-xl border-4 border-pink-300"
          />
          <p className="text-sm text-gray-600">(Contoh edit: frame, stiker, shape)</p>
          <button
            onClick={() => setStep(4)}
            className="px-6 py-2 bg-pink-500 text-white rounded-full"
          >
            Selesai
          </button>
        </div>
      )}

      {/* STEP 5: HASIL */}
      {step === 4 && (
        <div className="flex flex-col items-center gap-4">
          <img
            src={photos[0]}
            alt="result"
            style={{ filter }}
            className="w-64 rounded-xl"
          />
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white rounded shadow">Print</button>
            <button className="px-4 py-2 bg-white rounded shadow">Download</button>
            <button className="px-4 py-2 bg-white rounded shadow">Share</button>
          </div>
          <button
            onClick={() => setStep(0)}
            className="text-pink-600 underline"
          >
            Ulangi
          </button>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-6">Layout: {layout}</p>
    </div>
  );
}
