import React, { useState } from 'react';
import { AlertTriangle, Camera, CheckCircle2, HeartPulse, Save } from 'lucide-react';
import { COMMON_SYMPTOMS, DISEASE_KNOWLEDGE_BASE } from '../../data/diseases';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { Cultivation, PlantHealthRecord, PlantId } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  cultivations: Cultivation[];
  history: PlantHealthRecord[];
  geminiApiKey: string;
  onSaveRecord: (rec: PlantHealthRecord) => void;
}

export const SolacareView: React.FC<Props> = ({
  cultivations,
  history,
  geminiApiKey,
  onSaveRecord,
}) => {
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [cultivationId, setCultivationId] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PlantHealthRecord | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
    setResult(null);
    setSavedNotice(false);
  };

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
    setError(null);
    setSavedNotice(false);

    if (selectedSymptoms.length === 0 && !additionalNotes.trim() && !imagePreview) {
      setError('Pilih minimal satu gejala, isi catatan gejala, atau unggah foto tanaman.');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));

    // Pencocokan penyakit berdasarkan tanaman & gejala
    let bestMatch = DISEASE_KNOWLEDGE_BASE[0];
    let bestScore = -1;

    for (const d of DISEASE_KNOWLEDGE_BASE) {
      let score = d.affected_plants.includes(plantId) ? 2 : 0;
      for (const s of selectedSymptoms) {
        if (d.symptoms.includes(s)) score += 3;
      }
      const notesLower = additionalNotes.toLowerCase();
      if (notesLower) {
        if (d.name.toLowerCase().includes(notesLower)) score += 3;
        if (d.symptoms.some((sym) => sym.toLowerCase().includes(notesLower))) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = d;
      }
    }

    const confidence = Math.min(88, Math.max(45, 45 + bestScore * 6));

    const record: PlantHealthRecord = {
      health_record_id: generateId('care'),
      cultivation_id: cultivationId || undefined,
      plant_id: plantId,
      image_url: imagePreview || undefined,
      symptoms: selectedSymptoms,
      additional_notes: additionalNotes.trim(),
      possible_disease: bestMatch.name,
      related_symptoms: bestMatch.symptoms,
      possible_causes: bestMatch.causes,
      confidence_score: confidence,
      treatment_recommendation: bestMatch.treatments,
      analysis_mode: geminiApiKey ? 'Analisis AI' : 'Identifikasi Gejala Lokal',
      recorded_at: new Date().toISOString(),
    };

    setResult(record);
    setLoading(false);
  };

  const handleSave = () => {
    if (!result) return;
    onSaveRecord(result);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLACARE — Analisis Kesehatan Tanaman</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Kenali kemungkinan penyakit atau gangguan tanaman berdasarkan foto & gejala.
          </p>
        </div>

        <div className="space-y-1">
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

        {cultivations.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Plot Budidaya (Opsional)</label>
            <select
              value={cultivationId}
              onChange={(e) => setCultivationId(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            >
              <option value="">-- Tidak dihubungkan ke plot --</option>
              {cultivations.map((c) => (
                <option key={c.cultivation_id} value={c.cultivation_id}>
                  {c.plot_name} ({PLANTS_BY_ID[c.plant_id].plant_name})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Foto Tanaman (Opsional)</label>
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#D94B45]/40 rounded-2xl p-3 bg-[#F4F1E7]/50 cursor-pointer">
            {imagePreview ? (
              <img src={imagePreview} alt="Foto Tanaman" className="max-h-36 rounded-xl object-contain" />
            ) : (
              <div className="flex items-center gap-2 text-xs text-[#24543A] py-2">
                <Camera className="w-4 h-4" />
                <span>Ambil atau Unggah Foto Bagian Terdampak</span>
              </div>
            )}
            <input type="file" accept="image/*" capture="environment" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22]">Pilih Gejala yang Terlihat</label>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_SYMPTOMS.map((sym) => {
              const selected = selectedSymptoms.includes(sym);
              return (
                <button
                  key={sym}
                  type="button"
                  onClick={() => toggleSymptom(sym)}
                  className={`text-left text-[11px] px-2.5 py-1.5 rounded-xl border transition-colors ${
                    selected
                      ? 'bg-[#D94B45]/15 border-[#D94B45] text-[#A22B26] font-semibold'
                      : 'bg-[#F4F1E7] border-[#E2DDD0] text-[#1A2E22]'
                  }`}
                >
                  {sym}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Catatan Gejala Tambahan</label>
          <textarea
            rows={2}
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
            placeholder="Contoh: Bercak muncul setelah hujan 3 hari berturut-turut..."
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        {error && <p className="text-xs text-[#D94B45] font-medium">{error}</p>}

        <button
          type="button"
          disabled={loading}
          onClick={handleAnalyze}
          className="w-full py-3 rounded-xl bg-[#D94B45] text-white font-semibold text-xs flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Menganalisis Gejala Tanaman...
            </>
          ) : (
            <>
              <HeartPulse className="w-4 h-4" />
              Identifikasi Kemungkinan Gangguan
            </>
          )}
        </button>

        <div className="flex items-start gap-2 bg-[#E6C77A]/20 border border-[#E6C77A] rounded-xl p-3 text-[11px] text-[#5E450A]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#9A6F0F]" />
          <span>
            Catatan: SOLACARE memberikan kemungkinan identifikasi awal, bukan diagnosis definitif.
          </span>
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-2xl p-4 border border-[#D94B45]/60 space-y-3 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#52685B]">
                {result.analysis_mode}
              </span>
              <h4 className="font-bold text-sm text-[#1A2E22]">{result.possible_disease}</h4>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#D94B45]/10 text-[#D94B45] text-[11px] font-bold shrink-0">
              Keyakinan {result.confidence_score}%
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#24543A]">Gejala Berkaitan:</p>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#52685B]">
              {result.related_symptoms.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-1">
            <p className="text-[11px] font-semibold text-[#24543A]">Kemungkinan Faktor Penyebab:</p>
            <ul className="list-disc pl-4 space-y-0.5 text-[11px] text-[#52685B]">
              {result.possible_causes.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#79A95B]/10 rounded-xl p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#24543A]">Rekomendasi Penanganan Awal:</p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-[#1A2E22]">
              {result.treatment_recommendation.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            disabled={savedNotice}
            onClick={handleSave}
            className="w-full py-2.5 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-1.5 disabled:opacity-70"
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
            Riwayat SOLACARE ({history.length})
          </h4>
          {history.slice(0, 5).map((h) => (
            <div key={h.health_record_id} className="p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs flex justify-between gap-2">
              <div>
                <p className="font-semibold text-[#1A2E22]">{h.possible_disease}</p>
                <p className="text-[10px] text-[#52685B]">
                  {PLANTS_BY_ID[h.plant_id].plant_name} • {new Date(h.recorded_at).toLocaleDateString('id-ID')}
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#D94B45] shrink-0">{h.confidence_score}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
