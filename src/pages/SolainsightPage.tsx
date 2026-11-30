import React from 'react';
import { BarChart3, FlaskConical, HeartPulse, Sprout, TrendingUp } from 'lucide-react';
import { SimpleBarChart, SimpleLineChart } from '../components/Charts';
import { PLANTS_BY_ID, PLANTS_CATALOG } from '../data/plants';
import { SolaterraStore } from '../utils/storage';

interface Props {
  store: SolaterraStore;
}

export const SolainsightPage: React.FC<Props> = ({ store }) => {
  const totalHarvestKg = store.harvestRecords.reduce((s, r) => s + r.harvest_weight, 0);
  const activePlantsCount = store.cultivations.filter((c) => c.cultivation_status === 'Aktif').length;

  // FR-088: Grafik perkembangan tanaman
  const growthChartData = [...store.growthRecords]
    .sort((a, b) => a.measurement_date.localeCompare(b.measurement_date))
    .slice(-10)
    .map((g) => ({
      label: g.measurement_date.slice(5),
      value: g.plant_height,
    }));

  // FR-087 & FR-089: Hasil panen berdasarkan tanaman & grafik hasil panen
  const harvestByPlant = PLANTS_CATALOG.map((p) => {
    const sum = store.harvestRecords
      .filter((h) => h.plant_id === p.plant_id)
      .reduce((acc, cur) => acc + cur.harvest_weight, 0);
    return {
      label: p.plant_name,
      value: sum,
      color: p.accent_color,
    };
  });

  // FR-086: Riwayat aktivitas budidaya gabungan
  const activityLog = [
    ...store.cultivations.map((c) => ({
      date: c.planting_date,
      type: 'Budidaya',
      text: `${c.plot_name} (${PLANTS_BY_ID[c.plant_id].plant_name}, ${c.land_area} m²)`,
    })),
    ...store.growthRecords.map((g) => ({
      date: g.measurement_date,
      type: 'SOLAGROW',
      text: `${PLANTS_BY_ID[g.plant_id].plant_name} mencapai ${g.plant_height} cm`,
    })),
    ...store.harvestRecords.map((h) => ({
      date: h.harvest_date,
      type: 'SOLAHARVEST',
      text: `Panen ${PLANTS_BY_ID[h.plant_id].plant_name} seberat ${h.harvest_weight} kg`,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-extrabold text-[#24543A]">SOLAINSIGHT — Laporan & Analitik</h1>
        <p className="text-xs text-[#52685B]">
          Ringkasan data aktual budidaya, pertumbuhan, panen, dan riwayat analisis Anda.
        </p>
      </div>

      {/* FR-083 & FR-084: Ringkasan KPI */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0]">
          <p className="text-[11px] text-[#52685B]">Plot / Tanaman Dipantau</p>
          <p className="text-2xl font-extrabold text-[#24543A] mt-0.5">{activePlantsCount}</p>
          <p className="text-[10px] text-[#79A95B] font-semibold mt-0.5">
            {store.growthRecords.length} catatan pertumbuhan
          </p>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0]">
          <p className="text-[11px] text-[#52685B]">Total Hasil Panen</p>
          <p className="text-2xl font-extrabold text-[#24543A] mt-0.5">{totalHarvestKg.toFixed(1)} kg</p>
          <p className="text-[10px] text-[#80518D] font-semibold mt-0.5">
            {store.harvestRecords.length} catatan panen
          </p>
        </div>
      </div>

      {/* FR-093: Ringkasan evaluasi budidaya */}
      <div className="bg-[#24543A] text-white rounded-2xl p-4 space-y-1.5">
        <p className="text-xs font-bold text-[#E6C77A]">Evaluasi Ringkas Budidaya</p>
        <p className="text-xs text-white/90 leading-relaxed">
          {store.growthRecords.length === 0 && store.harvestRecords.length === 0
            ? 'Belum ada data pertumbuhan atau panen yang tercatat. Mulai catat melalui SOLAGROW dan SOLAHARVEST agar laporan evaluasi terisi otomatis.'
            : `Tercatat ${store.growthRecords.length} pengukuran pertumbuhan dan total panen ${totalHarvestKg.toFixed(
                1
              )} kg. ${
                store.healthRecords.length > 0
                  ? `Terdapat ${store.healthRecords.length} catatan pemeriksaan kesehatan tanaman di SOLACARE.`
                  : 'Belum ada laporan gangguan tanaman di SOLACARE.'
              }`}
        </p>
      </div>

      {/* FR-085 & FR-088: Grafik perkembangan tanaman */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-[#79A95B]" /> Grafik Perkembangan Tanaman (cm)
        </h2>
        <SimpleLineChart
          data={growthChartData}
          unit="cm"
          color="#24543A"
          emptyText="Belum ada data pertumbuhan (SOLAGROW)"
        />
      </div>

      {/* FR-087 & FR-089: Grafik hasil panen berdasarkan tanaman */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <BarChart3 className="w-4 h-4 text-[#E6C77A]" /> Hasil Panen per Komoditas (kg)
        </h2>
        <SimpleBarChart
          data={harvestByPlant}
          unit="kg"
          emptyText="Belum ada data panen (SOLAHARVEST)"
        />
      </div>

      {/* FR-090: Riwayat SOLASEED */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <Sprout className="w-4 h-4 text-[#79A95B]" /> Riwayat Analisis SOLASEED ({store.seedAnalyses.length})
        </h2>
        {store.seedAnalyses.length === 0 ? (
          <p className="text-xs text-[#52685B]">Belum ada riwayat analisis bibit.</p>
        ) : (
          <div className="space-y-1.5">
            {store.seedAnalyses.slice(0, 5).map((s) => (
              <div key={s.seed_analysis_id} className="p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs flex justify-between">
                <span>
                  <strong>{PLANTS_BY_ID[s.plant_id].plant_name}</strong> • {s.analysis_date.slice(0, 10)}
                </span>
                <span className="font-bold text-[#24543A]">{s.seed_grade}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FR-091: Riwayat SOLASOIL */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <FlaskConical className="w-4 h-4 text-[#80518D]" /> Riwayat Analisis SOLASOIL ({store.soilAnalyses.length})
        </h2>
        {store.soilAnalyses.length === 0 ? (
          <p className="text-xs text-[#52685B]">Belum ada riwayat analisis tanah.</p>
        ) : (
          <div className="space-y-1.5">
            {store.soilAnalyses.slice(0, 5).map((s) => (
              <div key={s.soil_analysis_id} className="p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs flex justify-between">
                <span>
                  <strong>{PLANTS_BY_ID[s.plant_id].plant_name}</strong> (pH {s.soil_ph ?? '—'})
                </span>
                <span className="font-bold text-[#80518D]">{s.suitability_level}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FR-092: Riwayat SOLACARE */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <HeartPulse className="w-4 h-4 text-[#D94B45]" /> Riwayat SOLACARE ({store.healthRecords.length})
        </h2>
        {store.healthRecords.length === 0 ? (
          <p className="text-xs text-[#52685B]">Belum ada riwayat analisis kesehatan tanaman.</p>
        ) : (
          <div className="space-y-1.5">
            {store.healthRecords.slice(0, 5).map((c) => (
              <div key={c.health_record_id} className="p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs flex justify-between gap-2">
                <span className="truncate">
                  <strong>{PLANTS_BY_ID[c.plant_id].plant_name}</strong> • {c.possible_disease}
                </span>
                <span className="font-bold text-[#D94B45] shrink-0">{c.confidence_score}%</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FR-086: Riwayat aktivitas budidaya */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">
          Log Aktivitas Budidaya ({activityLog.length})
        </h2>
        {activityLog.length === 0 ? (
          <p className="text-xs text-[#52685B]">Belum ada aktivitas budidaya yang tercatat.</p>
        ) : (
          <div className="space-y-1.5">
            {activityLog.slice(0, 8).map((a, i) => (
              <div key={i} className="p-2.5 rounded-xl bg-[#F4F1E7]/70 text-xs flex justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-bold text-[#79A95B] uppercase">{a.type}</span>
                  <p className="text-[#1A2E22] truncate">{a.text}</p>
                </div>
                <span className="text-[10px] text-[#52685B] shrink-0">{a.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
