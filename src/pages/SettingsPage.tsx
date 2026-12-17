import { useApp } from '../context/AppContext';
import type { AnimationMode, EducationLevel, FontScale, ThemeMode } from '../types';

export function SettingsPage() {
  const { settings, updateSettings } = useApp();

  return (
    <div className="stack-md">
      <div className="page-header">
        <div>
          <h1 className="page-title">Pengaturan</h1>
          <p className="page-subtitle">
            Sesuaikan tampilan, kenyamanan baca, audio, dan performa untuk perangkatmu.
          </p>
        </div>
      </div>

      <section className="panel stack-md" style={{ maxWidth: 520 }}>
        <div className="field">
          <label htmlFor="setting-level">Jenjang Utama</label>
          <select
            id="setting-level"
            className="select"
            value={settings.preferredLevel}
            onChange={(e) =>
              updateSettings({ preferredLevel: e.target.value as EducationLevel })
            }
          >
            <option value="SD">SD / MI</option>
            <option value="SMP">SMP / MTs</option>
            <option value="SMA">SMA / MA</option>
            <option value="SMK">SMK / MAK</option>
            <option value="Madrasah">Madrasah</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="setting-theme">Tema Tampilan</label>
          <select
            id="setting-theme"
            className="select"
            value={settings.theme}
            onChange={(e) => updateSettings({ theme: e.target.value as ThemeMode })}
          >
            <option value="system">Ikuti Sistem</option>
            <option value="light">Terang</option>
            <option value="dark">Gelap</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="setting-font">Ukuran Teks</label>
          <select
            id="setting-font"
            className="select"
            value={settings.fontScale}
            onChange={(e) => updateSettings({ fontScale: e.target.value as FontScale })}
          >
            <option value="sm">Kecil</option>
            <option value="md">Standar</option>
            <option value="lg">Besar</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="setting-anim">Mode Animasi (Performa)</label>
          <select
            id="setting-anim"
            className="select"
            value={settings.animationMode}
            onChange={(e) =>
              updateSettings({ animationMode: e.target.value as AnimationMode })
            }
          >
            <option value="opt">Optimal (Direkomendasikan untuk RAM 3 GB)</option>
            <option value="min">Minimal (Tanpa animasi)</option>
            <option value="full">Penuh</option>
          </select>
        </div>

        <label className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <span>Efek Suara</span>
          <input
            type="checkbox"
            checked={settings.soundEnabled}
            onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
          />
        </label>

        <label className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <span>Getaran Umpan Balik</span>
          <input
            type="checkbox"
            checked={settings.vibrationEnabled}
            onChange={(e) => updateSettings({ vibrationEnabled: e.target.checked })}
          />
        </label>
      </section>
    </div>
  );
}
