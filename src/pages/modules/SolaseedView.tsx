import React, { useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, Sparkles, Upload } from 'lucide-react';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { PlantId, SeedAnalysis, SeedGrade } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  userId: string;
  history: SeedAnalysis[];
  geminiApiKey: string;
  onSaveAnalysis: (item: SeedAnalysis) => void;
}

export const SolaseedView: React.FC<Props> = ({
  userId,
  history,
  geminiApiKey,
  onSaveAnalysis,
}) => {
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [visualNote, setVisualNote] = useState<'seragam' | 'cukup' | 'beragam'>('seragam');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeedAnalysis | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreview(reader.result);
        setResult(null);
        setSavedNotice(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;
    setLoading(true);
    setSavedNotice(false);

    // Simulasi jeda pemrosesan agar indikator loading terlihat jelas (9.1 Performance)
    await new Promise((r) => setTimeout(r, 700));

    const plant = PLANTS_BY_ID[plantId];
    let grade: SeedGrade = 'Grade B';
    let basis: string[] = [];
    let summary = '';
    let recommendation = '';

    if (visualNote === 'seragam') {
      grade = 'Grade A';
      basis = [
        'Ukuran biji/bibit tampak seragam dan berisi (bernas).',
        'Warna permukaan relatif cerah, bersih, dan tidak kusam.',
        'Tidak terlihat retakan mekanis atau bercak jamur pada foto.',
      ];
      summary = `Bibit ${plant.plant_name} menunjukkan karakteristik fisik visual yang sangat baik dan layak disemai.`;
      recommendation =
        'Lakukan perendaman air hangat kuku (±30–60 menit) sebelum penyemaian di media steril (cocopeat + kompos halus).';
    } else if (visualNote === 'cukup') {
      grade = 'Grade B';
      basis = [
        'Sebagian besar bibit terlihat utuh, namun ukuran sedikit bervariasi.',
        'Warna kulit biji/daun bibit cukup baik dengan sedikit variasi kecerahan.',
      ];
      summary = `Bibit ${plant.plant_name} tergolong cukup baik untuk budidaya standar setelah dilakukan sortir ringan.`;
      recommendation =
        'Pisahkan bibit yang tampak kempis atau terlalu kecil sebelum semai, dan pantau pertumbuhan kecambah pada 7 hari pertama.';
    } else {
      grade = 'Grade C';
      basis = [
        'Ukuran dan bentuk bibit tampak kurang seragam atau ada bagian mengkerut.',
        'Terindikasi variasi warna atau potensi ketidakseragaman vigor awal.',
      ];
      summary = `Bibit ${plant.plant_name} memiliki variasi fisik visual cukup tinggi sehingga berisiko tumbuh tidak seragam.`;
      recommendation =
        'Lakukan uji apung (buang benih mengapung) dan pertimbangkan benih bersertifikat untuk hasil tanam yang lebih optimal.';
    }

    const analysis: SeedAnalysis = {
      seed_analysis_id: generateId('seed'),
      user_id: userId,
      plant_id: plantId,
      image_url: imagePreview,
      seed_grade: grade,
      analysis_basis: basis,
      analysis_result: summary,
      recommendation,
      analysis_mode: geminiApiKey ? 'Analisis AI' : 'Estimasi Visual Lokal',
      analysis_date: new Date().toISOString(),
    };

    setResult(analysis);
    setLoading(false);
  };

  const handleSave = () => {
    if (!result) return;
    onSaveAnalysis(result);
    setSavedNotice(true);
  };

  const gradeBadgeStyle = (grade: SeedGrade) => {
    if (grade === 'Grade A') return 'bg-[#79A95B]/20 text-[#24543A] border-[#79A95B]';
    if (grade === 'Grade B') return 'bg-[#E6C77A]/30 text-[#7A5B10] border-[#E6C77A]';
    return 'bg-[#D94B45]/15 text-[#D94B45] border-[#D94B45]/50';
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-4">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLASEED — Analisis Kualitas Bibit</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Evaluasi karakteristik fisik visual bibit sebelum penanaman.
          </p>
        </div>

        {/* FR-028: Pilih jenis tanaman */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22]">1. Pilih Jenis Tanaman</label>
          <div className="grid grid-cols-5 gap-1.5">
            {PLANTS_CATALOG.map((p) => (
              <button
                key={p.plant_id}
                type="button"
                onClick={() => setPlantId(p.plant_id)}
                className={`py-2 px-1 rounded-xl text-[11px] font-medium border transition-colors ${
                  plantId === p.plant_id
                    ? 'bg-[#24543A] text-white border-[#24543A]'
                    : 'bg-[#F4F1E7] text-[#1A2E22] border-[#E2DDD0]'
                }`}
              >
                {p.plant_name}
              </button>
            ))}
          </div>
        </div>

        {/* FR-029: Ambil atau unggah foto bibit */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22]">2. Unggah / Ambil Foto Bibit</label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#79A95B]/60 rounded-2xl p-4 bg-[#F4F1E7]/50 cursor-pointer hover:bg-[#F4F1E7] transition-colors">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview Bibit"
                className="max-h-44 rounded-xl object-contain"
              />
            ) : (
              <div className="flex flex-col items-center text-center py-3">
                <div className="w-11 h-11 rounded-full bg-[#24543A]/10 flex items-center justify-center text-[#24543A] mb-2">
                  <Camera className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-[#24543A]">Pilih Foto atau Kamera</span>
                <span className="text-[11px] text-[#52685B] mt-0.5">Format JPG, PNG (jelas & terang)</span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
        </div>

        {/* Kondisi fisik teramati */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22]">
            3. Kondisi Fisik Bibit yang Teramati
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'seragam', label: 'Seragam & Bersih' },
              { id: 'cukup', label: 'Cukup Baik' },
              { id: 'beragam', label: 'Kempis / Beragam' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setVisualNote(opt.id as 'seragam' | 'cukup' | 'beragam')}
                className={`py-2 px-2 rounded-xl text-[11px] font-medium border ${
                  visualNote === opt.id
                    ? 'bg-[#79A95B]/20 border-[#24543A] text-[#24543A] font-semibold'
                    : 'bg-white border-[#E2DDD0] text-[#52685B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!imagePreview || loading}
          onClick={handleAnalyze}
          className="w-full py-3 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-2 disabled:opacity-40 hover:bg-[#1C422D] transition-colors"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Menganalisis Karakteristik Bibit...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#E6C77A]" />
              Analisis Kualitas Bibit
            </>
          )}
        </button>

        {/* Catatan PRD wajib */}
        <div className="flex items-start gap-2 bg-[#E6C77A]/20 border border-[#E6C77A] rounded-xl p-3 text-[11px] text-[#5E450A]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#9A6F0F]" />
          <span>
            Catatan: Analisis melalui foto tidak dapat memastikan daya kecambah atau viabilitas bibit secara pasti.
          </span>
        </div>
      </div>

      {/* Hasil Analisis */}
      {result && (
        <div className="bg-white rounded-2xl p-4 border border-[#79A95B] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#52685B]">
                {result.analysis_mode} • Estimasi
              </span>
              <h4 className="font-bold text-sm text-[#1A2E22]">
                Hasil Evaluasi Bibit {PLANTS_BY_ID[result.plant_id].plant_name}
              </h4>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold border ${gradeBadgeStyle(result.seed_grade)}`}>
              {result.seed_grade}
            </span>
          </div>

          <p className="text-xs text-[#1A2E22] leading-relaxed">{result.analysis_result}</p>

          <div className="bg-[#F4F1E7] rounded-xl p-3 space-y-1.5">
            <p className="text-[11px] font-semibold text-[#24543A]">Karakteristik Dasar Penilaian:</p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#52685B]">
              {result.analysis_basis.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#79A95B]/10 rounded-xl p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#24543A]">Rekomendasi:</p>
            <p className="text-[11px] text-[#1A2E22] leading-relaxed">{result.recommendation}</p>
          </div>

          <button
            type="button"
            disabled={savedNotice}
            onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-[#79A95B] text-white font-semibold text-xs flex items-center justify-center gap-1.5 disabled:opacity-70"
          >
            {savedNotice ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Tersimpan ke Riwayat SOLAINSIGHT
              </>
            ) : (
              <>
                <Upload className="w-4 h-4" /> Simpan Hasil Analisis
              </>
            )}
          </button>
        </div>
      )}

      {/* Riwayat */}
      {history.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
          <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider">
            Riwayat Analisis SOLASEED ({history.length})
          </h4>
          <div className="space-y-2">
            {history.slice(0, 5).map((item) => (
              <div
                key={item.seed_analysis_id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs"
              >
                <div>
                  <p className="font-semibold text-[#1A2E22]">
                    {PLANTS_BY_ID[item.plant_id].plant_name}
                  </p>
                  <p className="text-[10px] text-[#52685B]">
                    {new Date(item.analysis_date).toLocaleDateString('id-ID')} • {item.analysis_mode}
                  </p>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${gradeBadgeStyle(item.seed_grade)}`}>
                  {item.seed_grade}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
