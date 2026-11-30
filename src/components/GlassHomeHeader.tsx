import { ArrowUpRight, Bot, CloudSun, Droplets, Leaf, MapPin, Sprout, Wheat } from 'lucide-react';
import { WeatherRecord } from '../types/solaterra';

interface Props {
  weather: WeatherRecord | null;
  location: string;
  plots: number;
  growthRecords: number;
  harvestKg: number;
  harvestRecords: number;
  onWeather: () => void;
  onPlots: () => void;
  onHarvest: () => void;
  onChat: () => void;
}

export function GlassHomeHeader(props: Props) {
  const { weather } = props;
  return (
    <>
      <header className="glass-mast">
        <div className="glass-brand"><span><Leaf size={22} /></span><h1>SOLATERRA</h1></div>
        <button className="glass-chat" onClick={props.onChat}><Bot size={16} /> Tanya SOLALY</button>
      </header>

      <button className="glass-weather" onClick={props.onWeather} aria-label="Buka SOLACLIMATE untuk detail cuaca">
        <span className="glass-foliage" aria-hidden="true">
          <i className="glass-leaf rear" /><i className="glass-leaf middle" /><i className="glass-leaf front" />
          <i className="glass-dew" />
        </span>
        <span className="glass-weather-content">
          <span className="glass-location"><MapPin size={15} />{weather?.location || props.location}</span>
          <span className={weather ? 'glass-temp' : 'glass-weather-title'}>{weather ? <>{weather.temperature}<small>°C</small></> : 'Cuaca lahan'}</span>
          <span className="glass-condition"><CloudSun size={18} />{weather?.weather_condition || 'Buka informasi cuaca'}</span>
        </span>
        <span className="glass-weather-strip">
          <span>{weather && <><Droplets size={14} /> {weather.humidity}% <span>kelembapan</span></>}</span>
          <span className="glass-source">{weather?.data_source || 'SOLACLIMATE'}<ArrowUpRight size={14} /></span>
        </span>
      </button>

      <div className="glass-stats">
        <button onClick={props.onPlots}><span className="glass-stat-label"><Sprout size={16} /> Plot aktif</span><strong>{props.plots} <small>plot</small></strong><span className="glass-stat-note">{props.growthRecords} catatan tumbuh</span></button>
        <button onClick={props.onHarvest}><span className="glass-stat-label"><Wheat size={16} /> Total panen</span><strong>{props.harvestKg.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} <small>kg</small></strong><span className="glass-stat-note">{props.harvestRecords} catatan panen</span></button>
      </div>
    </>
  );
}
