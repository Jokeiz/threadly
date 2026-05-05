import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Scene from './components/Scene';
import Controls from './components/Controls';
import {
  colors,
  fonts,
  presetTexts,
  symbols,
  backgrounds,
  views,
} from './data/presets';

const DEFAULTS = {
  color: '#0e1320',
  text: 'THREADLY',
  font: 'display',
  symbol: 'star',
};

const SAVED_KEY = 'threadly.saved.v1';

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function randomParams() {
  return {
    color: pick(colors).hex,
    text: pick(presetTexts),
    font: pick(fonts).id,
    symbol: pick(symbols).id,
  };
}

export default function App() {
  const [params, setParams] = useState(DEFAULTS);
  const [autoRotate, setAutoRotate] = useState(true);
  const [view, setView] = useState('front');
  const [backgroundId, setBackgroundId] = useState('ink');
  const [saved, setSaved] = useState([]);
  const exporterRef = useRef(null);

  // Load saved designs from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  const persist = useCallback((next) => {
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  const setParam = useCallback((key, value) => {
    setParams((p) => ({ ...p, [key]: value }));
  }, []);

  const onRandomize = useCallback(() => setParams(randomParams()), []);
  const onReset = useCallback(() => setParams(DEFAULTS), []);
  const onExport = useCallback(async () => {
    if (exporterRef.current) await exporterRef.current.exportPng();
  }, []);

  const onSave = useCallback(() => {
    const entry = {
      id: `d_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
      ...params,
      background: backgrounds.find((b) => b.id === backgroundId)?.color || '#06070b',
      backgroundId,
    };
    persist([entry, ...saved].slice(0, 20));
  }, [params, backgroundId, saved, persist]);

  const onLoad = useCallback((d) => {
    setParams({
      color: d.color,
      text: d.text,
      font: d.font || 'display',
      symbol: d.symbol,
    });
    if (d.backgroundId) setBackgroundId(d.backgroundId);
  }, []);

  const onDeleteSaved = useCallback((id) => {
    persist(saved.filter((d) => d.id !== id));
  }, [saved, persist]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      if (['input', 'textarea'].includes(tag)) return;
      if (e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      if (k === 'r') onRandomize();
      else if (k === 'e') onExport();
      else if (k === 'd') onReset();
      else if (k === 's') onSave();
      else if (k === '1') { setAutoRotate(false); setView('front'); }
      else if (k === '2') { setAutoRotate(false); setView('left'); }
      else if (k === '3') { setAutoRotate(false); setView('back'); }
      else if (k === '4') { setAutoRotate(false); setView('right'); }
      else if (e.key === ' ') {
        e.preventDefault();
        setAutoRotate((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onRandomize, onExport, onReset, onSave]);

  useEffect(() => {
    /* eslint-disable no-console */
    console.log(
      '%cThreadly · by Shlok',
      'font-family: "Space Grotesk", sans-serif; font-size: 22px; color: #7df9d4;'
    );
    console.log(
      '%cR random · E export · S save · D reset · 1-4 views · Space pause',
      'color: #cdd5e1; font-style: italic;'
    );
  }, []);

  const viewRotation = useMemo(
    () => views.find((v) => v.id === view)?.rotation || 0,
    [view]
  );
  const backgroundColor = useMemo(
    () => backgrounds.find((b) => b.id === backgroundId)?.color || '#06070b',
    [backgroundId]
  );

  return (
    <div className="relative w-full h-full">
      <Scene
        params={params}
        exporterRef={exporterRef}
        autoRotate={autoRotate}
        viewRotation={viewRotation}
        background={backgroundColor}
      />
      <Controls
        params={params}
        setParam={setParam}
        onRandomize={onRandomize}
        onReset={onReset}
        onExport={onExport}
        autoRotate={autoRotate}
        setAutoRotate={setAutoRotate}
        view={view}
        setView={setView}
        background={backgroundId}
        setBackground={setBackgroundId}
        saved={saved}
        onSave={onSave}
        onLoad={onLoad}
        onDeleteSaved={onDeleteSaved}
      />

      {/* Bottom-left hint */}
      <div className="fixed bottom-5 left-5 z-10 hidden md:flex flex-col gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-450 pointer-events-none">
        <div className="flex items-center gap-2 text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span>Drag the shirt · Scroll to zoom</span>
        </div>
        <div className="text-slate-450/60">
          1·2·3·4 → views &nbsp; R · randomize &nbsp; S · save &nbsp; E · export
        </div>
      </div>
    </div>
  );
}
