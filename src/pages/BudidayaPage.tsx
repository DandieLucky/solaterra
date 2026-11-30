import React from 'react';
import {
  ArrowLeft,
  Calculator,
  CloudSun,
  FlaskConical,
  HeartPulse,
  PackageCheck,
  Sprout,
  TrendingUp,
} from 'lucide-react';
import { PLANTS_BY_ID } from '../data/plants';
import {
  BudidayaModule,
  Cultivation,
  GrowthRecord,
  HarvestRecord,
  LandCalculation,
  PlantHealthRecord,
  SeedAnalysis,
  SoilAnalysis,
  WeatherRecord,
} from '../types/solaterra';
import { SolaterraStore } from '../utils/storage';
import { SolacareView } from './modules/SolacareView';
import { SolaclimateView } from './modules/SolaclimateView';
import { SolagrowView } from './modules/SolagrowView';
import { SolaharvestView } from './modules/SolaharvestView';
import { SolaseedView } from './modules/SolaseedView';
import { SolasoilView } from './modules/SolasoilView';
import { SolaspaceView } from './modules/SolaspaceView';

interface Props {
  store: SolaterraStore;
  activeModule: BudidayaModule;
  onSelectModule: (m: BudidayaModule) => void;
  onSaveSeed: (item: SeedAnalysis) => void;
  onSaveSoil: (item: SoilAnalysis) => void;
  onAddGrowth: (rec: GrowthRecord) => void;
  onUpdateGrowth: (rec: GrowthRecord) => void;
  onDeleteGrowth: (id: string) => void;
  onSaveSpace: (calc: LandCalculation, newCultivation?: Cultivation) => void;
  onUpdateWeather: (w: WeatherRecord) => void;
  onSaveCare: (rec: PlantHealthRecord) => void;
  onAddHarvest: (rec: HarvestRecord) => void;
  onUpdateHarvest: (rec: HarvestRecord) => void;
  onDeleteHarvest: (id: string) => void;
  onGoToInsight: () => void;
}

const MODULES: Array<{
  id: BudidayaModule;
  name: string;
  title: string;
  desc: string;
  badge: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'solaseed',
    name: 'SOLASEED',
    title: 'Analisis Kualitas Bibit',
    desc: 'Evaluasi karakteristik fisik visual bibit & estimasi Grade A/B/C.',
    badge: 'Analisis',
    color: 'bg-[#79A95B]/15 text-[#24543A]',
    icon: Sprout,
  },
  {
    id: 'solasoil',
    name: 'SOLASOIL',
    title: 'Analisis Kesesuaian Tanah',
    desc: 'Cek kesesuaian pH, kelembapan, tekstur, dan hara tanah.',
    badge: 'Analisis',
    color: 'bg-[#80518D]/15 text-[#80518D]',
    icon: FlaskConical,
  },
  {
    id: 'solagrow',
    name: 'SOLAGROW',
    title: 'Monitoring Pertumbuhan',
    desc: 'Catat tinggi tanaman, tanggal tanam, dan lihat grafik tumbuh.',
    badge: 'Monitoring',
    color: 'bg-[#24543A]/12 text-[#24543A]',
    icon: TrendingUp,
  },
  {
    id: 'solaspace',
    name: 'SOLASPACE',
    title: 'Kalkulator Kapasitas Lahan',
    desc: 'Hitung luas efektif & estimasi populasi tanaman per lahan.',
    badge: 'Kalkulasi',
    color: 'bg-[#E6C77A]/35 text-[#6F520E]',
    icon: Calculator,
  },
  {
    id: 'solaclimate',
    name: 'SOLACLIMATE',
    title: 'Informasi Iklim & Cuaca',
    desc: 'Pantau suhu, kelembapan, serta rekomendasi aktivitas budidaya.',
    badge: 'Iklim',
    color: 'bg-[#79A95B]/20 text-[#24543A]',
    icon: CloudSun,
  },
  {
    id: 'solacare',
    name: 'SOLACARE',
    title: 'Analisis Kesehatan Tanaman',
    desc: 'Kenali kemungkinan penyakit/gangguan dari foto dan gejala.',
    badge: 'Kesehatan',
    color: 'bg-[#D94B45]/15 text-[#D94B45]',
    icon: HeartPulse,
  },
  {
    id: 'solaharvest',
    name: 'SOLAHARVEST',
    title: 'Pencatatan Hasil Panen',
    desc: 'Catat tanggal, berat panen (kg), dan riwayat produktivitas.',
    badge: 'Panen',
    color: 'bg-[#E6C77A]/30 text-[#24543A]',
    icon: PackageCheck,
  },
];

