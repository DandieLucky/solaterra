import { useEffect, useState } from 'react';
import { Bot } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { SolalyDrawer } from './components/SolalyDrawer';
import { BerandaPage } from './pages/BerandaPage';
import { BudidayaPage } from './pages/BudidayaPage';
import { ProfilPage } from './pages/ProfilPage';
import { SolainsightPage } from './pages/SolainsightPage';
import { TanamanPage } from './pages/TanamanPage';
import { BudidayaModule, MainTab } from './types/solaterra';
import { generateSolalyReply } from './utils/solalyEngine';
import {
  clearStore,
  generateId,
  loadStore,
  saveStore,
  SolaterraStore,
} from './utils/storage';
import { fetchWeatherForCity } from './utils/weather';

export function App() {
  const [store, setStore] = useState<SolaterraStore>(() => loadStore());
  const [activeTab, setActiveTab] = useState<MainTab>('beranda');
  const [activeModule, setActiveModule] = useState<BudidayaModule>('hub');
  const [solalyOpen, setSolalyOpen] = useState(false);

  // Persistensi otomatis ke localStorage setiap kali store berubah
  useEffect(() => {
    saveStore(store);
  }, [store]);

  // Muat cuaca awal jika belum ada di sesi ini
  useEffect(() => {
    if (!store.weatherRecord) {
      fetchWeatherForCity(
        store.settings.defaultLocation,
        store.settings.preferOfflineSimulation
      ).then((w) => {
        setStore((prev) => ({ ...prev, weatherRecord: w }));
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openBudidayaModule = (mod: BudidayaModule) => {
    setActiveTab('budidaya');
    setActiveModule(mod);
  };

  const handleSendSolalyMessage = async (msg: string) => {
    const reply = await generateSolalyReply(msg, store);
    setStore((prev) => ({
      ...prev,
      aiConversations: [
        ...prev.aiConversations,
        {
          conversation_id: generateId('ai'),
          user_id: prev.user.user_id,
          message: msg,
          response: reply.text,
          source_mode: reply.mode,
          created_at: new Date().toISOString(),
        },
      ],
    }));
  };

  return (
    <div className="glass-app min-h-screen flex justify-center" data-tab={activeTab}>
      {/* Mobile-first App Frame */}
      <div className="w-full max-w-[480px] min-h-screen bg-[#F4F1E7] relative shadow-xl flex flex-col">
        {/* Main Scrollable Content */}
        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'beranda' && (
            <BerandaPage
              store={store}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                if (tab === 'budidaya') setActiveModule('hub');
              }}
              onOpenModule={openBudidayaModule}
              onOpenSolaly={() => setSolalyOpen(true)}
            />
          )}

          {activeTab === 'tanaman' && (
            <TanamanPage onStartModuleWithPlant={openBudidayaModule} />
          )}

          {activeTab === 'budidaya' && (
            <BudidayaPage
              store={store}
              activeModule={activeModule}
              onSelectModule={setActiveModule}
              onSaveSeed={(item) =>
                setStore((prev) => ({
                  ...prev,
                  seedAnalyses: [item, ...prev.seedAnalyses],
                }))
              }
              onSaveSoil={(item) =>
                setStore((prev) => ({
                  ...prev,
                  soilAnalyses: [item, ...prev.soilAnalyses],
                }))
              }
              onAddGrowth={(rec) =>
                setStore((prev) => ({
                  ...prev,
                  growthRecords: [...prev.growthRecords, rec],
                }))
              }
              onUpdateGrowth={(rec) =>
                setStore((prev) => ({
                  ...prev,
                  growthRecords: prev.growthRecords.map((g) =>
                    g.growth_id === rec.growth_id ? rec : g
                  ),
                }))
              }
              onDeleteGrowth={(id) =>
                setStore((prev) => ({
                  ...prev,
                  growthRecords: prev.growthRecords.filter((g) => g.growth_id !== id),
                }))
              }
              onSaveSpace={(calc, newCultivation) =>
                setStore((prev) => ({
                  ...prev,
                  landCalculations: [calc, ...prev.landCalculations],
                  cultivations: newCultivation
                    ? [newCultivation, ...prev.cultivations]
                    : prev.cultivations,
                }))
              }
              onUpdateWeather={(w) =>
                setStore((prev) => ({ ...prev, weatherRecord: w }))
              }
              onSaveCare={(rec) =>
                setStore((prev) => ({
                  ...prev,
                  healthRecords: [rec, ...prev.healthRecords],
                }))
              }
              onAddHarvest={(rec) =>
                setStore((prev) => ({
                  ...prev,
                  harvestRecords: [...prev.harvestRecords, rec],
                }))
              }
              onUpdateHarvest={(rec) =>
                setStore((prev) => ({
                  ...prev,
                  harvestRecords: prev.harvestRecords.map((h) =>
                    h.harvest_id === rec.harvest_id ? rec : h
                  ),
                }))
              }
              onDeleteHarvest={(id) =>
                setStore((prev) => ({
                  ...prev,
                  harvestRecords: prev.harvestRecords.filter((h) => h.harvest_id !== id),
                }))
              }
              onGoToInsight={() => setActiveTab('solainsight')}
            />
          )}

          {activeTab === 'solainsight' && <SolainsightPage store={store} />}

          {activeTab === 'profil' && (
            <ProfilPage
              user={store.user}
              settings={store.settings}
              onSaveProfile={(user, settings) =>
                setStore((prev) => ({ ...prev, user, settings }))
              }
              onResetData={() => setStore(clearStore())}
            />
          )}
        </main>

        {/* Floating Chat Button SOLALY (7.4) */}
        <button
          type="button"
          onClick={() => setSolalyOpen(true)}
          aria-label="Buka Asisten AI SOLALY"
          className="solaly-floating fixed bottom-20 right-[max(1rem,calc(50%-224px))] z-20 flex items-center gap-2 bg-[#24543A] text-white px-4 py-3 rounded-full shadow-lg border-2 border-[#E6C77A] hover:bg-[#1C422D] transition-transform active:scale-95"
        >
          <Bot className="w-5 h-5 text-[#E6C77A]" />
          <span className="text-xs font-bold">SOLALY</span>
        </button>

        {/* Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            if (tab === 'budidaya') setActiveModule('hub');
          }}
        />

        {/* SOLALY AI Drawer */}
        <SolalyDrawer
          isOpen={solalyOpen}
          onClose={() => setSolalyOpen(false)}
          conversations={store.aiConversations}
          onSendMessage={handleSendSolalyMessage}
          onClearHistory={() =>
            setStore((prev) => ({ ...prev, aiConversations: [] }))
          }
        />
      </div>
    </div>
  );
}

export default App;
