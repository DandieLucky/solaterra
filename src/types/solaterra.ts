export type PlantId = 'cabai' | 'tomat' | 'terong' | 'kentang' | 'paprika';

export interface Plant {
  plant_id: PlantId;
  plant_name: string;
  scientific_name: string;
  category: string;
  accent_color: string;
  description: string;
  characteristics: string[];
  light_needs: string;
  water_needs: string;
  environment_conditions: {
    temp_min: number;
    temp_max: number;
    humidity_min: number;
    humidity_max: number;
    ph_min: number;
    ph_max: number;
    altitude: string;
    soil_texture: string[];
  };
  fertilization: string;
  care_information: string[];
  potential_disorders: string[];
  default_spacing: {
    between_rows_cm: number;
    within_row_cm: number;
  };
  harvest_days: string;
}

export interface UserProfile {
  user_id: string;
  name: string;
  email: string;
  role: 'Petani' | 'Pembudidaya' | 'Pelajar/Mahasiswa' | 'Penghobi';
  location: string;
  created_at: string;
}

export interface Cultivation {
  cultivation_id: string;
  user_id: string;
  plant_id: PlantId;
  plot_name: string;
  planting_date: string;
  land_area: number; // m²
  estimated_plants?: number;
  cultivation_status: 'Aktif' | 'Panen' | 'Selesai';
  created_at: string;
}

export interface GrowthRecord {
  growth_id: string;
  cultivation_id: string;
  plant_id: PlantId;
  planting_date: string;
  measurement_date: string;
  plant_height: number; // cm
  notes: string;
}

export interface LandCalculation {
  calculation_id: string;
  user_id: string;
  plant_id: PlantId;
  land_length: number; // m
  land_width: number; // m
  access_path_percent: number; // %
  between_rows_cm: number;
  within_row_cm: number;
  effective_area: number; // m²
  estimated_capacity: number;
  linked_cultivation_id?: string;
  created_at: string;
}

export interface HarvestRecord {
  harvest_id: string;
  cultivation_id?: string;
  plant_id: PlantId;
  harvest_date: string;
  harvest_weight: number; // kg
  notes: string;
}

export type WeatherDataSource = 'Aktual (Open-Meteo)' | 'Simulasi Lokal' | 'Ilustratif';

export interface WeatherRecord {
  weather_id: string;
  location: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  weather_condition: string;
  weather_code: number;
  recorded_at: string;
  data_source: WeatherDataSource;
  is_live: boolean;
}

export type SeedGrade = 'Grade A' | 'Grade B' | 'Grade C';

export interface SeedAnalysis {
  seed_analysis_id: string;
  user_id: string;
  plant_id: PlantId;
  image_url: string;
  seed_grade: SeedGrade;
  analysis_basis: string[];
  analysis_result: string;
  recommendation: string;
  analysis_mode: 'Analisis AI' | 'Estimasi Visual Lokal';
  analysis_date: string;
}

export interface SoilAnalysis {
  soil_analysis_id: string;
  user_id: string;
  plant_id: PlantId;
  soil_ph?: number;
  soil_moisture?: number;
  soil_texture: string;
  nutrient_information: string;
  suitability_level: 'Sangat Sesuai' | 'Cukup Sesuai' | 'Kurang Sesuai';
  suitability_score: number;
  supporting_factors: string[];
  limiting_factors: string[];
  recommendation: string;
  has_incomplete_data: boolean;
  analysis_date: string;
}

export interface PlantHealthRecord {
  health_record_id: string;
  cultivation_id?: string;
  plant_id: PlantId;
  image_url?: string;
  symptoms: string[];
  additional_notes: string;
  possible_disease: string;
  related_symptoms: string[];
  possible_causes: string[];
  confidence_score: number; // 0-100
  treatment_recommendation: string[];
  analysis_mode: 'Analisis AI' | 'Identifikasi Gejala Lokal';
  recorded_at: string;
}

export interface AIConversation {
  conversation_id: string;
  user_id: string;
  message: string;
  response: string;
  source_mode: 'Gemini AI' | 'Asisten Lokal SOLALY';
  created_at: string;
}

export interface AppSettings {
  defaultLocation: string;
  preferOfflineSimulation: boolean;
  geminiApiKey: string;
  notificationsEnabled: boolean;
}

export type MainTab = 'beranda' | 'tanaman' | 'budidaya' | 'solainsight' | 'profil';
export type BudidayaModule =
  | 'hub'
  | 'solaseed'
  | 'solasoil'
  | 'solagrow'
  | 'solaspace'
  | 'solaclimate'
  | 'solacare'
  | 'solaharvest';
