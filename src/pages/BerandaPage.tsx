import React from 'react';
import { GlassHomeHeader } from '../components/GlassHomeHeader';
import {
  Bell,
  Calculator,
  FlaskConical,
  HeartPulse,
  PackageCheck,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import { PLANTS_BY_ID } from '../data/plants';
import { BudidayaModule, MainTab } from '../types/solaterra';
import { SolaterraStore } from '../utils/storage';

interface Props {
  store: SolaterraStore;
  onNavigateTab: (tab: MainTab) => void;
  onOpenModule: (module: BudidayaModule) => void;
  onOpenSolaly: () => void;
}

export const BerandaPage: React.FC<Props> = ({
  store,
  onNavigateTab,
  onOpenModule,
  onOpenSolaly,
}) => {
  const totalHarvestKg = store.harvestRecords.reduce((s, r) => s + r.harvest_weight, 0);
  const monitoredCount = store.cultivations.filter((c) => c.cultivation_status === 'Aktif').length;
  const weather = store.weatherRecord;

  const recentActivities: Array<{ title: string; subtitle: string; date: string }> = [
    ...store.growthRecords.map((g) => ({
      title: `SOLAGROW • ${PLANTS_BY_ID[g.plant_id].plant_name} (${g.plant_height} cm)`,
      subtitle: g.notes || 'Catatan pertumbuhan tanaman',
      date: g.measurement_date,
    })),
    ...store.harvestRecords.map((h) => ({
      title: `SOLAHARVEST • Panen ${PLANTS_BY_ID[h.plant_id].plant_name} (${h.harvest_weight} kg)`,
      subtitle: h.notes || 'Pencatatan hasil panen',
      date: h.harvest_date,
    })),
    ...store.seedAnalyses.map((s) => ({
      title: `SOLASEED • ${PLANTS_BY_ID[s.plant_id].plant_name} (${s.seed_grade})`,
      subtitle: 'Evaluasi kualitas bibit',
      date: s.analysis_date.slice(0, 10),
    })),
    ...store.soilAnalyses.map((s) => ({
      title: `SOLASOIL • ${PLANTS_BY_ID[s.plant_id].plant_name} (${s.suitability_level})`,
      subtitle: 'Analisis kesesuaian tanah',
      date: s.analysis_date.slice(0, 10),
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  const shortcuts: Array<{
    id: BudidayaModule;
    label: string;
    sub: string;
    color: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'solagrow', label: 'SOLAGROW', sub: 'Pertumbuhan', color: 'bg-[#79A95B]/15 text-[#24543A]', icon: TrendingUp },
    { id: 'solaspace', label: 'SOLASPACE', sub: 'Hitung Lahan', color: 'bg-[#E6C77A]/30 text-[#6F520E]', icon: Calculator },
    { id: 'solaharvest', label: 'SOLAHARVEST', sub: 'Catat Panen', color: 'bg-[#E6C77A]/25 text-[#24543A]', icon: PackageCheck },
    { id: 'solaseed', label: 'SOLASEED', sub: 'Cek Bibit', color: 'bg-[#79A95B]/20 text-[#24543A]', icon: Sprout },
    { id: 'solasoil', label: 'SOLASOIL', sub: 'Cek Tanah', color: 'bg-[#80518D]/15 text-[#80518D]', icon: FlaskConical },
    { id: 'solacare', label: 'SOLACARE', sub: 'Cek Penyakit', color: 'bg-[#D94B45]/15 text-[#D94B45]', icon: HeartPulse },
  ];

  return (
    <div className="space-y-4">
      <GlassHomeHeader
        weather={weather}
        location={store.user.location}
        plots={monitoredCount}
        growthRecords={store.growthRecords.length}
        harvestKg={totalHarvestKg}
        harvestRecords={store.harvestRecords.length}
        onWeather={() => onOpenModule('solaclimate')}
        onPlots={() => onNavigateTab('budidaya')}
        onHarvest={() => onNavigateTab('solainsight')}
        onChat={onOpenSolaly}
      />

      {/* FR-005: Shortcut fitur utama */}
      <div className="home-shortcuts space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">
            Fitur budidaya
          </h2>
          <button
            type="button"
            onClick={() => onNavigateTab('budidaya')}
            className="text-xs font-semibold text-[#79A95B]"
          >
            Lihat semua
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {shortcuts.map((sc) => {
            const Icon = sc.icon;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => onOpenModule(sc.id)}
                className="glass-panel rounded-2xl p-3 border flex flex-col items-start gap-2 hover:border-[#24543A] transition-colors text-left"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${sc.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-[11px] text-[#1A2E22]">{sc.label}</p>
                  <p className="text-[10px] text-[#52685B]">{sc.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FR-007: Informasi atau notifikasi penting */}
      {store.settings.notificationsEnabled && (
        <div className="home-notice bg-[#E6C77A]/20 border border-[#E6C77A] rounded-2xl p-3.5 flex items-start gap-2.5">
          <Bell className="w-4 h-4 text-[#8E650D] shrink-0 mt-0.5" />
          <div className="text-xs text-[#5E450A] space-y-0.5">
            <p className="font-bold">Info Budidaya Solanaceae</p>
            <p className="text-[11px] leading-relaxed">
              {monitoredCount === 0
                ? 'Belum ada plot budidaya aktif. Mulai dari Katalog Tanaman atau hitung kapasitas lahan di SOLASPACE.'
                : `Anda memiliki ${monitoredCount} plot budidaya aktif. Lakukan pemantauan tinggi tanaman secara berkala di SOLAGROW.`}
            </p>
          </div>
        </div>
      )}

      {/* FR-006: Aktivitas budidaya terbaru */}
      <div className="home-activity glass-panel rounded-2xl p-4 border space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">
          Aktivitas Budidaya Terbaru
        </h2>
        {recentActivities.length === 0 ? (
          <p className="text-xs text-[#52685B] py-1">
            Belum ada aktivitas tercatat. Data pertumbuhan, analisis, dan panen Anda akan muncul di sini.
          </p>
        ) : (
          <div className="space-y-2">
            {recentActivities.map((act, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-[#F4F1E7]/70 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1A2E22] truncate">{act.title}</p>
                  <p className="text-[10px] text-[#52685B] truncate">{act.subtitle}</p>
                </div>
                <span className="text-[10px] text-[#52685B] shrink-0">{act.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
