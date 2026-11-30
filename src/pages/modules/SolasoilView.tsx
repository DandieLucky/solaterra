import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FlaskConical, Save } from 'lucide-react';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { PlantId, SoilAnalysis } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  userId: string;
  history: SoilAnalysis[];
  onSaveAnalysis: (item: SoilAnalysis) => void;
}

const TEXTURES = [
  'Lempung Gembur',
  'Lempung Berpasir',
  'Lempung Berliat',
  'Tanah Liat Berat',
  'Berpasir',
  'Andosol / Humus',
];

export const SolasoilView: React.FC<Props> = ({ userId, history, onSaveAnalysis }) => {
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [phInput, setPhInput] = useState('');
  const [moistureInput, setMoistureInput] = useState('');
  const [texture, setTexture] = useState('');
  const [nutrients, setNutrients] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SoilAnalysis | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedNotice(false);

    const hasPh = phInput.trim() !== '';
    const hasMoisture = moistureInput.trim() !== '';
    const hasTexture = texture.trim() !== '';
    const hasNutrients = nutrients.trim() !== '';

    if (!hasPh && !hasMoisture && !hasTexture && !hasNutrients) {
      setError('Masukkan minimal satu parameter kondisi tanah (misal pH, kelembapan, atau tekstur).');
      return;
    }

    const phVal = hasPh ? Number(phInput) : undefined;
    const moistVal = hasMoisture ? Number(moistureInput) : undefined;

    if (phVal !== undefined && (Number.isNaN(phVal) || phVal < 0 || phVal > 14)) {
      setError('Nilai pH tanah harus berada di antara 0 hingga 14.');
      return;
    }
    if (moistVal !== undefined && (Number.isNaN(moistVal) || moistVal < 0 || moistVal > 100)) {
      setError('Nilai kelembapan tanah harus berada di antara 0% hingga 100%.');
      return;
    }

    const plant = PLANTS_BY_ID[plantId];
    const env = plant.environment_conditions;
    const supporting: string[] = [];
    const limiting: string[] = [];
    const recs: string[] = [];
    let score = 70;
    let filledCount = 0;

    if (phVal !== undefined) {
      filledCount++;
      if (phVal >= env.ph_min && phVal <= env.ph_max) {
        score += 15;
        supporting.push(`pH tanah (${phVal}) berada di rentang ideal ${plant.plant_name} (${env.ph_min}–${env.ph_max}).`);
      } else if (phVal < env.ph_min) {
        score -= 20;
        limiting.push(`pH tanah terlalu asam (${phVal} < ${env.ph_min}).`);
        recs.push('Taburkan kapur pertanian / dolomit secukupnya saat olah lahan untuk menaikkan pH tanah.');
      } else {
        score -= 15;
        limiting.push(`pH tanah terlalu basa (${phVal} > ${env.ph_max}).`);
        recs.push('Tambahkan bahan organik (kompos/pupuk kandang matang) atau belerang pertanian untuk menurunkan pH.');
      }
    }

    if (moistVal !== undefined) {
      filledCount++;
      if (moistVal >= env.humidity_min - 10 && moistVal <= env.humidity_max) {
        score += 10;
        supporting.push(`Kelembapan tanah (${moistVal}%) mendukung penyerapan hara ${plant.plant_name}.`);
      } else if (moistVal < env.humidity_min - 10) {
        score -= 15;
        limiting.push(`Kelembapan tanah rendah (${moistVal}%), berisiko membuat tanaman stres air.`);
        recs.push('Tingkatkan frekuensi penyiraman teratur dan aplikasikan mulsa untuk menahan penguapan.');
      } else {
        score -= 18;
        limiting.push(`Kelembapan tanah terlalu tinggi (${moistVal}%), berisiko memicu busuk akar & layu.`);
        recs.push('Perbaiki saluran drainase dan tinggikan bedengan tanam.');
      }
    }

    if (hasTexture) {
      filledCount++;
      if (texture === 'Tanah Liat Berat' || texture === 'Berpasir') {
        score -= 12;
        limiting.push(`Tekstur "${texture}" kurang optimal untuk perakaran ${plant.plant_name}.`);
        recs.push('Campurkan kompos matang dan sekam bakar/pasir untuk memperbaiki aerasi dan daya ikat air tanah.');
      } else {
        score += 10;
        supporting.push(`Tekstur "${texture}" baik untuk aerasi akar dan drainase.`);
      }
    }

    if (hasNutrients) {
      filledCount++;
      supporting.push(`Catatan unsur hara tersedia: ${nutrients}.`);
    }

    const boundedScore = Math.max(20, Math.min(100, score));
    const level: SoilAnalysis['suitability_level'] =
      boundedScore >= 75 ? 'Sangat Sesuai' : boundedScore >= 55 ? 'Cukup Sesuai' : 'Kurang Sesuai';

    if (recs.length === 0) {
      recs.push(`Pertahankan kondisi lahan dengan pemupukan berimbang sesuai panduan ${plant.plant_name}.`);
    }

    const analysis: SoilAnalysis = {
      soil_analysis_id: generateId('soil'),
      user_id: userId,
      plant_id: plantId,
      soil_ph: phVal,
      soil_moisture: moistVal,
      soil_texture: texture || 'Belum diisi',
      nutrient_information: nutrients || 'Belum diisi',
      suitability_level: level,
      suitability_score: boundedScore,
      supporting_factors: supporting,
      limiting_factors: limiting,
      recommendation: recs.join(' '),
      has_incomplete_data: filledCount < 3,
      analysis_date: new Date().toISOString(),
    };

    setResult(analysis);
  };

  const handleSave = () => {
    if (!result) return;
    onSaveAnalysis(result);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleAnalyze} className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-4">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLASOIL — Analisis Kesesuaian Tanah</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Masukkan hasil pengukuran atau pengamatan tanah Anda untuk dianalisis.
          </p>
        </div>

        {/* FR-035 */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22]">Pilih Jenis Tanaman</label>
          <div className="grid grid-cols-5 gap-1.5">
            {PLANTS_CATALOG.map((p) => (
              <button
                key={p.plant_id}
                type="button"
                onClick={() => setPlantId(p.plant_id)}
                className={`py-2 px-1 rounded-xl text-[11px] font-medium border ${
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

        {/* FR-036 & FR-037 */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">pH Tanah (0–14)</label>
            <input
              type="number"
              step="0.1"
              min="0"
              max="14"
              value={phInput}
              onChange={(e) => setPhInput(e.target.value)}
              placeholder="Contoh: 6.2"
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4] focus:outline-none focus:ring-2 focus:ring-[#24543A]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Kelembapan (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={moistureInput}
              onChange={(e) => setMoistureInput(e.target.value)}
              placeholder="Contoh: 65"
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4] focus:outline-none focus:ring-2 focus:ring-[#24543A]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Tekstur Tanah</label>
          <select
            value={texture}
            onChange={(e) => setTexture(e.target.value)}
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4] focus:outline-none focus:ring-2 focus:ring-[#24543A]"
          >
            <option value="">-- Pilih tekstur (opsional) --</option>
            {TEXTURES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Informasi Unsur Hara (Opsional)</label>
          <input
            type="text"
            value={nutrients}
            onChange={(e) => setNutrients(e.target.value)}
            placeholder="Contoh: Sudah diberi kompos dasar / N cukup"
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4] focus:outline-none focus:ring-2 focus:ring-[#24543A]"
          />
        </div>

        {error && (
          <div className="flex items-start gap-2 bg-[#D94B45]/10 border border-[#D94B45]/30 rounded-xl p-2.5 text-xs text-[#D94B45]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-[#1C422D]"
        >
          <FlaskConical className="w-4 h-4 text-[#E6C77A]" />
          Analisis Kesesuaian Tanah
        </button>

        <p className="text-[11px] text-[#52685B] leading-relaxed">
          Catatan: Sistem hanya mengevaluasi data yang Anda masukkan dan tidak menampilkan angka sensor aktual jika perangkat pengukuran belum tersedia.
        </p>
      </form>

      {result && (
        <div className="bg-white rounded-2xl p-4 border border-[#79A95B] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#52685B]">
                Hasil Analisis Tanah
              </span>
              <h4 className="font-bold text-sm text-[#1A2E22]">
                Kesesuaian untuk {PLANTS_BY_ID[result.plant_id].plant_name}
              </h4>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                result.suitability_level === 'Sangat Sesuai'
                  ? 'bg-[#79A95B]/20 text-[#24543A]'
                  : result.suitability_level === 'Cukup Sesuai'
                  ? 'bg-[#E6C77A]/30 text-[#7A5B10]'
                  : 'bg-[#D94B45]/15 text-[#D94B45]'
              }`}
            >
              {result.suitability_level} ({result.suitability_score}/100)
            </span>
          </div>

          {result.has_incomplete_data && (
            <div className="bg-[#E6C77A]/20 border border-[#E6C77A] rounded-xl p-2.5 text-[11px] text-[#5E450A]">
              Peringatan: Data tanah yang dimasukkan belum lengkap. Tambahkan parameter pH, kelembapan, dan tekstur untuk evaluasi lebih akurat.
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 text-center bg-[#F4F1E7] rounded-xl p-2.5 text-xs">
            <div>
              <p className="text-[10px] text-[#52685B]">pH</p>
              <p className="font-bold text-[#1A2E22]">{result.soil_ph ?? '—'}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#52685B]">Kelembapan</p>
              <p className="font-bold text-[#1A2E22]">
                {result.soil_moisture !== undefined ? `${result.soil_moisture}%` : '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-[#52685B]">Tekstur</p>
              <p className="font-bold text-[#1A2E22] truncate">{result.soil_texture}</p>
            </div>
          </div>

          {result.supporting_factors.length > 0 && (
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-[#24543A]">Faktor Pendukung:</p>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#1A2E22]">
                {result.supporting_factors.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {result.limiting_factors.length > 0 && (
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-[#D94B45]">Faktor Pembatas:</p>
              <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#1A2E22]">
                {result.limiting_factors.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-[#79A95B]/10 rounded-xl p-3">
            <p className="text-[11px] font-semibold text-[#24543A]">Rekomendasi Perbaikan:</p>
            <p className="text-[11px] text-[#1A2E22] mt-0.5 leading-relaxed">{result.recommendation}</p>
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
                <Save className="w-4 h-4" /> Simpan Hasil Analisis
              </>
            )}
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
          <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider">
            Riwayat Analisis SOLASOIL ({history.length})
          </h4>
          {history.slice(0, 5).map((h) => (
            <div key={h.soil_analysis_id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs">
              <div>
                <p className="font-semibold">{PLANTS_BY_ID[h.plant_id].plant_name}</p>
                <p className="text-[10px] text-[#52685B]">
                  pH: {h.soil_ph ?? '—'} • {h.soil_texture}
                </p>
              </div>
              <span className="font-bold text-[#24543A] text-[11px]">{h.suitability_level}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
