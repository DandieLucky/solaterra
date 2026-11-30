import React, { useState } from 'react';
import { Pencil, Plus, Sprout, Trash2 } from 'lucide-react';
import { SimpleLineChart } from '../../components/Charts';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { Cultivation, GrowthRecord, PlantId } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  cultivations: Cultivation[];
  records: GrowthRecord[];
  onAddRecord: (rec: GrowthRecord) => void;
  onUpdateRecord: (rec: GrowthRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export const SolagrowView: React.FC<Props> = ({
  cultivations,
  records,
  onAddRecord,
  onUpdateRecord,
  onDeleteRecord,
}) => {
  const today = new Date().toISOString().slice(0, 10);
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [cultivationId, setCultivationId] = useState<string>('');
  const [plantingDate, setPlantingDate] = useState(today);
  const [measurementDate, setMeasurementDate] = useState(today);
  const [heightInput, setHeightInput] = useState('');
  const [notes, setNotes] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const height = Number(heightInput);
    if (!heightInput || Number.isNaN(height) || height <= 0) {
      setError('Tinggi tanaman harus diisi dengan angka lebih dari 0 cm.');
      return;
    }

    if (editingId) {
      onUpdateRecord({
        growth_id: editingId,
        cultivation_id: cultivationId || `plt_${plantId}`,
        plant_id: plantId,
        planting_date: plantingDate,
        measurement_date: measurementDate,
        plant_height: height,
        notes: notes.trim(),
      });
      setEditingId(null);
    } else {
      onAddRecord({
        growth_id: generateId('grw'),
        cultivation_id: cultivationId || `plt_${plantId}`,
        plant_id: plantId,
        planting_date: plantingDate,
        measurement_date: measurementDate,
        plant_height: height,
        notes: notes.trim(),
      });
    }

    setHeightInput('');
    setNotes('');
  };

  const startEdit = (rec: GrowthRecord) => {
    setEditingId(rec.growth_id);
    setPlantId(rec.plant_id);
    setCultivationId(rec.cultivation_id.startsWith('plt_') ? '' : rec.cultivation_id);
    setPlantingDate(rec.planting_date);
    setMeasurementDate(rec.measurement_date);
    setHeightInput(String(rec.plant_height));
    setNotes(rec.notes);
  };

  const sortedRecords = [...records].sort((a, b) =>
    a.measurement_date.localeCompare(b.measurement_date)
  );

  const chartData = sortedRecords.slice(-8).map((r) => ({
    label: r.measurement_date.slice(5),
    value: r.plant_height,
  }));

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLAGROW — Monitoring Pertumbuhan</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Catat dan pantau perkembangan tinggi tanaman berdasarkan tanggal.
          </p>
        </div>

        {cultivations.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Hubungkan ke Plot Budidaya (Opsional)</label>
            <select
              value={cultivationId}
              onChange={(e) => {
                const val = e.target.value;
                setCultivationId(val);
                const found = cultivations.find((c) => c.cultivation_id === val);
                if (found) {
                  setPlantId(found.plant_id);
                  setPlantingDate(found.planting_date);
                }
              }}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            >
              <option value="">-- Catat umum per jenis tanaman --</option>
              {cultivations.map((c) => (
                <option key={c.cultivation_id} value={c.cultivation_id}>
                  {c.plot_name} ({PLANTS_BY_ID[c.plant_id].plant_name})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Jenis Tanaman</label>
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

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Tanggal Tanam</label>
            <input
              type="date"
              value={plantingDate}
              onChange={(e) => setPlantingDate(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Tanggal Pengukuran</label>
            <input
              type="date"
              value={measurementDate}
              onChange={(e) => setMeasurementDate(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Tinggi Tanaman (cm)</label>
          <input
            type="number"
            step="0.1"
            min="0.1"
            value={heightInput}
            onChange={(e) => setHeightInput(e.target.value)}
            placeholder="Contoh: 24.5"
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Catatan Perkembangan</label>
          <textarea
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Muncul 6 daun sejati, batang kokoh..."
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        {error && <p className="text-xs text-[#D94B45] font-medium">{error}</p>}

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 py-2.5 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            {editingId ? 'Simpan Perubahan' : 'Simpan Data Pertumbuhan'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setHeightInput('');
                setNotes('');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#EAE5D8] text-xs font-semibold text-[#1A2E22]"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      {/* Grafik Perkembangan */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
        <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider flex items-center gap-1.5">
          <Sprout className="w-4 h-4 text-[#79A95B]" /> Grafik Tinggi Tanaman (cm)
        </h4>
        <SimpleLineChart
          data={chartData}
          unit="cm"
          color="#79A95B"
          emptyText="Tambahkan catatan pertumbuhan untuk melihat grafik"
        />
      </div>

      {/* Riwayat Pengukuran */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
        <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider">
          Riwayat Pengukuran ({records.length})
        </h4>
        {records.length === 0 ? (
          <p className="text-xs text-[#52685B] py-2">Belum ada catatan pertumbuhan yang tersimpan.</p>
        ) : (
          <div className="space-y-2">
            {[...sortedRecords].reverse().map((r) => (
              <div
                key={r.growth_id}
                className="p-3 rounded-xl bg-[#F4F1E7]/75 border border-[#E2DDD0] flex items-start justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-[#24543A]">
                      {PLANTS_BY_ID[r.plant_id].plant_name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#79A95B]/20 text-[#24543A] text-[10px] font-bold">
                      {r.plant_height} cm
                    </span>
                  </div>
                  <p className="text-[10px] text-[#52685B]">
                    Ukur: {r.measurement_date} • Tanam: {r.planting_date}
                  </p>
                  {r.notes && <p className="text-xs text-[#1A2E22] pt-0.5">{r.notes}</p>}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(r)}
                    className="p-1.5 rounded-lg hover:bg-white text-[#24543A]"
                    aria-label="Edit"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRecord(r.growth_id)}
                    className="p-1.5 rounded-lg hover:bg-white text-[#D94B45]"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
