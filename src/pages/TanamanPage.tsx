import React, { useState } from 'react';
import {
  ArrowLeft,
  Bug,
  Droplets,
  FlaskConical,
  Search,
  Sprout,
  Sun,
  Thermometer,
} from 'lucide-react';
import { PlantIllustration } from '../components/PlantIllustration';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../data/plants';
import { BudidayaModule, PlantId } from '../types/solaterra';

interface Props {
  onStartModuleWithPlant: (module: BudidayaModule) => void;
}

export const TanamanPage: React.FC<Props> = ({ onStartModuleWithPlant }) => {
  const [search, setSearch] = useState('');
  const [selectedPlantId, setSelectedPlantId] = useState<PlantId | null>(null);

  const filtered = PLANTS_CATALOG.filter(
    (p) =>
      p.plant_name.toLowerCase().includes(search.toLowerCase()) ||
      p.scientific_name.toLowerCase().includes(search.toLowerCase())
  );

  if (selectedPlantId) {
    const plant = PLANTS_BY_ID[selectedPlantId];
    const env = plant.environment_conditions;

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedPlantId(null)}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#24543A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Katalog Tanaman
        </button>

        {/* Header Detail Tanaman (6.3) */}
        <div className="bg-white rounded-3xl p-4 border border-[#E2DDD0] flex items-center gap-4">
          <PlantIllustration plantId={plant.plant_id} className="w-20 h-20 shrink-0" />
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#79A95B]">
              {plant.category}
            </span>
            <h2 className="text-xl font-extrabold text-[#24543A]">{plant.plant_name}</h2>
            <p className="text-xs italic text-[#52685B]">{plant.scientific_name}</p>
            <p className="text-[11px] font-semibold text-[#80518D] mt-1">
              Estimasi Panen: {plant.harvest_days}
            </p>
          </div>
        </div>

        {/* Deskripsi */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">Deskripsi</h3>
          <p className="text-xs text-[#1A2E22] leading-relaxed">{plant.description}</p>
        </div>

        {/* Karakteristik */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">Karakteristik</h3>
          <ul className="list-disc pl-4 space-y-1 text-xs text-[#1A2E22]">
            {plant.characteristics.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        {/* Kebutuhan Cahaya, Air, Lingkungan */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">
            Kebutuhan Pertumbuhan & Lingkungan
          </h3>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-start gap-2.5 bg-[#F4F1E7] rounded-xl p-3">
              <Sun className="w-4 h-4 text-[#D98B26] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#1A2E22]">Kebutuhan Cahaya</p>
                <p className="text-[#52685B] mt-0.5">{plant.light_needs}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 bg-[#F4F1E7] rounded-xl p-3">
              <Droplets className="w-4 h-4 text-[#2C7BB6] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#1A2E22]">Kebutuhan Air</p>
                <p className="text-[#52685B] mt-0.5">{plant.water_needs}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 bg-[#F4F1E7] rounded-xl p-3">
              <Thermometer className="w-4 h-4 text-[#24543A] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold text-[#1A2E22]">Kondisi Lingkungan Ideal</p>
                <p className="text-[#52685B]">
                  Suhu: {env.temp_min}–{env.temp_max}°C • Kelembapan: {env.humidity_min}–{env.humidity_max}% • pH Tanah: {env.ph_min}–{env.ph_max}
                </p>
                <p className="text-[#52685B]">
                  Ketinggian: {env.altitude} • Tanah: {env.soil_texture.join(', ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pemupukan & Perawatan */}
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3">
          <div className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5 text-[#79A95B]" /> Pemupukan
            </h3>
            <p className="text-xs text-[#1A2E22] leading-relaxed">{plant.fertilization}</p>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#F4F1E7]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
              <Sprout className="w-3.5 h-3.5 text-[#79A95B]" /> Panduan Perawatan
            </h3>
            <ul className="list-disc pl-4 space-y-1 text-xs text-[#1A2E22]">
              {plant.care_information.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Potensi Gangguan Tanaman */}
        <div className="bg-white rounded-2xl p-4 border border-[#D94B45]/30 space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#D94B45] flex items-center gap-1.5">
            <Bug className="w-3.5 h-3.5" /> Potensi Gangguan Tanaman
          </h3>
          <ul className="list-disc pl-4 space-y-1 text-xs text-[#1A2E22]">
            {plant.potential_disorders.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>

        {/* Aksi Cepat ke Budidaya */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onStartModuleWithPlant('solaspace')}
            className="py-3 rounded-xl bg-[#24543A] text-white text-xs font-semibold"
          >
            Hitung Lahan (SOLASPACE)
          </button>
          <button
            type="button"
            onClick={() => onStartModuleWithPlant('solagrow')}
            className="py-3 rounded-xl bg-[#79A95B] text-white text-xs font-semibold"
          >
            Catat Pertumbuhan
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-extrabold text-[#24543A]">Katalog Tanaman Solanaceae</h1>
        <p className="text-xs text-[#52685B]">
          5 komoditas utama beserta karakteristik, kebutuhan tumbuh, dan panduan perawatan.
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[#52685B] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari Cabai, Tomat, Terong, Kentang, Paprika..."
          className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E2DDD0] text-xs focus:outline-none focus:ring-2 focus:ring-[#24543A]"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((plant) => (
          <button
            key={plant.plant_id}
            type="button"
            onClick={() => setSelectedPlantId(plant.plant_id)}
            className="w-full bg-white rounded-2xl p-3.5 border border-[#E2DDD0] hover:border-[#24543A] transition-colors flex items-center gap-3.5 text-left shadow-xs"
          >
            <PlantIllustration plantId={plant.plant_id} className="w-16 h-16 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm text-[#1A2E22]">{plant.plant_name}</h3>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F4F1E7] text-[#24543A]">
                  {plant.harvest_days}
                </span>
              </div>
              <p className="text-[11px] italic text-[#52685B]">{plant.scientific_name}</p>
              <p className="text-xs text-[#52685B] line-clamp-2 mt-1">{plant.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
