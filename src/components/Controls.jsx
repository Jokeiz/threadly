import { useState } from 'react';
import {
  colors,
  fonts,
  presetTexts,
  symbols,
  backgrounds,
  views,
} from '../data/presets';

export default function Controls({
  params,
  setParam,
  onRandomize,
  onReset,
  onExport,
  autoRotate,
  setAutoRotate,
  view,
  setView,
  background,
  setBackground,
  saved,
  onSave,
  onLoad,
  onDeleteSaved,
}) {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState('design'); // 'design' | 'saved'
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try { await onExport(); } finally { setExporting(false); }
  };

  return (
    <>
      {/* Toggle button — always visible on mobile */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed top-5 right-5 z-50 glass rounded-full p-3 border border-white/15 hover:border-accent/40 transition-colors lg:hidden"
        aria-label="Toggle controls"
        style={{ pointerEvents: 'auto' }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-150">
          {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
        </svg>
      </button>

      <aside
        className={`fixed z-40 right-0 top-0 h-full w-full sm:w-96 lg:w-[420px] bg-ink-950/92 backdrop-blur-xl border-l border-white/8 transition-transform duration-500 ease-out overflow-hidden ${
          open ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="h-full flex flex-col p-6 sm:p-7">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-lg bg-accent/10 border border-accent/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7df9d4" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M8 6 L12 4 L16 6 L19 9 L18 12 L15 10 L15 21 L9 21 L9 10 L6 12 L5 9 Z" />
              </svg>
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg text-slate-150">Threadly</div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-450">
                Design your shirt · 3D
              </div>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center gap-1 mb-5 p-1 rounded-xl bg-white/[0.03] border border-white/5">
            <TabButton active={tab === 'design'} onClick={() => setTab('design')}>
              Design
            </TabButton>
            <TabButton active={tab === 'saved'} onClick={() => setTab('saved')}>
              My designs <span className="ml-1 opacity-60">({saved.length})</span>
            </TabButton>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-6">
            {tab === 'design' && (
              <>
                {/* Views */}
                <Section title="View">
                  <div className="grid grid-cols-4 gap-2">
                    {views.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setAutoRotate(false);
                          setView(v.id);
                        }}
                        className={`px-2.5 py-2 rounded-lg border text-[11px] font-mono uppercase tracking-widest transition-colors ${
                          view === v.id && !autoRotate
                            ? 'border-accent bg-accent/5 text-accent'
                            : 'border-white/10 text-slate-250 hover:border-white/30'
                        }`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                </Section>

                {/* Color */}
                <Section title="Fabric color">
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setParam('color', c.hex)}
                        className={`aspect-square rounded-lg border transition-all ${
                          params.color === c.hex
                            ? 'border-accent ring-2 ring-accent/30'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                        style={{ background: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </Section>

                {/* Custom text */}
                <Section title="Chest text">
                  <input
                    type="text"
                    maxLength={24}
                    value={params.text}
                    onChange={(e) => setParam('text', e.target.value)}
                    placeholder="Type something…"
                    className="w-full bg-ink-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-150 placeholder:text-slate-450 focus:outline-none focus:border-accent/60 transition-colors text-sm"
                  />
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {presetTexts.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setParam('text', t)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest transition-colors ${
                          params.text === t
                            ? 'bg-accent text-ink-950'
                            : 'border border-white/10 text-slate-250 hover:border-accent/40'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Section>

                {/* Symbol */}
                <Section title="Symbol above text">
                  <div className="grid grid-cols-5 gap-2">
                    {symbols.map((sym) => (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => setParam('symbol', sym.id)}
                        className={`aspect-square rounded-lg border flex items-center justify-center transition-colors ${
                          params.symbol === sym.id
                            ? 'border-accent bg-accent/5'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        {sym.svg ? (
                          <svg width="22" height="22" viewBox="0 0 100 100">
                            <path d={sym.svg} fill={params.symbol === sym.id ? '#7df9d4' : '#a3adbf'} />
                          </svg>
                        ) : (
                          <span className="font-mono text-[9px] text-slate-450">NONE</span>
                        )}
                      </button>
                    ))}
                  </div>
                </Section>

                {/* Background */}
                <Section title="Background">
                  <div className="grid grid-cols-4 gap-2">
                    {backgrounds.map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => setBackground(bg.id)}
                        className={`relative aspect-[4/5] rounded-lg overflow-hidden border transition-all ${
                          background === bg.id
                            ? 'border-accent ring-2 ring-accent/30'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="absolute inset-0" style={{ background: bg.color }} />
                        <div className="absolute bottom-1 left-1 right-1 font-mono text-[9px] tracking-widest uppercase text-white/70 text-center">
                          {bg.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </Section>

                {/* Auto-rotate toggle */}
                <Section title="Display">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-slate-250">Auto-rotate</span>
                    <input
                      type="checkbox"
                      checked={autoRotate}
                      onChange={(e) => setAutoRotate(e.target.checked)}
                      className="accent-accent w-4 h-4 cursor-pointer"
                    />
                  </label>
                  <p className="text-[11px] text-slate-450 mt-2">
                    Drag the shirt to rotate manually. Scroll to zoom.
                  </p>
                </Section>
              </>
            )}

            {tab === 'saved' && (
              <SavedDesigns saved={saved} onLoad={onLoad} onDelete={onDeleteSaved} />
            )}
          </div>

          {/* Actions */}
          <div className="pt-5 mt-5 border-t border-white/5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onSave}
              className="px-3 py-3 rounded-xl border border-accent/30 bg-accent/[0.04] text-accent text-xs font-mono uppercase tracking-widest hover:bg-accent/10 transition-all"
            >
              ＋ Save design
            </button>
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              className="px-3 py-3 rounded-xl bg-accent text-ink-950 text-xs font-mono uppercase tracking-widest font-medium hover:bg-accent-glow transition-all disabled:opacity-60"
            >
              {exporting ? '…' : '⬇ Export PNG'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              type="button"
              onClick={onRandomize}
              className="px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-slate-150 text-xs font-mono uppercase tracking-widest hover:border-white/30 transition-all"
            >
              Random
            </button>
            <button
              type="button"
              onClick={onReset}
              className="px-3 py-2.5 rounded-xl border border-white/10 bg-white/[0.02] text-slate-150 text-xs font-mono uppercase tracking-widest hover:border-white/30 transition-all"
            >
              Reset
            </button>
          </div>

          {/* Credit */}
          <div className="mt-5 flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-slate-450">
            <a
              href="https://github.com/Jokeiz"
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent transition-colors"
            >
              By Shlok · <span className="text-accent">@Jokeiz</span>
            </a>
            <span>v2.0</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function Section({ title, children }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent/70 mb-3">
        {title}
      </div>
      {children}
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 px-3 py-2 rounded-lg text-[11px] font-mono uppercase tracking-widest transition-all ${
        active
          ? 'bg-accent/10 text-accent'
          : 'text-slate-450 hover:text-slate-250'
      }`}
    >
      {children}
    </button>
  );
}

function SavedDesigns({ saved, onLoad, onDelete }) {
  if (!saved.length) {
    return (
      <div className="text-center py-12 px-4">
        <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-450 mb-3">
          ◆ Empty
        </div>
        <p className="text-slate-350 text-sm leading-relaxed">
          You haven&apos;t saved any designs yet. Hit{' '}
          <span className="text-accent">＋ Save design</span> to start a collection.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {saved.map((d) => (
        <div
          key={d.id}
          className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-accent/40 transition-colors"
        >
          <button
            type="button"
            onClick={() => onLoad(d)}
            className="block w-full aspect-[4/5] relative"
          >
            <div
              className="absolute inset-0 flex items-end justify-center p-3"
              style={{ background: d.background }}
            >
              <div
                className="w-full aspect-[3/4] rounded-md flex items-center justify-center text-center text-[10px] font-mono"
                style={{ background: d.color, color: getInk(d.color) }}
              >
                {d.text || '—'}
              </div>
            </div>
            <span className="absolute top-2 left-2 font-mono text-[9px] tracking-widest uppercase text-white/60">
              ◆ {new Date(d.createdAt).toLocaleDateString()}
            </span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onDelete(d.id); }}
            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-ink-950/70 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:border-red-400/50 hover:text-red-400 transition-all text-[10px] text-slate-250"
            aria-label="Delete"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function getInk(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? '#0a0c12' : '#f5efe2';
}
