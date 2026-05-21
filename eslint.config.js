export default function EkspedisiGarudaGame() {
  const levels = [
    {
      area: "🏝️ Pulau Nusantara",
      question: "Secara bahasa, kata wawasan berarti ...",
      options: ["Lambang negara", "Cara pandang", "Peraturan negara", "Persatuan wilayah"],
      answer: "Cara pandang",
      explanation: "Wawasan berarti cara pandang terhadap suatu hal.",
    },
    {
      area: "⛰️ Gunung Budaya",
      question: "Dasar hukum pemajuan kebudayaan nasional adalah ...",
      options: ["UU No. 5 Tahun 2017", "UU No. 20 Tahun 2003", "UU No. 1 Tahun 1945", "UU No. 12 Tahun 2011"],
      answer: "UU No. 5 Tahun 2017",
      explanation: "UU No. 5 Tahun 2017 mengatur tentang Pemajuan Kebudayaan.",
    },
    {
      area: "🏞️ Lembah Persatuan",
      question: "Contoh pengamalan sila ke-4 adalah ...",
      options: ["Musyawarah memilih ketua kelas", "Memaksakan pendapat", "Bertengkar saat rapat", "Tidak mau mendengar orang lain"],
      answer: "Musyawarah memilih ketua kelas",
      explanation: "Sila ke-4 mengajarkan musyawarah dan menghargai pendapat.",
    },
    {
      area: "🌳 Hutan Batik Nusantara",
      question: "Batik berfungsi sebagai ...",
      options: ["Pemecah bangsa", "Alat pemersatu bangsa", "Penyebab konflik", "Budaya luar negeri"],
      answer: "Alat pemersatu bangsa",
      explanation: "Batik menjadi identitas dan pemersatu bangsa Indonesia.",
    },
    {
      area: "🌾 Sawah Digital Nusantara",
      question: "Contoh pembayaran era digital adalah ...",
      options: ["QRIS", "Dompet digital", "Mobile banking", "Semua benar"],
      answer: "Semua benar",
      explanation: "Semua pilihan termasuk pembayaran era digital.",
    },
  ];

  const [started, setStarted] = React.useState(false);
  const [level, setLevel] = React.useState(0);
  const [message, setMessage] = React.useState("");
  const [score, setScore] = React.useState(0);
  const [finished, setFinished] = React.useState(false);

  const current = levels[level];

  const handleAnswer = (option) => {
    if (option === current.answer) {
      setScore(score + 10);

      if (level + 1 < levels.length) {
        setMessage("🎉 Benar! Kamu mendapatkan potongan bendera!");
        setTimeout(() => {
          setLevel(level + 1);
          setMessage("");
        }, 1800);
      } else {
        setFinished(true);
      }
    } else {
      setMessage(`❌ Jawaban belum tepat. ${current.explanation}`);
    }
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-red-100 to-white flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl text-center space-y-6">
          <h1 className="text-5xl font-bold text-red-700">
            🦅 Ekspedisi Garuda
          </h1>
          <h2 className="text-2xl font-semibold">
            Misi Penyelamatan Bendera Pusaka
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            Bendera Pusaka Indonesia telah terpecah menjadi 5 bagian.
            Jelajahi Nusantara, jawab tantangan kebangsaan, dan
            selamatkan persatuan Indonesia!
          </p>

          <button
            onClick={() => setStarted(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl text-xl font-bold transition"
          >
            ▶️ Mulai Petualangan
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-red-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-2xl text-center space-y-6">
          <h1 className="text-5xl font-bold text-red-700">
            🏆 MISI BERHASIL!
          </h1>

          <p className="text-2xl">
            Bendera Pusaka berhasil diselamatkan!
          </p>

          <p className="text-xl font-semibold">
            Skor Akhir: {score}
          </p>

          <div className="text-7xl">🇮🇩</div>

          <p className="text-gray-700 leading-relaxed text-lg">
            Persatuan Indonesia akan tetap kuat selama generasi muda
            mencintai budaya dan menjaga Nusantara.
          </p>

          <button
            onClick={() => {
              setStarted(false);
              setFinished(false);
              setLevel(0);
              setScore(0);
              setMessage("");
            }}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl text-xl font-bold"
          >
            🔄 Main Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 to-green-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-red-700">
            {current.area}
          </h1>

          <div className="text-lg font-semibold bg-yellow-100 px-4 py-2 rounded-xl">
            ⭐ Skor: {score}
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
          <div
            className="bg-red-500 h-5"
            style={{ width: `${((level + 1) / levels.length) * 100}%` }}
          />
        </div>

        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            🎯 Tantangan
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            {current.question}
          </p>
        </div>

        <div className="grid gap-4">
          {current.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="bg-white border-2 border-red-300 hover:bg-red-100 rounded-2xl p-4 text-left text-lg font-medium transition"
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>

        {message && (
          <div className="bg-yellow-100 border border-yellow-300 rounded-2xl p-4 text-lg font-medium text-gray-800">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}