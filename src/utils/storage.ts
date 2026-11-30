import {
  AIConversation,
  AppSettings,
  Cultivation,
  GrowthRecord,
  HarvestRecord,
  LandCalculation,
  PlantHealthRecord,
  SeedAnalysis,
  SoilAnalysis,
  UserProfile,
  WeatherRecord,
} from '../types/solaterra';

export interface SolaterraStore {
  user: UserProfile;
  cultivations: Cultivation[];
  growthRecords: GrowthRecord[];
  landCalculations: LandCalculation[];
  harvestRecords: HarvestRecord[];
  weatherRecord: WeatherRecord | null;
  seedAnalyses: SeedAnalysis[];
  soilAnalyses: SoilAnalysis[];
  healthRecords: PlantHealthRecord[];
  aiConversations: AIConversation[];
  settings: AppSettings;
}

const STORAGE_KEY = 'solaterra_store_v1_1';

export function generateId(prefix = 'id'): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function createInitialStore(): SolaterraStore {
  const now = new Date().toISOString();
  return {
    user: {
      user_id: 'usr_solaterra_01',
      name: 'Petani Solaterra',
      email: 'petani@solaterra.id',
      role: 'Petani',
      location: 'Bandung, Jawa Barat',
      created_at: now,
    },
    cultivations: [],
    growthRecords: [],
    landCalculations: [],
    harvestRecords: [],
    weatherRecord: null,
    seedAnalyses: [],
    soilAnalyses: [],
    healthRecords: [],
    aiConversations: [],
    settings: {
      defaultLocation: 'Bandung, Jawa Barat',
      preferOfflineSimulation: false,
      geminiApiKey: '',
      notificationsEnabled: true,
    },
  };
}

export function loadStore(): SolaterraStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStore();
    const parsed = JSON.parse(raw) as Partial<SolaterraStore>;
    const base = createInitialStore();
    return {
      ...base,
      ...parsed,
      user: { ...base.user, ...(parsed.user || {}) },
      settings: { ...base.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return createInitialStore();
  }
}

export function saveStore(store: SolaterraStore): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Abaikan jika storage penuh (mis. foto terlalu besar)
  }
}

export function clearStore(): SolaterraStore {
  const fresh = createInitialStore();
  saveStore(fresh);
  return fresh;
}
