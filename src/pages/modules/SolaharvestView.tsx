import React, { useState } from 'react';
import { PackageCheck, Pencil, Plus, Trash2 } from 'lucide-react';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../../data/plants';
import { Cultivation, HarvestRecord, PlantId } from '../../types/solaterra';
import { generateId } from '../../utils/storage';

interface Props {
  cultivations: Cultivation[];
  records: HarvestRecord[];
  onAddRecord: (rec: HarvestRecord) => void;
  onUpdateRecord: (rec: HarvestRecord) => void;
  onDeleteRecord: (id: string) => void;
  onGoToInsight: () => void;
}

export const SolaharvestView: React.FC<Props> = ({
  cultivations,
  records,
  onAddRecord,
  onUpdateRecord,
  onDeleteRecord,
  onGoToInsight,
}) => {
  const today = new Date().toISOString().slice(0, 10);
  const [plantId, setPlantId] = useState<PlantId>('cabai');
  const [cultivationId, setCultivationId] = useState('');
  const [harvestDate, setHarvestDate] = useState(today);
  const [weightInput, setWeightInput] = useState('');
  const [notes, setNotes] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totalWeight = records.reduce((sum, r) => sum + r.harvest_weight, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const weight = Number(weightInput);
    if (!weightInput || Number.isNaN(weight) || weight <= 0) {
      setError('Berat panen harus diisi dengan angka lebih dari 0 kg.');
      return;
    }

    if (editingId) {
      onUpdateRecord({
        harvest_id: editingId,
        cultivation_id: cultivationId || undefined,
        plant_id: plantId,
        harvest_date: harvestDate,
        harvest_weight: weight,
        notes: notes.trim(),
      });
      setEditingId(null);
    } else {
      onAddRecord({
        harvest_id: generateId('hrv'),
        cultivation_id: cultivationId || undefined,
        plant_id: plantId,
        harvest_date: harvestDate,
        harvest_weight: weight,
        notes: notes.trim(),
      });
    }

    setWeightInput('');
    setNotes('');
  };

  const startEdit = (rec: HarvestRecord) => {
    setEditingId(rec.harvest_id);
    setPlantId(rec.plant_id);
    setCultivationId(rec.cultivation_id || '');
    setHarvestDate(rec.harvest_date);
    setWeightInput(String(rec.harvest_weight));
    setNotes(rec.notes);
  };

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-r from-[#24543A] to-[#3B6E52] rounded-2xl p-4 text-white flex items-center justify-between">
        <div>
          <p className="text-[11px] text-white/80">Total Hasil Panen Tercatat</p>
          <p className="text-2xl font-bold mt-0.5">{totalWeight.toFixed(1)} kg</p>
          <p className="text-[11px] text-[#E6C77A] mt-0.5">{records.length} kali pencatatan panen</p>
        </div>
        <button
          type="button"
          onClick={onGoToInsight}
          className="px-3 py-2 rounded-xl bg-[#E6C77A] text-[#1A2E22] font-bold text-xs"
        >
          Lihat SOLAINSIGHT
        </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <div>
          <h3 className="font-bold text-base text-[#24543A]">SOLAHARVEST — Pencatatan Panen</h3>
          <p className="text-xs text-[#52685B] mt-0.5">
            Catat berat dan tanggal panen untuk memantau produktivitas budidaya.
          </p>
        </div>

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

        {cultivations.length > 0 && (
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Plot Budidaya (Opsional)</label>
            <select
              value={cultivationId}
              onChange={(e) => {
                const val = e.target.value;
                setCultivationId(val);
                const found = cultivations.find((c) => c.cultivation_id === val);
                if (found) setPlantId(found.plant_id);
              }}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            >
              <option value="">-- Umum per jenis tanaman --</option>
              {cultivations.map((c) => (
                <option key={c.cultivation_id} value={c.cultivation_id}>
                  {c.plot_name} ({PLANTS_BY_ID[c.plant_id].plant_name})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Tanggal Panen</label>
            <input
              type="date"
              value={harvestDate}
              onChange={(e) => setHarvestDate(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Berat Panen (kg)</label>
            <input
              type="number"
              step="0.1"
              min="0.1"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              placeholder="Contoh: 12.5"
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Catatan Panen</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Kualitas buah grade A, panen petik ke-2"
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
            {editingId ? 'Simpan Perubahan' : 'Simpan Hasil Panen'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setWeightInput('');
                setNotes('');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#EAE5D8] text-xs font-semibold"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
        <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider flex items-center gap-1.5">
          <PackageCheck className="w-4 h-4 text-[#79A95B]" /> Riwayat Panen ({records.length})
        </h4>
        {records.length === 0 ? (
          <p className="text-xs text-[#52685B] py-2">Belum ada catatan panen yang tersimpan.</p>
        ) : (
          <div className="space-y-2">
            {[...records]
              .sort((a, b) => b.harvest_date.localeCompare(a.harvest_date))
              .map((r) => (
                <div
                  key={r.harvest_id}
                  className="p-3 rounded-xl bg-[#F4F1E7]/75 border border-[#E2DDD0] flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-[#24543A]">
                        {PLANTS_BY_ID[r.plant_id].plant_name}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#E6C77A]/40 text-[#5E450A] text-[10px] font-bold">
                        {r.harvest_weight} kg
                      </span>
                    </div>
                    <p className="text-[10px] text-[#52685B]">Tanggal: {r.harvest_date}</p>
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
                      onClick={() => onDeleteRecord(r.harvest_id)}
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
