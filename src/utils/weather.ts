import { WEATHER_CITIES } from '../data/diseases';
import { WeatherRecord } from '../types/solaterra';
import { generateId } from './storage';

function mapWmoCodeToIndonesian(code: number): string {
  if (code === 0) return 'Cerah';
  if (code <= 3) return 'Cerah Berawan';
  if (code <= 48) return 'Berkabut';
  if (code <= 57) return 'Gerimis';
  if (code <= 67) return 'Hujan Ringan – Sedang';
  if (code <= 77) return 'Hujan Es / Dingin';
  if (code <= 82) return 'Hujan Lebat';
  if (code >= 95) return 'Hujan Petir';
  return 'Berawan';
}

export async function fetchWeatherForCity(
  cityName: string,
  preferOfflineSimulation: boolean
): Promise<WeatherRecord> {
  const city = WEATHER_CITIES.find((c) => c.name === cityName) || WEATHER_CITIES[0];

  if (!preferOfflineSimulation && typeof navigator !== 'undefined' && navigator.onLine) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FJakarta`;
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        const current = data?.current;
        if (current && typeof current.temperature_2m === 'number') {
          return {
            weather_id: generateId('wth'),
            location: city.name,
            latitude: city.lat,
            longitude: city.lon,
            temperature: Math.round(current.temperature_2m * 10) / 10,
            humidity: Math.round(current.relative_humidity_2m ?? city.simHumidity),
            weather_condition: mapWmoCodeToIndonesian(Number(current.weather_code ?? 1)),
            weather_code: Number(current.weather_code ?? 1),
            recorded_at: new Date().toISOString(),
            data_source: 'Aktual (Open-Meteo)',
            is_live: true,
          };
        }
      }
    } catch {
      // Fallback ke simulasi lokal jika jaringan tidak tersedia
    }
  }

  return {
    weather_id: generateId('wth'),
    location: city.name,
    latitude: city.lat,
    longitude: city.lon,
    temperature: city.simTemp,
    humidity: city.simHumidity,
    weather_condition: city.simCondition,
    weather_code: 2,
    recorded_at: new Date().toISOString(),
    data_source: preferOfflineSimulation ? 'Simulasi Lokal' : 'Ilustratif',
    is_live: false,
  };
}

export function getClimateRecommendations(weather: WeatherRecord): string[] {
  const recs: string[] = [];
  if (weather.humidity >= 80) {
    recs.push('Kelembapan udara tinggi (≥80%): waspadai serangan jamur seperti Antraknosa & Phytophthora. Kurangi penyiraman sore hari pada daun.');
  } else if (weather.humidity <= 55) {
    recs.push('Kelembapan rendah: perhatikan penyiraman pagi/sore dan gunakan mulsa untuk menjaga kelembapan tanah.');
  } else {
    recs.push('Kelembapan udara berada pada rentang ideal (60–79%) untuk sebagian besar tanaman Solanaceae.');
  }

  if (weather.temperature >= 31) {
    recs.push('Suhu cukup panas (≥31°C): disarankan penyiraman teratur di pagi/sore hari serta pemantauan hama thrips & tungau.');
  } else if (weather.temperature <= 20) {
    recs.push('Suhu sejuk (≤20°C): sangat baik untuk Kentang dan Paprika; untuk Cabai/Terong dataran rendah, pastikan paparan sinar matahari penuh.');
  } else {
    recs.push('Suhu optimal untuk pertumbuhan vegetatif maupun pembungaan tanaman Solanaceae.');
  }

  if (weather.weather_condition.toLowerCase().includes('hujan')) {
    recs.push('Kondisi hujan: periksa saluran drainase bedengan agar akar tidak tergenang dan tunda pemupukan daun sementara.');
  }

  return recs;
}