export const BudidayaPage: React.FC<Props> = (props) => {
  const { store, activeModule, onSelectModule } = props;

  if (activeModule !== 'hub') {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onSelectModule('hub')}
          className="flex items-center gap-1.5 text-xs font-semibold text-[#24543A]"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Pusat Budidaya
        </button>

        {activeModule === 'solaseed' && (
          <SolaseedView
            userId={store.user.user_id}
            history={store.seedAnalyses}
            geminiApiKey={store.settings.geminiApiKey}
            onSaveAnalysis={props.onSaveSeed}
          />
        )}
        {activeModule === 'solasoil' && (
          <SolasoilView
            userId={store.user.user_id}
            history={store.soilAnalyses}
            onSaveAnalysis={props.onSaveSoil}
          />
        )}
        {activeModule === 'solagrow' && (
          <SolagrowView
            cultivations={store.cultivations}
            records={store.growthRecords}
            onAddRecord={props.onAddGrowth}
            onUpdateRecord={props.onUpdateGrowth}
            onDeleteRecord={props.onDeleteGrowth}
          />
        )}
        {activeModule === 'solaspace' && (
          <SolaspaceView
            userId={store.user.user_id}
            history={store.landCalculations}
            onSaveCalculation={props.onSaveSpace}
          />
        )}
        {activeModule === 'solaclimate' && (
          <SolaclimateView
            weather={store.weatherRecord}
            defaultLocation={store.settings.defaultLocation}
            preferOfflineSimulation={store.settings.preferOfflineSimulation}
            onUpdateWeather={props.onUpdateWeather}
          />
        )}
        {activeModule === 'solacare' && (
          <SolacareView
            cultivations={store.cultivations}
            history={store.healthRecords}
            geminiApiKey={store.settings.geminiApiKey}
            onSaveRecord={props.onSaveCare}
          />
        )}
        {activeModule === 'solaharvest' && (
          <SolaharvestView
            cultivations={store.cultivations}
            records={store.harvestRecords}
            onAddRecord={props.onAddHarvest}
            onUpdateRecord={props.onUpdateHarvest}
            onDeleteRecord={props.onDeleteHarvest}
            onGoToInsight={props.onGoToInsight}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-extrabold text-[#24543A]">Pusat Budidaya</h1>
        <p className="text-xs text-[#52685B]">
          Kelola seluruh tahapan budidaya Solanaceae dari bibit hingga panen.
        </p>
      </div>

      {/* Daftar Plot Budidaya Aktif (FR-026 & FR-027) */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#24543A]">
            Plot Budidaya Terhubung ({store.cultivations.length})
          </h2>
          <button
            type="button"
            onClick={() => onSelectModule('solaspace')}
            className="text-[11px] font-semibold text-[#79A95B]"
          >
            + Buat dari SOLASPACE
          </button>
        </div>
        {store.cultivations.length === 0 ? (
          <p className="text-xs text-[#52685B]">
            Belum ada plot budidaya. Hitung kapasitas lahan di <strong>SOLASPACE</strong> lalu pilih "Jadikan Budidaya" untuk menghubungkan data pertumbuhan & panen.
          </p>
        ) : (
          <div className="space-y-2">
            {store.cultivations.map((c) => (
              <div
                key={c.cultivation_id}
                className="p-3 rounded-xl bg-[#F4F1E7]/80 flex items-center justify-between gap-2"
              >
                <div>
                  <p className="text-xs font-bold text-[#1A2E22]">{c.plot_name}</p>
                  <p className="text-[10px] text-[#52685B]">
                    {PLANTS_BY_ID[c.plant_id].plant_name} • {c.land_area} m²
                    {c.estimated_plants ? ` • ±${c.estimated_plants} tanaman` : ''}
                  </p>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#79A95B]/20 text-[#24543A] text-[10px] font-bold">
                  {c.cultivation_status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 7 Modul Budidaya (FR-019..025) */}
      <div className="space-y-2.5">
        {MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectModule(m.id)}
              className="w-full bg-white rounded-2xl p-3.5 border border-[#E2DDD0] hover:border-[#24543A] transition-colors flex items-center gap-3.5 text-left"
            >
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${m.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-xs text-[#24543A]">{m.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F4F1E7] text-[#52685B] font-medium">
                    {m.badge}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#1A2E22] mt-0.5">{m.title}</p>
                <p className="text-[11px] text-[#52685B] mt-0.5">{m.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
