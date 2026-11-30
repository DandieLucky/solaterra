import React, { useEffect, useState } from 'react';
import { CloudSun, Droplets, MapPin, RefreshCw, Thermometer } from 'lucide-react';
import { WEATHER_CITIES } from '../../data/diseases';
import { WeatherRecord } from '../../types/solaterra';
import { fetchWeatherForCity, getClimateRecommendations } from '../../utils/weather';

interface Props {
  weather: WeatherRecord | null;
  defaultLocation: string;
  preferOfflineSimulation: boolean;
  onUpdateWeather: (w: WeatherRecord) => void;
}

export const SolaclimateView: React.FC<Props> = ({
  weather,
  defaultLocation,
  preferOfflineSimulation,
  onUpdateWeather,
}) => {
  const [selectedCity, setSelectedCity] = useState(weather?.location || defaultLocation);
  const [loading, setLoading] = useState(false);

  const loadWeather = async (city: string) => {
    setLoading(true);
    const data = await fetchWeatherForCity(city, preferOfflineSimulation);
    onUpdateWeather(data);
    setLoading(false);
  };

  useEffect(() => {
    if (!weather) {
      loadWeather(selectedCity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const recommendations = weather ? getClimateRecommendations(weather) : [];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-[#24543A]">SOLACLIMATE — Informasi Iklim</h3>
            <p className="text-xs text-[#52685B] mt-0.5">
              Pantau suhu, kelembapan, dan kondisi cuaca untuk aktivitas budidaya.
            </p>
          </div>
          <button
            type="button"
            disabled={loading}
            onClick={() => loadWeather(selectedCity)}
            className="p-2 rounded-xl bg-[#F4F1E7] text-[#24543A] hover:bg-[#79A95B]/20 disabled:opacity-50"
            title="Perbarui Cuaca"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22] flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-[#24543A]" /> Pilih Lokasi Pengamatan
          </label>
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              loadWeather(e.target.value);
            }}
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2.5 text-xs border border-[#D8D3C4]"
          >
            {WEATHER_CITIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {weather && (
          <div className="rounded-2xl bg-gradient-to-br from-[#24543A] to-[#357050] text-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/90">{weather.location}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  weather.is_live
                    ? 'bg-[#79A95B] text-white'
                    : 'bg-[#E6C77A] text-[#1A2E22]'
                }`}
              >
                {weather.data_source}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="flex items-center gap-1 text-[10px] text-white/80">
                  <Thermometer className="w-3.5 h-3.5" /> Suhu
                </div>
                <p className="text-lg font-bold mt-0.5">{weather.temperature}°C</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="flex items-center gap-1 text-[10px] text-white/80">
                  <Droplets className="w-3.5 h-3.5" /> Kelembapan
                </div>
                <p className="text-lg font-bold mt-0.5">{weather.humidity}%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-2.5">
                <div className="flex items-center gap-1 text-[10px] text-white/80">
                  <CloudSun className="w-3.5 h-3.5" /> Kondisi
                </div>
                <p className="text-xs font-bold mt-1 leading-tight">{weather.weather_condition}</p>
              </div>
            </div>

            <div className="text-[10px] text-white/75 flex items-center justify-between pt-1 border-t border-white/15">
              <span>Sumber: {weather.data_source}</span>
              <span>
                Diperbarui:{' '}
                {new Date(weather.recorded_at).toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
        )}
      </div>

      {weather && (
        <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-2.5">
          <h4 className="font-bold text-xs text-[#24543A] uppercase tracking-wider">
            Rekomendasi Aktivitas Budidaya
          </h4>
          <ul className="space-y-2">
            {recommendations.map((rec, i) => (
              <li key={i} className="text-xs text-[#1A2E22] bg-[#F4F1E7] rounded-xl p-3 leading-relaxed">
                {rec}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
