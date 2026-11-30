import React, { useState } from 'react';
import { Calculator, CheckCircle2, Ruler, Sprout } from 'lucide-react';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { Cultivation, LandCalculation, PlantId } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  userId: string;
  history: LandCalculation[];
  onSaveCalculation: (calc: LandCalculation, createCultivation?: Cultivation) => void;
}

export const SolaspaceView: React.FC<Props> = ({ userId, history, onSaveCalculation }) => {
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [lengthInput, setLengthInput] = useState('10');
  const [widthInput, setWidthInput] = useState('5');
  const [betweenRowsCm, setBetweenRowsCm] = useState('60');
  const [withinRowCm, setWithinRowCm] = useState('50');
  const [accessPathPct, setAccessPathPct] = useState('10');
  const [plotName, setPlotName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [calcResult, setCalcResult] = useState<LandCalculation | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectPlant = (id: PlantId) => {
    setPlantId(id);
    const plant = PLANTS_BY_ID[id];
    setBetweenRowsCm(String(plant.default_spacing.between_rows_cm));
    setWithinRowCm(String(plant.default_spacing.within_row_cm));
    setCalcResult(null);
    setSavedNotice(false);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedNotice(false);

    const L = Number(lengthInput);
    const W = Number(widthInput);
    const br = Number(betweenRowsCm);
    const wr = Number(withinRowCm);
    const pathPct = Number(accessPathPct || '0');

    if ([L, W, br, wr].some((n) => Number.isNaN(n) || n <= 0)) {
      setError('Panjang, lebar, dan jarak tanam harus berupa angka lebih dari 0.');
      return;
    }
    if (Number.isNaN(pathPct) || pathPct < 0 || pathPct >= 90) {
      setError('Persentase jalur akses harus berada di antara 0% dan 89%.');
      return;
    }

    const totalArea = L * W;
    const effectiveArea = totalArea * (1 - pathPct / 100);
    const areaPerPlantM2 = (br / 100) * (wr / 100);
    const estimatedCapacity = Math.floor(effectiveArea / areaPerPlantM2);

    const calc: LandCalculation = {
      calculation_id: generateId('spc'),
      user_id: userId,
      plant_id: plantId,
      land_length: L,
      land_width: W,
      access_path_percent: pathPct,
      between_rows_cm: br,
      within_row_cm: wr,
      effective_area: Math.round(effectiveArea * 100) / 100,
      estimated_capacity: estimatedCapacity,
      created_at: new Date().toISOString(),
    };

    setCalcResult(calc);
  };

  const handleSave = (alsoCreateCultivation: boolean) => {
    if (!calcResult) return;
    let newCultivation: Cultivation | undefined;
    let linkedCalc = calcResult;
    if (alsoCreateCultivation) {
      const cultId = generateId('cult');
      const plant = PLANTS_BY_ID[calcResult.plant_id];
      newCultivation = {
        cultivation_id: cultId,
        user_id: userId,
        plant_id: calcResult.plant_id,
        plot_name: plotName.trim() || `Lahan ${plant.plant_name} (${calcResult.effective_area} m²)`,
        planting_date: new Date().toISOString().slice(0, 10),
        land_area: calcResult.effective_area,
        estimated_plants: calcResult.estimated_capacity,
        cultivation_status: 'Aktif',
        created_at: new Date().toISOString(),
      };
      linkedCalc = { ...calcResult, linked_cultivation_id: cultId };
    }
    onSaveCalculation(linkedCalc, newCultivation);
    setSavedNotice(true);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleCalculate} className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLASPACE — Kalkulator Kapasitas Lahan</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Hitung luas efektif lahan dan estimasi jumlah tanaman yang dapat ditanam.
          </p>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Pilih Jenis Tanaman</label>
          <div className="grid grid-cols-5 gap-1.5">
            {PLANTS_CATALOG.map((p) => (
              <button
                key={p.plant_id}
                type="button"
                onClick={() => handleSelectPlant(p.plant_id)}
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

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Panjang Lahan (m)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={lengthInput}
              onChange={(e) => setLengthInput(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Lebar Lahan (m)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={widthInput}
              onChange={(e) => setWidthInput(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Jarak Antarbaris (cm)</label>
            <input
              type="number"
              min="10"
              value={betweenRowsCm}
              onChange={(e) => setBetweenRowsCm(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Jarak Dalam Baris (cm)</label>
            <input
              type="number"
              min="10"
              value={withinRowCm}
              onChange={(e) => setWithinRowCm(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">
            Jalur Akses / Area Non-Tanam (%)
          </label>
          <input
            type="number"
            min="0"
            max="89"
            value={accessPathPct}
            onChange={(e) => setAccessPathPct(e.target.value)}
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        {error && <p className="text-xs text-[#D94B45] font-medium">{error}</p>}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-2"
        >
          <Calculator className="w-4 h-4 text-[#E6C77A]" />
          Hitung Kapasitas Lahan
        </button>
      </form>

      {calcResult && (
        <div className="bg-white rounded-2xl p-4 border border-[#79A95B] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-[#24543A] flex items-center gap-1.5">
              <Ruler className="w-4 h-4" /> Hasil Perhitungan (Estimasi)
            </h4>
            <span className="text-[11px] font-semibold text-[#52685B]">
              {PLANTS_BY_ID[calcResult.plant_id].plant_name}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#F4F1E7] rounded-xl p-2.5">
              <p className="text-[10px] text-[#52685B]">Luas Total</p>
              <p className="font-bold text-sm text-[#1A2E22]">
                {(calcResult.land_length * calcResult.land_width).toFixed(1)} m²
              </p>
            </div>
            <div className="bg-[#F4F1E7] rounded-xl p-2.5">
              <p className="text-[10px] text-[#52685B]">Luas Efektif</p>
              <p className="font-bold text-sm text-[#24543A]">{calcResult.effective_area} m²</p>
            </div>
            <div className="bg-[#79A95B]/20 rounded-xl p-2.5">
              <p className="text-[10px] text-[#24543A]">Kapasitas</p>
              <p className="font-bold text-sm text-[#24543A]">
                {calcResult.estimated_capacity} <span className="text-[10px]">tanaman</span>
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <input
              type="text"
              value={plotName}
              onChange={(e) => setPlotName(e.target.value)}
              placeholder="Nama plot budidaya (opsional, misal: Bedengan A)"
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={savedNotice}
                onClick={() => handleSave(false)}
                className="py-2.5 rounded-xl bg-[#EAE5D8] text-[#1A2E22] font-semibold text-xs disabled:opacity-60"
              >
                Simpan Hitungan
              </button>
              <button
                type="button"
                disabled={savedNotice}
                onClick={() => handleSave(true)}
                className="py-2.5 rounded-xl bg-[#79A95B] text-white font-semibold text-xs flex items-center justify-center gap-1 disabled:opacity-70"
              >
                {savedNotice ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Tersimpan
                  </>
                ) : (
                  <>
                    <Sprout className="w-3.5 h-3.5" /> Jadikan Budidaya
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
          <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider">
            Riwayat Perhitungan Lahan ({history.length})
          </h4>
          {history.slice(0, 5).map((c) => (
            <div key={c.calculation_id} className="flex items-center justify-between p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs">
              <div>
                <p className="font-semibold">
                  {PLANTS_BY_ID[c.plant_id].plant_name} • {c.land_length}m × {c.land_width}m
                </p>
                <p className="text-[10px] text-[#52685B]">
                  Jarak {c.between_rows_cm}×{c.within_row_cm} cm • Efektif {c.effective_area} m²
                </p>
              </div>
              <span className="font-bold text-[#24543A]">{c.estimated_capacity} tan.</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
