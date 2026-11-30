import React, { useState } from 'react';
import { CheckCircle2, KeyRound, Settings, ShieldCheck, Trash2, User } from 'lucide-react';
import { WEATHER_CITIES } from '../data/diseases';
import { AppSettings, UserProfile } from '../types/solaterra';

interface Props {
  user: UserProfile;
  settings: AppSettings;
  onSaveProfile: (user: UserProfile, settings: AppSettings) => void;
  onResetData: () => void;
}

export const ProfilPage: React.FC<Props> = ({
  user,
  settings,
  onSaveProfile,
  onResetData,
}) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState<UserProfile['role']>(user.role);
  const [location, setLocation] = useState(user.location);
  const [preferOffline, setPreferOffline] = useState(settings.preferOfflineSimulation);
  const [notificationsEnabled, setNotificationsEnabled] = useState(settings.notificationsEnabled);
  const [geminiApiKey, setGeminiApiKey] = useState(settings.geminiApiKey);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(
      {
        ...user,
        name: name.trim() || 'Petani Solaterra',
        email: email.trim() || 'petani@solaterra.id',
        role,
        location,
      },
      {
        ...settings,
        defaultLocation: location,
        preferOfflineSimulation: preferOffline,
        notificationsEnabled,
        geminiApiKey: geminiApiKey.trim(),
      }
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-extrabold text-[#24543A]">Profil Pengguna</h1>
        <p className="text-xs text-[#52685B]">Kelola informasi akun dan pengaturan aplikasi SOLATERRA.</p>
      </div>

      {/* Ringkasan Profil (FR-105) */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] flex items-center gap-3.5">
        <div className="w-14 h-14 rounded-2xl bg-[#24543A] text-white flex items-center justify-center shrink-0">
          <User className="w-7 h-7 text-[#E6C77A]" />
        </div>
        <div className="min-w-0">
          <h2 className="font-bold text-base text-[#1A2E22] truncate">{user.name}</h2>
          <p className="text-xs text-[#52685B] truncate">{user.email}</p>
          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#79A95B]/20 text-[#24543A] text-[10px] font-bold">
            {user.role} • {user.location}
          </span>
        </div>
      </div>

      {/* Form Ubah Profil & Pengaturan (FR-106..109) */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#24543A] flex items-center gap-1.5">
          <Settings className="w-4 h-4" /> Informasi Profil & Pengaturan
        </h3>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Nama Pengguna</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-[#1A2E22]">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Peran</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserProfile['role'])}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            >
              <option value="Petani">Petani</option>
              <option value="Pembudidaya">Pembudidaya</option>
              <option value="Pelajar/Mahasiswa">Pelajar/Mahasiswa</option>
              <option value="Penghobi">Penghobi</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#1A2E22]">Lokasi Default</label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
            >
              {WEATHER_CITIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="pt-2 border-t border-[#F4F1E7] space-y-2.5">
          <label className="flex items-center justify-between text-xs text-[#1A2E22]">
            <span>Tampilkan Notifikasi Info Budidaya</span>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="accent-[#24543A] w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between text-xs text-[#1A2E22]">
            <span>Mode Simulasi Iklim Offline</span>
            <input
              type="checkbox"
              checked={preferOffline}
              onChange={(e) => setPreferOffline(e.target.checked)}
              className="accent-[#24543A] w-4 h-4"
            />
          </label>
        </div>

        {/* Opsional Gemini API Key (disimpan hanya di perangkat pengguna, tidak pernah hardcoded) */}
        <div className="pt-2 border-t border-[#F4F1E7] space-y-1.5">
          <label className="text-xs font-semibold text-[#1A2E22] flex items-center gap-1.5">
            <KeyRound className="w-3.5 h-3.5 text-[#80518D]" /> Gemini API Key (Opsional untuk SOLALY Online)
          </label>
          <input
            type="password"
            value={geminiApiKey}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            placeholder="Kosongkan untuk menggunakan Asisten Lokal SOLALY"
            className="w-full rounded-xl bg-[#F4F1E7] px-3 py-2 text-xs border border-[#D8D3C4]"
          />
          <p className="text-[10px] text-[#52685B] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#79A95B]" /> Disimpan lokal di perangkat Anda, tidak dikirim selain ke API Google Gemini jika diisi.
          </p>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#24543A] text-white font-semibold text-xs flex items-center justify-center gap-1.5"
        >
          {savedNotice ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#E6C77A]" /> Perubahan Berhasil Disimpan
            </>
          ) : (
            'Simpan Perubahan'
          )}
        </button>
      </form>

      {/* Reset Data Lokal & Versi Aplikasi (FR-110) */}
      <div className="bg-white rounded-2xl p-4 border border-[#E2DDD0] space-y-3">
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Hapus seluruh catatan budidaya, pertumbuhan, panen, dan analisis lokal?')) {
              onResetData();
            }
          }}
          className="w-full py-2.5 rounded-xl border border-[#D94B45]/40 text-[#D94B45] font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-[#D94B45]/5"
        >
          <Trash2 className="w-4 h-4" /> Reset Data Lokal
        </button>

        <div className="text-center pt-1 text-[11px] text-[#52685B]">
          <p className="font-bold text-[#24543A]">SOLATERRA v1.1</p>
          <p>Smart Agriculture Management Platform for Solanaceae Plants</p>
        </div>
      </div>
    </div>
  );
};
