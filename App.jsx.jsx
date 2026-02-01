import { useState, useEffect, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from "recharts";

// ─── STYLES ───────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Nunito:wght@300;400;600;700&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg: #fdf8f0;
    --card: #ffffff;
    --accent-pink: #f4a7b9;
    --accent-blue: #a8d8ea;
    --accent-mint: #b5e8d5;
    --accent-peach: #ffcba4;
    --accent-lavender: #c9b8e8;
    --accent-indigo: #9fa8da;
    --text-primary: #4a3f5f;
    --text-secondary: #8a7fa0;
    --border: #ede8f0;
    --shadow: 0 2px 24px rgba(74,63,95,0.06);
    --shadow-hover: 0 6px 32px rgba(74,63,95,0.12);
  }
  body {
    font-family: 'Nunito', sans-serif;
    background: var(--bg);
    color: var(--text-primary);
    min-height: 100vh;
    overflow-x: hidden;
  }
  .app-container {
    max-width: 480px; margin: 0 auto;
    min-height: 100vh; display: flex;
    flex-direction: column; background: var(--bg);
  }

  /* ─── HEADER ─── */
  .app-header {
    padding: 24px 20px 16px;
    position: relative; overflow: hidden;
    box-shadow: var(--shadow);
  }
  .header-top {
    display: flex; justify-content: space-between;
    align-items: center; position: relative; z-index: 1;
  }
  .header-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px; font-weight: 700; color: var(--text-primary);
  }
  .header-title span { color: var(--accent-pink); }
  .header-actions { display: flex; gap: 8px; }
  .icon-btn {
    background: rgba(255,255,255,0.55); border: none;
    width: 36px; height: 36px; border-radius: 50%;
    cursor: pointer; display: flex; align-items: center;
    justify-content: center; font-size: 17px;
    color: var(--text-secondary); transition: all 0.2s;
  }
  .icon-btn:hover { background: rgba(255,255,255,0.9); }

  /* ─── CHILD SWITCHER ─── */
  .child-switcher {
    display: flex; gap: 8px; align-items: center;
    margin-top: 14px; position: relative; z-index: 1;
    overflow-x: auto; padding-bottom: 4px;
  }
  .child-switcher::-webkit-scrollbar { height: 0; }
  .child-chip {
    display: flex; align-items: center; gap: 6px;
    padding: 7px 14px 7px 10px;
    border-radius: 22px; border: 2px solid transparent;
    background: rgba(255,255,255,0.5);
    cursor: pointer; transition: all 0.2s;
    white-space: nowrap; flex-shrink: 0;
    font-family: 'Nunito', sans-serif;
    font-size: 13px; font-weight: 700;
    color: var(--text-primary);
  }
  .child-chip.active {
    background: white; border-color: transparent;
    box-shadow: 0 2px 12px rgba(74,63,95,0.12);
  }
  .child-chip .chip-avatar {
    width: 24px; height: 24px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px; color: white; font-weight: 700;
  }
  .child-chip .chip-age {
    font-size: 10px; color: var(--text-secondary);
    font-weight: 600; margin-left: 2px;
  }
  .add-child-chip {
    width: 38px; height: 38px; border-radius: 50%;
    border: 2px dashed var(--border); background: transparent;
    cursor: pointer; display: flex; align-items: center;
    justify-content: center; font-size: 18px;
    color: var(--text-secondary); transition: all 0.2s;
    flex-shrink: 0;
  }
  .add-child-chip:hover { border-color: var(--accent-pink); color: var(--accent-pink); }

  /* ─── TABS ─── */
  .tabs {
    display: flex; gap: 4px; padding: 12px 16px;
    background: var(--bg); position: sticky; top: 0; z-index: 10;
  }
  .tab-btn {
    flex: 1; padding: 8px 2px; border: none;
    background: transparent; border-radius: 12px;
    font-family: 'Nunito', sans-serif; font-size: 11px;
    font-weight: 700; color: var(--text-secondary);
    cursor: pointer; transition: all 0.25s;
    display: flex; flex-direction: column;
    align-items: center; gap: 2px;
  }
  .tab-btn.active {
    background: var(--card); color: var(--text-primary);
    box-shadow: var(--shadow);
  }
  .tab-icon { font-size: 16px; }

  /* ─── CONTENT ─── */
  .content { flex: 1; padding: 0 20px 100px; overflow-y: auto; }

  /* ─── CARDS ─── */
  .card {
    background: var(--card); border-radius: 20px;
    padding: 20px; margin-bottom: 16px;
    box-shadow: var(--shadow); transition: box-shadow 0.2s;
  }
  .card:hover { box-shadow: var(--shadow-hover); }
  .card-header {
    display: flex; justify-content: space-between;
    align-items: center; margin-bottom: 16px;
  }
  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 600; color: var(--text-primary);
  }
  .card-badge {
    font-size: 11px; font-weight: 700; padding: 4px 10px;
    border-radius: 20px; text-transform: uppercase; letter-spacing: 0.5px;
  }
  .badge-pink { background: #fce4ec; color: #c2185b; }
  .badge-blue { background: #e1f5fe; color: #0277bd; }
  .badge-mint { background: #e8f5e9; color: #2e7d32; }
  .badge-peach { background: #fff3e0; color: #e65100; }
  .badge-indigo { background: #e8eaf6; color: #3949ab; }

  /* ─── FORM ─── */
  .input-wrap { flex: 1; position: relative; }
  .input-label {
    font-size: 11px; font-weight: 700;
    color: var(--text-secondary); text-transform: uppercase;
    letter-spacing: 0.8px; margin-bottom: 6px; display: block;
  }
  .input-field {
    width: 100%; padding: 12px 14px;
    border: 2px solid var(--border); border-radius: 14px;
    font-family: 'Nunito', sans-serif; font-size: 15px;
    font-weight: 600; color: var(--text-primary);
    background: #faf8fc; outline: none; transition: border-color 0.2s;
  }
  .input-field:focus { border-color: var(--accent-lavender); }
  .input-field::placeholder { color: #c4b8d9; }
  .btn-primary {
    background: linear-gradient(135deg, var(--accent-pink), var(--accent-lavender));
    border: none; color: white; width: 38px; height: 38px;
    border-radius: 14px; font-size: 20px; cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 4px 14px rgba(244,167,185,0.4);
    display: flex; align-items: center; justify-content: center;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(244,167,185,0.5); }
  .btn-primary:active { transform: translateY(0); }

  /* ─── STATS ROW ─── */
  .stats-row { display: flex; gap: 8px; margin-bottom: 16px; }
  .stat-card {
    flex: 1; background: #faf8fc; border-radius: 16px;
    padding: 12px 8px; text-align: center;
  }
  .stat-value {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 700; color: var(--text-primary);
  }
  .stat-label { font-size: 10px; color: var(--text-secondary); font-weight: 600; margin-top: 2px; }
  .stat-change { font-size: 10px; font-weight: 700; margin-top: 3px; }
  .change-up { color: #43a047; }
  .change-down { color: #e53935; }
  .change-neutral { color: var(--text-secondary); }

  /* ─── ENTRIES ─── */
  .entry-list { max-height: 220px; overflow-y: auto; }
  .entry-item {
    display: flex; justify-content: space-between;
    align-items: center; padding: 10px 0;
    border-bottom: 1px solid var(--border);
  }
  .entry-item:last-child { border-bottom: none; }
  .entry-left { display: flex; align-items: center; gap: 10px; }
  .entry-dot { width: 10px; height: 10px; border-radius: 50%; }
  .dot-pink { background: var(--accent-pink); }
  .dot-blue { background: var(--accent-blue); }
  .dot-mint { background: var(--accent-mint); }
  .dot-indigo { background: var(--accent-indigo); }
  .dot-indigo-dark { background: #5c6bc0; }
  .entry-info { line-height: 1.3; }
  .entry-val { font-size: 14px; font-weight: 700; color: var(--text-primary); }
  .entry-time { font-size: 11px; color: var(--text-secondary); }
  .entry-delete {
    background: none; border: none; color: #ccc;
    cursor: pointer; font-size: 15px; padding: 4px;
    border-radius: 6px; transition: color 0.2s;
  }
  .entry-delete:hover { color: #e53935; }

  /* ─── CHART ─── */
  .chart-wrap { width: 100%; height: 180px; margin: 8px 0; }

  /* ─── CHIPS ─── */
  .feeding-today { display: flex; gap: 8px; flex-wrap: wrap; }
  .feed-chip {
    background: linear-gradient(135deg, #fff0f5, #fce4ec);
    padding: 7px 12px; border-radius: 20px;
    font-size: 13px; font-weight: 600; color: var(--text-primary);
  }
  .feed-chip span { color: var(--accent-pink); font-weight: 700; }
  .sleep-chip {
    background: linear-gradient(135deg, #eef0ff, #e8eaf6);
    padding: 7px 12px; border-radius: 20px;
    font-size: 13px; font-weight: 600; color: var(--text-primary);
  }
  .sleep-chip span { color: var(--accent-indigo); font-weight: 700; }

  /* ─── MODAL ─── */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(74,63,95,0.35);
    backdrop-filter: blur(4px); z-index: 100;
    display: flex; align-items: flex-end; justify-content: center;
  }
  .modal {
    background: var(--card); width: 100%; max-width: 480px;
    border-radius: 28px 28px 0 0; padding: 28px 24px 40px;
    animation: slideUp 0.3s ease;
  }
  @keyframes slideUp {
    from { transform: translateY(100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .modal-handle {
    width: 40px; height: 4px; background: var(--border);
    border-radius: 2px; margin: 0 auto 20px;
  }
  .modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 20px; font-weight: 600;
    margin-bottom: 20px; color: var(--text-primary);
  }
  .modal-row { display: flex; gap: 10px; }
  .modal-row .input-wrap { flex: 1; }
  .btn-save {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, var(--accent-pink), var(--accent-lavender));
    border: none; border-radius: 16px; color: white;
    font-family: 'Nunito', sans-serif; font-size: 15px;
    font-weight: 700; cursor: pointer; margin-top: 16px;
    transition: all 0.2s;
    box-shadow: 0 4px 14px rgba(244,167,185,0.4);
  }
  .btn-save:hover { transform: translateY(-1px); }
  .btn-cancel {
    width: 100%; padding: 12px; background: #faf8fc;
    border: 2px solid var(--border); border-radius: 16px;
    color: var(--text-secondary); font-family: 'Nunito', sans-serif;
    font-size: 14px; font-weight: 600; cursor: pointer; margin-top: 8px;
  }
  .btn-danger {
    width: 100%; padding: 12px; background: #fff0f0;
    border: 2px solid #ffcdd2; border-radius: 16px;
    color: #e53935; font-family: 'Nunito', sans-serif;
    font-size: 14px; font-weight: 700; cursor: pointer; margin-top: 8px;
    transition: background 0.2s;
  }
  .btn-danger:hover { background: #ffebee; }

  /* ─── COLOR / EMOJI PICKERS ─── */
  .color-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
  .color-swatch {
    width: 32px; height: 32px; border-radius: 50%;
    border: 3px solid transparent; cursor: pointer; transition: all 0.2s;
  }
  .color-swatch.active { border-color: var(--text-primary); transform: scale(1.1); }
  .emoji-row { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px; }
  .emoji-btn {
    width: 36px; height: 36px; border-radius: 10px;
    border: 2px solid var(--border); background: #faf8fc;
    cursor: pointer; font-size: 18px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15px;
  }
  .emoji-btn.active { border-color: var(--accent-lavender); background: #ede7f6; }
  .emoji-btn:hover { border-color: var(--accent-pink); }

  /* ─── REPORT ─── */
  .report-header { text-align: center; padding: 10px 0 18px; }
  .report-header h2 { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--text-primary); }
  .report-header p { font-size: 13px; color: var(--text-secondary); margin-top: 4px; }
  .report-section { margin-bottom: 20px; }
  .report-section-title {
    font-size: 12px; font-weight: 700; color: var(--text-secondary);
    text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
    padding-bottom: 6px; border-bottom: 2px solid var(--border);
  }
  .report-row {
    display: flex; justify-content: space-between;
    padding: 8px 0; border-bottom: 1px solid #f3f0f6; font-size: 14px;
  }
  .report-row:last-child { border-bottom: none; }
  .report-row-label { color: var(--text-secondary); }
  .report-row-value { font-weight: 700; color: var(--text-primary); }
  .report-highlight {
    background: linear-gradient(135deg, #fce4ec, #ede7f6);
    border-radius: 16px; padding: 16px; text-align: center; margin: 16px 0;
  }
  .report-highlight-val {
    font-family: 'Playfair Display', serif;
    font-size: 28px; font-weight: 700; color: var(--text-primary);
  }
  .report-highlight-label { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
  .report-toggle { display: flex; gap: 8px; justify-content: center; margin-bottom: 20px; }
  .report-toggle-btn {
    padding: 8px 18px; border: 2px solid var(--border);
    background: var(--card); border-radius: 20px;
    font-family: 'Nunito', sans-serif; font-size: 13px;
    font-weight: 700; color: var(--text-secondary);
    cursor: pointer; transition: all 0.2s;
  }
  .report-toggle-btn.active {
    background: linear-gradient(135deg, var(--accent-pink), var(--accent-lavender));
    border-color: transparent; color: white;
  }

  /* ─── EMPTY / SETUP ─── */
  .empty-state { text-align: center; padding: 40px 20px; color: var(--text-secondary); }
  .empty-icon { font-size: 40px; margin-bottom: 10px; }
  .empty-text { font-size: 14px; }
  .setup-screen {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    min-height: 100vh; padding: 40px 24px;
    background: linear-gradient(180deg, #fce4ec 0%, #ede7f6 50%, #fdf8f0 100%);
  }
  .setup-icon { font-size: 64px; margin-bottom: 16px; }
  .setup-title {
    font-family: 'Playfair Display', serif; font-size: 28px;
    font-weight: 700; color: var(--text-primary); text-align: center; margin-bottom: 6px;
  }
  .setup-sub { font-size: 14px; color: var(--text-secondary); text-align: center; margin-bottom: 32px; }

  /* ─── CHILDREN LIST ─── */
  .children-list-item {
    display: flex; align-items: center; gap: 12px;
    padding: 12px 0; border-bottom: 1px solid var(--border);
  }
  .children-list-item:last-child { border-bottom: none; }
  .child-list-avatar {
    width: 38px; height: 38px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; color: white; font-weight: 700; flex-shrink: 0;
  }
  .child-list-info { flex: 1; }
  .child-list-name { font-size: 15px; font-weight: 700; color: var(--text-primary); }
  .child-list-age { font-size: 12px; color: var(--text-secondary); }
  .child-list-actions { display: flex; gap: 6px; }
  .child-action-btn {
    background: #faf8fc; border: 1px solid var(--border);
    border-radius: 8px; width: 30px; height: 30px;
    cursor: pointer; display: flex; align-items: center;
    justify-content: center; font-size: 14px; transition: all 0.15s;
  }
  .child-action-btn:hover { background: #f0ecf5; }
  .child-action-btn.danger:hover { background: #ffebee; border-color: #ffcdd2; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
`;

// ─── CONSTANTS ────────────────────────────────────────────────────────────
const CHILD_COLORS = ["#f4a7b9", "#a8d8ea", "#b5e8d5", "#ffcba4", "#c9b8e8", "#a5d6a7", "#ef9a9a", "#90caf9", "#fff176", "#ce93d8"];
const CHILD_EMOJIS = ["👶", "👧", "👦", "🧒", "👼", "🌸", "⭐", "🐻", "🦋", "🌈"];

// ─── UTILS ────────────────────────────────────────────────────────────────
const formatDate = (d) => new Date(d).toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
const formatDateTime = (d) => {
  const date = new Date(d);
  return date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" }) + " " +
    date.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
};
const fmtTime = (d) => new Date(d).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
const getWeekStart = (date = new Date()) => {
  const d = new Date(date); const day = d.getDay();
  d.setDate(d.getDate() - day + (day === 0 ? -6 : 1));
  d.setHours(0, 0, 0, 0); return d;
};
const getMonthStart = (date = new Date()) => new Date(date.getFullYear(), date.getMonth(), 1);
const calcAge = (dob) => {
  if (!dob) return "";
  const now = new Date(), birth = new Date(dob);
  let months = (now.getFullYear() - birth.getFullYear()) * 12 + (now.getMonth() - birth.getMonth());
  if (now.getDate() < birth.getDate()) months--;
  if (months < 1) { const days = Math.floor((now - birth) / 86400000); return `${days} д.`; }
  if (months < 12) return `${months} мес.`;
  const y = Math.floor(months / 12), m = months % 12;
  return m > 0 ? `${y} г. ${m} мес.` : `${y} г.`;
};
const sleepMinutes = (start, end) => {
  if (!start || !end) return 0;
  return Math.max(0, Math.round((new Date(end) - new Date(start)) / 60000));
};
const fmtDuration = (mins) => {
  if (mins < 60) return `${mins} мин`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return m > 0 ? `${h} ч ${m} мин` : `${h} ч`;
};

// ─── STORAGE ──────────────────────────────────────────────────────────────
const KEYS = { CHILDREN: "bt:children", ACTIVE: "bt:active" };
const growthKey = (id) => `bt:growth:${id}`;
const feedingKey = (id) => `bt:feeding:${id}`;
const sleepKey = (id) => `bt:sleep:${id}`;

async function load(key, fallback) {
  try {
    const r = localStorage.getItem(key);
    return r ? JSON.parse(r) : fallback;
  } catch { return fallback; }
}
async function save(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) { console.error(e); }
}
async function deleteItem(key) {
  localStorage.removeItem(key);
}

// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [children, setChildren] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [growthMap, setGrowthMap] = useState({});
  const [feedingMap, setFeedingMap] = useState({});
  const [sleepMap, setSleepMap] = useState({});
  const [tab, setTab] = useState("dashboard");
  const [modal, setModal] = useState(null);
  const [editingChild, setEditingChild] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const ch = await load(KEYS.CHILDREN, []);
      const act = await load(KEYS.ACTIVE, null);
      setChildren(ch);
      setActiveId(act || (ch.length ? ch[0].id : null));
      const gm = {}, fm = {}, sm = {};
      for (const c of ch) {
        gm[c.id] = await load(growthKey(c.id), []);
        fm[c.id] = await load(feedingKey(c.id), []);
        sm[c.id] = await load(sleepKey(c.id), []);
      }
      setGrowthMap(gm); setFeedingMap(fm); setSleepMap(sm);
      setReady(true);
    })();
  }, []);
  useEffect(() => { if (ready && activeId) save(KEYS.ACTIVE, activeId); }, [activeId, ready]);

  // ── CHILD CRUD ──
  const addChild = useCallback(async ({ name, dob, color, emoji }) => {
    const id = Date.now().toString();
    const updated = [...children, { id, name, dob, color, emoji }];
    setChildren(updated); await save(KEYS.CHILDREN, updated);
    setGrowthMap((m) => ({ ...m, [id]: [] }));
    setFeedingMap((m) => ({ ...m, [id]: [] }));
    setSleepMap((m) => ({ ...m, [id]: [] }));
    setActiveId(id);
  }, [children]);
  const updateChild = useCallback(async (data) => {
    const updated = children.map((c) => (c.id === data.id ? { ...c, ...data } : c));
    setChildren(updated); await save(KEYS.CHILDREN, updated);
  }, [children]);
  const deleteChild = useCallback(async (id) => {
    const updated = children.filter((c) => c.id !== id);
    setChildren(updated); await save(KEYS.CHILDREN, updated);
    const gm = { ...growthMap }; delete gm[id];
    const fm = { ...feedingMap }; delete fm[id];
    const sm = { ...sleepMap }; delete sm[id];
    setGrowthMap(gm); setFeedingMap(fm); setSleepMap(sm);
    try { await window.storage.delete(growthKey(id)); await window.storage.delete(feedingKey(id)); await window.storage.delete(sleepKey(id)); } catch { }
    if (activeId === id) setActiveId(updated.length ? updated[0].id : null);
  }, [children, growthMap, feedingMap, sleepMap, activeId]);

  // ── GROWTH ──
  const addGrowth = useCallback(async (entry) => {
    const list = [...(growthMap[activeId] || []), { ...entry, id: Date.now(), date: new Date().toISOString() }];
    setGrowthMap((m) => ({ ...m, [activeId]: list })); await save(growthKey(activeId), list);
  }, [growthMap, activeId]);
  const deleteGrowth = useCallback(async (eid) => {
    const list = (growthMap[activeId] || []).filter((e) => e.id !== eid);
    setGrowthMap((m) => ({ ...m, [activeId]: list })); await save(growthKey(activeId), list);
  }, [growthMap, activeId]);

  // ── FEEDING ──
  const addFeeding = useCallback(async (entry) => {
    const list = [...(feedingMap[activeId] || []), { ...entry, id: Date.now(), date: new Date().toISOString() }];
    setFeedingMap((m) => ({ ...m, [activeId]: list })); await save(feedingKey(activeId), list);
  }, [feedingMap, activeId]);
  const deleteFeeding = useCallback(async (eid) => {
    const list = (feedingMap[activeId] || []).filter((e) => e.id !== eid);
    setFeedingMap((m) => ({ ...m, [activeId]: list })); await save(feedingKey(activeId), list);
  }, [feedingMap, activeId]);

  // ── SLEEP ──
  const addSleep = useCallback(async (entry) => {
    const list = [...(sleepMap[activeId] || []), { ...entry, id: Date.now() }];
    setSleepMap((m) => ({ ...m, [activeId]: list })); await save(sleepKey(activeId), list);
  }, [sleepMap, activeId]);
  const deleteSleep = useCallback(async (eid) => {
    const list = (sleepMap[activeId] || []).filter((e) => e.id !== eid);
    setSleepMap((m) => ({ ...m, [activeId]: list })); await save(sleepKey(activeId), list);
  }, [sleepMap, activeId]);

  // ── RENDER ──
  if (!ready) return <div style={{ textAlign: "center", padding: "40vh 0", fontSize: 40 }}>🍼</div>;
  if (!children.length) return <WelcomeScreen onAdd={addChild} />;

  const active = children.find((c) => c.id === activeId) || children[0];
  const gd = growthMap[active.id] || [];
  const fd = feedingMap[active.id] || [];
  const sd = sleepMap[active.id] || [];

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        <div className="app-header" style={{ background: `linear-gradient(135deg, ${active.color}33 0%, #e8eaf6 100%)` }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 140, height: 140, borderRadius: "50%", background: active.color, opacity: 0.18, pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: -24, left: 30, width: 90, height: 90, borderRadius: "50%", background: active.color, opacity: 0.22, pointerEvents: "none" }} />
          <div className="header-top">
            <div className="header-title">Baby<span>Track</span></div>
            <div className="header-actions">
              <button className="icon-btn" onClick={() => setModal("childList")}>👨‍👧</button>
              <button className="icon-btn" onClick={() => { setEditingChild(active); setModal("editChild"); }}>⚙️</button>
            </div>
          </div>
          <div className="child-switcher">
            {children.map((c) => (
              <div key={c.id} className={`child-chip ${c.id === active.id ? "active" : ""}`} onClick={() => setActiveId(c.id)}>
                <div className="chip-avatar" style={{ background: c.color }}>{c.emoji}</div>
                <div><div style={{ lineHeight: 1.2 }}>{c.name}</div><div className="chip-age">{calcAge(c.dob)}</div></div>
              </div>
            ))}
            <button className="add-child-chip" onClick={() => setModal("addChild")}>+</button>
          </div>
        </div>

        <div className="tabs">
          {[
            { key: "dashboard", icon: "🏠", label: "Главная" },
            { key: "growth", icon: "📏", label: "Рост" },
            { key: "feeding", icon: "🍼", label: "Еда" },
            { key: "sleep", icon: "🌙", label: "Сон" },
            { key: "reports", icon: "📊", label: "Отчёты" },
          ].map((t) => (
            <button key={t.key} className={`tab-btn ${tab === t.key ? "active" : ""}`} onClick={() => setTab(t.key)}>
              <span className="tab-icon">{t.icon}</span>{t.label}
            </button>
          ))}
        </div>

        <div className="content">
          {tab === "dashboard" && <DashboardTab growthData={gd} feedingData={fd} sleepData={sd} onAddGrowth={() => setModal("growth")} onAddFeeding={() => setModal("feeding")} onAddSleep={() => setModal("sleep")} />}
          {tab === "growth" && <GrowthTab growthData={gd} onAdd={() => setModal("growth")} onDelete={deleteGrowth} />}
          {tab === "feeding" && <FeedingTab feedingData={fd} onAdd={() => setModal("feeding")} onDelete={deleteFeeding} />}
          {tab === "sleep" && <SleepTab sleepData={sd} onAdd={() => setModal("sleep")} onDelete={deleteSleep} />}
          {tab === "reports" && <ReportsTab growthData={gd} feedingData={fd} sleepData={sd} />}
        </div>
      </div>

      {modal === "addChild" && <ChildModal onClose={() => setModal(null)} onSave={addChild} />}
      {modal === "editChild" && editingChild && <ChildModal child={editingChild} onClose={() => setModal(null)} onSave={updateChild} onDelete={() => { deleteChild(editingChild.id); setModal(null); }} />}
      {modal === "childList" && <ChildListModal children={children} activeId={active.id} onClose={() => setModal(null)} onSelect={setActiveId} onEdit={(c) => { setEditingChild(c); setModal("editChild"); }} onDelete={deleteChild} onAdd={() => setModal("addChild")} />}
      {modal === "growth" && <GrowthModal onClose={() => setModal(null)} onAdd={addGrowth} />}
      {modal === "feeding" && <FeedingModal onClose={() => setModal(null)} onAdd={addFeeding} />}
      {modal === "sleep" && <SleepModal onClose={() => setModal(null)} onAdd={addSleep} />}
    </>
  );
}

// ─── WELCOME ──────────────────────────────────────────────────────────────
function WelcomeScreen({ onAdd }) {
  return (
    <><style>{styles}</style>
      <div className="setup-screen">
        <div className="setup-icon">🍼</div>
        <div className="setup-title">Добро пожаловать!</div>
        <div className="setup-sub">Добавьте первого малыша, чтобы начать</div>
        <ChildModalInline onSave={onAdd} />
      </div></>
  );
}
function ChildModalInline({ onSave }) {
  const [name, setName] = useState(""), [dob, setDob] = useState("");
  const [color, setColor] = useState(CHILD_COLORS[0]), [emoji, setEmoji] = useState(CHILD_EMOJIS[0]);
  return (
    <div style={{ background: "white", borderRadius: 24, padding: "28px 24px", width: "100%", maxWidth: 360, boxShadow: "0 2px 24px rgba(74,63,95,0.08)" }}>
      <div className="input-wrap" style={{ marginBottom: 14 }}><label className="input-label">Имя малыша</label><input className="input-field" placeholder="Например, Мило" value={name} onChange={(e) => setName(e.target.value)} /></div>
      <div className="input-wrap" style={{ marginBottom: 14 }}><label className="input-label">Дата рождения</label><input className="input-field" type="date" value={dob} onChange={(e) => setDob(e.target.value)} /></div>
      <div style={{ marginBottom: 14 }}><label className="input-label">Аватар</label><div className="emoji-row">{CHILD_EMOJIS.map((e) => <button key={e} className={`emoji-btn ${emoji === e ? "active" : ""}`} onClick={() => setEmoji(e)}>{e}</button>)}</div></div>
      <div><label className="input-label">Цвет</label><div className="color-row">{CHILD_COLORS.map((c) => <div key={c} className={`color-swatch ${color === c ? "active" : ""}`} style={{ background: c }} onClick={() => setColor(c)} />)}</div></div>
      <button className="btn-save" onClick={() => { if (name.trim()) onSave({ name: name.trim(), dob, color, emoji }); }}>Добавить ребёнка</button>
    </div>
  );
}

// ─── CHILD MODAL ──────────────────────────────────────────────────────────
function ChildModal({ child, onClose, onSave, onDelete }) {
  const isEdit = !!child;
  const [name, setName] = useState(child?.name || ""), [dob, setDob] = useState(child?.dob || "");
  const [color, setColor] = useState(child?.color || CHILD_COLORS[0]), [emoji, setEmoji] = useState(child?.emoji || CHILD_EMOJIS[0]);
  const [confirmDel, setConfirmDel] = useState(false);
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">{isEdit ? "Редактировать" : "Добавить ребёнка"}</div>
        {confirmDel ? (
          <><div style={{ textAlign: "center", padding: "16px 0" }}><div style={{ fontSize: 36, marginBottom: 8 }}>⚠️</div><div style={{ fontSize: 15, color: "var(--text-primary)", fontWeight: 700 }}>Удалить {child.name}?</div><div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>Все данные будут потеряны навсегда</div></div>
            <button className="btn-save" style={{ background: "linear-gradient(135deg,#ef5350,#e53935)", boxShadow: "0 4px 14px rgba(229,57,53,0.3)" }} onClick={onDelete}>Да, удалить</button>
            <button className="btn-cancel" onClick={() => setConfirmDel(false)}>Отмена</button></>
        ) : (
          <><div className="input-wrap" style={{ marginBottom: 14 }}><label className="input-label">Имя</label><input className="input-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя малыша" /></div>
            <div className="input-wrap" style={{ marginBottom: 14 }}><label className="input-label">Дата рождения</label><input className="input-field" type="date" value={dob} onChange={(e) => setDob(e.target.value)} /></div>
            <div style={{ marginBottom: 14 }}><label className="input-label">Аватар</label><div className="emoji-row">{CHILD_EMOJIS.map((e) => <button key={e} className={`emoji-btn ${emoji === e ? "active" : ""}`} onClick={() => setEmoji(e)}>{e}</button>)}</div></div>
            <div><label className="input-label">Цвет</label><div className="color-row">{CHILD_COLORS.map((c) => <div key={c} className={`color-swatch ${color === c ? "active" : ""}`} style={{ background: c }} onClick={() => setColor(c)} />)}</div></div>
            <button className="btn-save" onClick={() => { if (name.trim()) { onSave(isEdit ? { id: child.id, name: name.trim(), dob, color, emoji } : { name: name.trim(), dob, color, emoji }); onClose(); } }}>
              {isEdit ? "Сохранить" : "Добавить ребёнка"}</button>
            {isEdit && <button className="btn-danger" onClick={() => setConfirmDel(true)}>🗑 Удалить ребёнка</button>}
            <button className="btn-cancel" onClick={onClose}>Отмена</button></>
        )}
      </div>
    </div>
  );
}

// ─── CHILD LIST MODAL ─────────────────────────────────────────────────────
function ChildListModal({ children, activeId, onClose, onSelect, onEdit, onDelete, onAdd }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle" />
        <div className="modal-title">Дети</div>
        {children.map((c) => (
          <div className="children-list-item" key={c.id}>
            <div className="child-list-avatar" style={{ background: c.color }}>{c.emoji}</div>
            <div className="child-list-info">
              <div className="child-list-name" style={{ display: "flex", alignItems: "center", gap: 6 }}>{c.name}{c.id === activeId && <span style={{ fontSize: 10, background: "#e8f5e9", color: "#2e7d32", padding: "2px 7px", borderRadius: 10, fontWeight: 700 }}>активен</span>}</div>
              <div className="child-list-age">{c.dob ? calcAge(c.dob) : "Дата не указана"}</div>
            </div>
            <div className="child-list-actions">
              {c.id !== activeId && <button className="child-action-btn" onClick={() => { onSelect(c.id); onClose(); }}>👁</button>}
              <button className="child-action-btn" onClick={() => onEdit(c)}>✏️</button>
              <button className="child-action-btn danger" onClick={() => onDelete(c.id)}>🗑</button>
            </div>
          </div>
        ))}
        <button className="btn-save" style={{ marginTop: 20 }} onClick={() => { onClose(); setTimeout(() => onAdd(), 50); }}>+ Добавить ребёнка</button>
        <button className="btn-cancel" onClick={onClose}>Закрыть</button>
      </div>
    </div>
  );
}

// ─── GROWTH MODAL ─────────────────────────────────────────────────────────
function GrowthModal({ onClose, onAdd }) {
  const [h, setH] = useState(""), [w, setW] = useState("");
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <div className="modal-handle" /><div className="modal-title">Добавить измерение</div>
      <div className="modal-row">
        <div className="input-wrap"><label className="input-label">Рост (см)</label><input className="input-field" type="number" placeholder="60" value={h} onChange={(e) => setH(e.target.value)} /></div>
        <div className="input-wrap"><label className="input-label">Вес (кг)</label><input className="input-field" type="number" step="0.1" placeholder="3.5" value={w} onChange={(e) => setW(e.target.value)} /></div>
      </div>
      <button className="btn-save" onClick={() => { if (h || w) { onAdd({ height: h ? parseFloat(h) : null, weight: w ? parseFloat(w) : null }); onClose(); } }}>Сохранить измерение</button>
      <button className="btn-cancel" onClick={onClose}>Отмена</button>
    </div></div>
  );
}

// ─── FEEDING MODAL ────────────────────────────────────────────────────────
function FeedingModal({ onClose, onAdd }) {
  const [amount, setAmount] = useState(""), [type, setType] = useState("breast");
  const types = [{ key: "breast", label: "Грудь", icon: "🤱" }, { key: "bottle", label: "Бутылочка", icon: "🍼" }, { key: "food", label: "Еда", icon: "🥣" }];
  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <div className="modal-handle" /><div className="modal-title">Добавить приём пищи</div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {types.map((t) => (
          <button key={t.key} onClick={() => setType(t.key)} style={{ flex: 1, padding: "10px 6px", border: `2px solid ${type === t.key ? "var(--accent-pink)" : "var(--border)"}`, borderRadius: 14, background: type === t.key ? "#fce4ec" : "#faf8fc", cursor: "pointer", fontFamily: "Nunito,sans-serif", fontSize: 12, fontWeight: 700, color: "var(--text-primary)", transition: "all 0.2s" }}>
            <div style={{ fontSize: 20, marginBottom: 2 }}>{t.icon}</div>{t.label}
          </button>
        ))}
      </div>
      <div className="input-wrap"><label className="input-label">Количество {type === "breast" ? "(минуты)" : type === "bottle" ? "(мл)" : "(грамм)"}</label><input className="input-field" type="number" placeholder={type === "breast" ? "15" : type === "bottle" ? "120" : "80"} value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
      <button className="btn-save" onClick={() => { if (amount) { onAdd({ type, amount: parseFloat(amount) }); onClose(); } }}>Сохранить приём пищи</button>
      <button className="btn-cancel" onClick={onClose}>Отмена</button>
    </div></div>
  );
}

// ─── SLEEP MODAL ──────────────────────────────────────────────────────────
function SleepModal({ onClose, onAdd }) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const defaultStart = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const [type, setType] = useState("night");
  const [start, setStart] = useState(defaultStart);
  const [end, setEnd] = useState("");

  const startISO = start ? new Date(start).toISOString() : null;
  const endISO = end ? new Date(end).toISOString() : null;
  const mins = startISO && endISO ? sleepMinutes(startISO, endISO) : 0;

  return (
    <div className="modal-overlay" onClick={onClose}><div className="modal" onClick={(e) => e.stopPropagation()}>
      <div className="modal-handle" /><div className="modal-title">Добавить сон</div>

      {/* type toggle */}
      <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
        {[{ k: "night", icon: "🌙", label: "Ночной" }, { k: "day", icon: "☀️", label: "Дневной" }].map((t) => (
          <button key={t.k} onClick={() => setType(t.k)} style={{
            flex: 1, padding: "11px 6px",
            border: `2px solid ${type === t.k ? (t.k === "night" ? "var(--accent-indigo)" : "#ffcba4") : "var(--border)"}`,
            borderRadius: 14, background: type === t.k ? (t.k === "night" ? "#e8eaf6" : "#fff3e0") : "#faf8fc",
            cursor: "pointer", fontFamily: "Nunito,sans-serif", fontSize: 12, fontWeight: 700, color: "var(--text-primary)", transition: "all 0.2s"
          }}>
            <div style={{ fontSize: 22, marginBottom: 2 }}>{t.icon}</div>{t.label}
          </button>
        ))}
      </div>

      {/* start / end time */}
      <div className="modal-row" style={{ marginBottom: 0 }}>
        <div className="input-wrap"><label className="input-label">Начало</label><input className="input-field" type="datetime-local" value={start} onChange={(e) => setStart(e.target.value)} style={{ fontSize: 13 }} /></div>
        <div className="input-wrap"><label className="input-label">Конец</label><input className="input-field" type="datetime-local" value={end} onChange={(e) => setEnd(e.target.value)} style={{ fontSize: 13 }} /></div>
      </div>

      {/* duration preview */}
      {mins > 0 && (
        <div style={{ marginTop: 12, textAlign: "center", padding: "10px 0", background: type === "night" ? "#eef0ff" : "#fff8f0", borderRadius: 12 }}>
          <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>Длительность: </span>
          <span style={{ fontSize: 15, fontWeight: 700, color: type === "night" ? "var(--accent-indigo)" : "#e65100" }}>{fmtDuration(mins)}</span>
        </div>
      )}

      <button className="btn-save" onClick={() => { if (startISO && endISO && mins > 0) { onAdd({ type, start: startISO, end: endISO }); onClose(); } }} style={type === "night" ? { background: "linear-gradient(135deg,#5c6bc0,#7986cb)", boxShadow: "0 4px 14px rgba(92,107,192,0.4)" } : {}}>
        Сохранить сон
      </button>
      <button className="btn-cancel" onClick={onClose}>Отмена</button>
    </div></div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────
function DashboardTab({ growthData, feedingData, sleepData, onAddGrowth, onAddFeeding, onAddSleep }) {
  const last = growthData.length ? growthData[growthData.length - 1] : null;
  const prev = growthData.length > 1 ? growthData[growthData.length - 2] : null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const isToday = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return +x === +today; };

  const todayFeed = feedingData.filter((f) => isToday(f.date));
  const todaySleep = sleepData.filter((s) => isToday(s.start) || isToday(s.end));
  const mlToday = todayFeed.filter((f) => f.type === "bottle").reduce((s, f) => s + f.amount, 0);
  const minToday = todayFeed.filter((f) => f.type === "breast").reduce((s, f) => s + f.amount, 0);
  const gToday = todayFeed.filter((f) => f.type === "food").reduce((s, f) => s + f.amount, 0);
  const sleepMinsToday = todaySleep.reduce((s, e) => s + sleepMinutes(e.start, e.end), 0);

  return (
    <>
      {/* 4 stat cards */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-value">{last?.height ?? "—"}<span style={{ fontSize: 12 }}>см</span></div>
          <div className="stat-label">Рост</div>
          {prev?.height && last?.height && <div className={`stat-change ${last.height >= prev.height ? "change-up" : "change-down"}`}>{last.height >= prev.height ? "↑" : "↓"} {Math.abs(last.height - prev.height)} см</div>}
        </div>
        <div className="stat-card">
          <div className="stat-value">{last?.weight ?? "—"}<span style={{ fontSize: 12 }}>кг</span></div>
          <div className="stat-label">Вес</div>
          {prev?.weight && last?.weight && <div className={`stat-change ${last.weight >= prev.weight ? "change-up" : "change-down"}`}>{last.weight >= prev.weight ? "↑" : "↓"} {Math.abs((last.weight - prev.weight).toFixed(2))} кг</div>}
        </div>
        <div className="stat-card">
          <div className="stat-value">{todayFeed.length}</div>
          <div className="stat-label">Приёмов</div>
          <div className="stat-change change-neutral">сегодня</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ fontSize: 16 }}>{sleepMinsToday > 0 ? fmtDuration(sleepMinsToday) : "—"}</div>
          <div className="stat-label">Сон</div>
          <div className="stat-change change-neutral">сегодня</div>
        </div>
      </div>

      {/* quick-add: 3 buttons */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={onAddGrowth} style={{ flex: 1, padding: 11, border: "none", borderRadius: 14, background: "linear-gradient(135deg,#e3f2fd,#bbdefb)", fontFamily: "Nunito,sans-serif", fontSize: 13, fontWeight: 700, color: "#1565c0", cursor: "pointer" }}>📏 Рост</button>
        <button onClick={onAddFeeding} style={{ flex: 1, padding: 11, border: "none", borderRadius: 14, background: "linear-gradient(135deg,#fce4ec,#f8bbd0)", fontFamily: "Nunito,sans-serif", fontSize: 13, fontWeight: 700, color: "#c2185b", cursor: "pointer" }}>🍼 Еда</button>
        <button onClick={onAddSleep} style={{ flex: 1, padding: 11, border: "none", borderRadius: 14, background: "linear-gradient(135deg,#e8eaf6,#c5cae9)", fontFamily: "Nunito,sans-serif", fontSize: 13, fontWeight: 700, color: "#3949ab", cursor: "pointer" }}>🌙 Сон</button>
      </div>

      {/* today summary */}
      {(todayFeed.length > 0 || todaySleep.length > 0) && (
        <div className="card">
          <div className="card-header"><div className="card-title">Сегодня</div><span className="card-badge badge-pink">{todayFeed.length + todaySleep.length} запис{(todayFeed.length + todaySleep.length) !== 1 ? "ей" : "ь"}</span></div>
          <div className="feeding-today">
            {minToday > 0 && <div className="feed-chip">🤱 <span>{minToday}</span> мин</div>}
            {mlToday > 0 && <div className="feed-chip">🍼 <span>{mlToday}</span> мл</div>}
            {gToday > 0 && <div className="feed-chip">🥣 <span>{gToday}</span> г</div>}
            {sleepMinsToday > 0 && <div className="sleep-chip">🌙 <span>{fmtDuration(sleepMinsToday)}</span></div>}
          </div>
        </div>
      )}

      {/* mini growth chart */}
      {growthData.length > 1 && (
        <div className="card">
          <div className="card-header"><div className="card-title">Динамика роста</div><span className="card-badge badge-blue">{growthData.length} изм.</span></div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData.map((d) => ({ ...d, date: formatDate(d.date) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8a7fa0" }} />
                <YAxis tick={{ fontSize: 11, fill: "#8a7fa0" }} domain={["dataMin - 1", "dataMax + 1"]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito" }} />
                <Line type="monotone" dataKey="height" stroke="#a8d8ea" strokeWidth={2.5} dot={{ fill: "#a8d8ea", r: 4 }} name="Рост (см)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {growthData.length === 0 && feedingData.length === 0 && sleepData.length === 0 && (
        <div className="empty-state"><div className="empty-icon">👶</div><div className="empty-text">Добавьте первое измерение, приём пищи или запись сна!</div></div>
      )}
    </>
  );
}

// ─── GROWTH TAB ───────────────────────────────────────────────────────────
function GrowthTab({ growthData, onAdd, onDelete }) {
  return (
    <>
      {growthData.length > 1 && (
        <>
          <div className="card">
            <div className="card-header"><div className="card-title">Рост</div><span className="card-badge badge-blue">см</span></div>
            <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData.map((d) => ({ ...d, date: formatDate(d.date) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" /><XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8a7fa0" }} /><YAxis tick={{ fontSize: 11, fill: "#8a7fa0" }} domain={["dataMin - 1", "dataMax + 1"]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito" }} />
                <Line type="monotone" dataKey="height" stroke="#a8d8ea" strokeWidth={2.5} dot={{ fill: "#a8d8ea", r: 4 }} name="Рост (см)" />
              </LineChart>
            </ResponsiveContainer></div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">Вес</div><span className="card-badge badge-mint">кг</span></div>
            <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData.map((d) => ({ ...d, date: formatDate(d.date) }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" /><XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8a7fa0" }} /><YAxis tick={{ fontSize: 11, fill: "#8a7fa0" }} domain={["dataMin - 0.5", "dataMax + 0.5"]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito" }} />
                <Line type="monotone" dataKey="weight" stroke="#b5e8d5" strokeWidth={2.5} dot={{ fill: "#b5e8d5", r: 4 }} name="Вес (кг)" />
              </LineChart>
            </ResponsiveContainer></div>
          </div>
        </>
      )}
      <div className="card">
        <div className="card-header"><div className="card-title">Измерения</div><button className="btn-primary" onClick={onAdd}>+</button></div>
        {growthData.length === 0 ? (
          <div className="empty-state" style={{ padding: "24px 0" }}><div className="empty-icon">📏</div><div className="empty-text">Ещё нет измерений</div></div>
        ) : (
          <div className="entry-list">{[...growthData].reverse().map((e) => (
            <div className="entry-item" key={e.id}>
              <div className="entry-left"><div className="entry-dot dot-blue" /><div className="entry-info"><div className="entry-val">{e.height ? `${e.height} см` : ""}{e.height && e.weight ? " · " : ""}{e.weight ? `${e.weight} кг` : ""}</div><div className="entry-time">{formatDateTime(e.date)}</div></div></div>
              <button className="entry-delete" onClick={() => onDelete(e.id)}>🗑</button>
            </div>
          ))}</div>
        )}
      </div>
    </>
  );
}

// ─── FEEDING TAB ──────────────────────────────────────────────────────────
function FeedingTab({ feedingData, onAdd, onDelete }) {
  const typeLabels = { breast: "Грудь 🤱", bottle: "Бутылочка 🍼", food: "Еда 🥣" };
  const typeUnits = { breast: "мин", bottle: "мл", food: "г" };
  const grouped = {};
  [...feedingData].reverse().forEach((f) => { const k = new Date(f.date).toDateString(); if (!grouped[k]) grouped[k] = []; grouped[k].push(f); });

  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 6);
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekAgo); d.setDate(d.getDate() + i);
    const df = feedingData.filter((f) => new Date(f.date).toDateString() === d.toDateString());
    return { name: d.toLocaleDateString("ru-RU", { weekday: "short" }), breast: df.filter((f) => f.type === "breast").reduce((s, f) => s + f.amount, 0), bottle: df.filter((f) => f.type === "bottle").reduce((s, f) => s + f.amount, 0), food: df.filter((f) => f.type === "food").reduce((s, f) => s + f.amount, 0) };
  });

  return (
    <>
      {feedingData.length > 2 && (
        <div className="card">
          <div className="card-header"><div className="card-title">За неделю</div><span className="card-badge badge-peach">7 дней</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: "#8a7fa0" }} /><YAxis tick={{ fontSize: 11, fill: "#8a7fa0" }} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="breast" stackId="a" fill="#f4a7b9" name="Грудь (мин)" />
              <Bar dataKey="bottle" stackId="a" fill="#a8d8ea" name="Бутылочка (мл)" />
              <Bar dataKey="food" stackId="a" fill="#b5e8d5" name="Еда (г)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </div>
      )}
      <div className="card">
        <div className="card-header"><div className="card-title">Приёмы пищи</div><button className="btn-primary" onClick={onAdd}>+</button></div>
        {feedingData.length === 0 ? (
          <div className="empty-state" style={{ padding: "24px 0" }}><div className="empty-icon">🍼</div><div className="empty-text">Ещё нет записей питания</div></div>
        ) : Object.entries(grouped).map(([dk, entries]) => (
          <div key={dk} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{new Date(dk).toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "short" })}</div>
            {entries.map((e) => (
              <div className="entry-item" key={e.id}>
                <div className="entry-left"><div className={`entry-dot ${e.type === "breast" ? "dot-pink" : e.type === "bottle" ? "dot-blue" : "dot-mint"}`} /><div className="entry-info"><div className="entry-val">{typeLabels[e.type]} — {e.amount} {typeUnits[e.type]}</div><div className="entry-time">{fmtTime(e.date)}</div></div></div>
                <button className="entry-delete" onClick={() => onDelete(e.id)}>🗑</button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

// ─── SLEEP TAB ────────────────────────────────────────────────────────────
function SleepTab({ sleepData, onAdd, onDelete }) {
  const grouped = {};
  [...sleepData].reverse().forEach((s) => { const k = new Date(s.start).toDateString(); if (!grouped[k]) grouped[k] = []; grouped[k].push(s); });

  // weekly bar chart
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 6);
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekAgo); d.setDate(d.getDate() + i);
    const dayStr = d.toDateString();
    const ds = sleepData.filter((s) => new Date(s.start).toDateString() === dayStr);
    return {
      name: d.toLocaleDateString("ru-RU", { weekday: "short" }),
      night: parseFloat((ds.filter((s) => s.type === "night").reduce((a, s) => a + sleepMinutes(s.start, s.end), 0) / 60).toFixed(1)),
      day: parseFloat((ds.filter((s) => s.type === "day").reduce((a, s) => a + sleepMinutes(s.start, s.end), 0) / 60).toFixed(1)),
    };
  });

  return (
    <>
      {sleepData.length > 1 && (
        <div className="card">
          <div className="card-header"><div className="card-title">За неделю</div><span className="card-badge badge-indigo">7 дней</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" /><XAxis dataKey="name" tick={{ fontSize: 11, fill: "#8a7fa0" }} /><YAxis tick={{ fontSize: 11, fill: "#8a7fa0" }} unit=" ч" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito" }} formatter={(v) => `${v} ч`} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="night" stackId="a" fill="#5c6bc0" name="Ночной" />
              <Bar dataKey="day" stackId="a" fill="#ffcba4" name="Дневной" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer></div>
        </div>
      )}
      <div className="card">
        <div className="card-header"><div className="card-title">Записи сна</div><button className="btn-primary" onClick={onAdd} style={{ background: "linear-gradient(135deg,#5c6bc0,#7986cb)", boxShadow: "0 4px 14px rgba(92,107,192,0.4)" }}>+</button></div>
        {sleepData.length === 0 ? (
          <div className="empty-state" style={{ padding: "24px 0" }}><div className="empty-icon">🌙</div><div className="empty-text">Ещё нет записей сна</div></div>
        ) : Object.entries(grouped).map(([dk, entries]) => (
          <div key={dk} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{new Date(dk).toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "short" })}</div>
            {entries.map((e) => {
              const mins = sleepMinutes(e.start, e.end);
              return (
                <div className="entry-item" key={e.id}>
                  <div className="entry-left"><div className={`entry-dot ${e.type === "night" ? "dot-indigo-dark" : "dot-indigo"}`} /><div className="entry-info"><div className="entry-val">{e.type === "night" ? "🌙 Ночной" : "☀️ Дневной"} — {fmtDuration(mins)}</div><div className="entry-time">{fmtTime(e.start)} → {fmtTime(e.end)}</div></div></div>
                  <button className="entry-delete" onClick={() => onDelete(e.id)}>🗑</button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

// ─── REPORTS TAB ──────────────────────────────────────────────────────────
function ReportsTab({ growthData, feedingData, sleepData }) {
  const [period, setPeriod] = useState("week");
  const now = new Date();
  const periodStart = period === "week" ? getWeekStart(now) : getMonthStart(now);
  const pg = growthData.filter((d) => new Date(d.date) >= periodStart);
  const pf = feedingData.filter((d) => new Date(d.date) >= periodStart);
  const ps = sleepData.filter((d) => new Date(d.start) >= periodStart);

  const prevStart = period === "week" ? new Date(getWeekStart(now).getTime() - 7 * 86400000) : new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevGrowth = growthData.filter((d) => new Date(d.date) >= prevStart && new Date(d.date) < periodStart);
  const prevFeeding = feedingData.filter((d) => new Date(d.date) >= prevStart && new Date(d.date) < periodStart);
  const prevSleep = sleepData.filter((d) => new Date(d.start) >= prevStart && new Date(d.start) < periodStart);

  const lastH = pg.length ? pg[pg.length - 1].height : null, firstH = pg.length ? pg[0].height : null;
  const lastW = pg.length ? pg[pg.length - 1].weight : null, firstW = pg.length ? pg[0].weight : null;
  const hDiff = firstH && lastH ? (lastH - firstH).toFixed(1) : null;
  const wDiff = firstW && lastW ? (lastW - firstW).toFixed(2) : null;

  const totalBreast = pf.filter((f) => f.type === "breast").reduce((s, f) => s + f.amount, 0);
  const totalBottle = pf.filter((f) => f.type === "bottle").reduce((s, f) => s + f.amount, 0);
  const totalFood = pf.filter((f) => f.type === "food").reduce((s, f) => s + f.amount, 0);
  const days = period === "week" ? 7 : new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const avgFeeds = pf.length ? (pf.length / days).toFixed(1) : 0;
  const prevDays = period === "week" ? 7 : new Date(prevStart.getFullYear(), prevStart.getMonth() + 1, 0).getDate();
  const prevAvgFeeds = prevFeeding.length ? (prevFeeding.length / prevDays).toFixed(1) : 0;

  // sleep stats
  const totalSleepMins = ps.reduce((a, s) => a + sleepMinutes(s.start, s.end), 0);
  const nightMins = ps.filter((s) => s.type === "night").reduce((a, s) => a + sleepMinutes(s.start, s.end), 0);
  const dayMins = ps.filter((s) => s.type === "day").reduce((a, s) => a + sleepMinutes(s.start, s.end), 0);
  const avgSleepH = totalSleepMins > 0 ? (totalSleepMins / days / 60).toFixed(1) : 0;
  const prevSleepMins = prevSleep.reduce((a, s) => a + sleepMinutes(s.start, s.end), 0);
  const prevAvgSleepH = prevSleepMins > 0 ? (prevSleepMins / prevDays / 60).toFixed(1) : 0;

  const hasData = pg.length > 0 || pf.length > 0 || ps.length > 0;

  return (
    <>
      <div className="report-header"><h2>Отчёт</h2><p>{period === "week" ? `${formatDate(periodStart)} — ${formatDate(now)}` : now.toLocaleDateString("ru-RU", { month: "long", year: "numeric" })}</p></div>
      <div className="report-toggle">
        <button className={`report-toggle-btn ${period === "week" ? "active" : ""}`} onClick={() => setPeriod("week")}>Неделя</button>
        <button className={`report-toggle-btn ${period === "month" ? "active" : ""}`} onClick={() => setPeriod("month")}>Месяц</button>
      </div>

      {!hasData ? (
        <div className="card"><div className="empty-state"><div className="empty-icon">📊</div><div className="empty-text">Пока нет данных за этот период</div></div></div>
      ) : (
        <>
          {/* GROWTH */}
          {pg.length > 0 && (
            <div className="card">
              <div className="card-header"><div className="card-title">📏 Рост & Вес</div><span className="card-badge badge-blue">{pg.length} изм.</span></div>
              <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                {lastH && <div className="report-highlight" style={{ flex: 1, margin: 0 }}><div className="report-highlight-val">{lastH} см</div><div className="report-highlight-label">Текущий рост</div>{hDiff !== null && hDiff !== "0.0" && <div className={`stat-change ${parseFloat(hDiff) > 0 ? "change-up" : "change-down"}`} style={{ marginTop: 4 }}>{parseFloat(hDiff) > 0 ? "↑" : "↓"} {Math.abs(hDiff)} см</div>}</div>}
                {lastW && <div className="report-highlight" style={{ flex: 1, margin: 0 }}><div className="report-highlight-val">{lastW} кг</div><div className="report-highlight-label">Текущий вес</div>{wDiff !== null && wDiff !== "0.00" && <div className={`stat-change ${parseFloat(wDiff) > 0 ? "change-up" : "change-down"}`} style={{ marginTop: 4 }}>{parseFloat(wDiff) > 0 ? "↑" : "↓"} {Math.abs(wDiff)} кг</div>}</div>}
              </div>
              {pg.length > 1 && (
                <div className="chart-wrap" style={{ height: 140 }}><ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pg.map((d) => ({ ...d, date: formatDate(d.date) }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0ecf5" /><XAxis dataKey="date" tick={{ fontSize: 10, fill: "#8a7fa0" }} />
                    <YAxis tick={{ fontSize: 10, fill: "#8a7fa0" }} yAxisId="h" domain={["dataMin - 1", "dataMax + 1"]} />
                    <YAxis tick={{ fontSize: 10, fill: "#8a7fa0" }} yAxisId="w" orientation="right" domain={["dataMin - 0.5", "dataMax + 0.5"]} />
                    <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "Nunito", fontSize: 12 }} />
                    <Line yAxisId="h" type="monotone" dataKey="height" stroke="#a8d8ea" strokeWidth={2} dot={{ fill: "#a8d8ea", r: 3 }} name="Рост (см)" />
                    <Line yAxisId="w" type="monotone" dataKey="weight" stroke="#b5e8d5" strokeWidth={2} dot={{ fill: "#b5e8d5", r: 3 }} name="Вес (кг)" />
                  </LineChart>
                </ResponsiveContainer></div>
              )}
            </div>
          )}

          {/* FEEDING */}
          {pf.length > 0 && (
            <div className="card">
              <div className="card-header"><div className="card-title">🍼 Питание</div><span className="card-badge badge-pink">{pf.length} приём{pf.length !== 1 ? "ов" : ""}</span></div>
              <div className="report-highlight">
                <div className="report-highlight-val">{avgFeeds}</div>
                <div className="report-highlight-label">приёма пищи в день (в среднем)</div>
                {prevAvgFeeds > 0 && <div className={`stat-change ${parseFloat(avgFeeds) >= parseFloat(prevAvgFeeds) ? "change-up" : "change-down"}`} style={{ marginTop: 4 }}>{parseFloat(avgFeeds) >= parseFloat(prevAvgFeeds) ? "↑" : "↓"} vs прошл. {period === "week" ? "неделя" : "месяц"}</div>}
              </div>
              <div className="report-section">
                <div className="report-section-title">Итого за период</div>
                {totalBreast > 0 && <div className="report-row"><span className="report-row-label">🤱 Грудное вскарм.</span><span className="report-row-value">{totalBreast} мин</span></div>}
                {totalBottle > 0 && <div className="report-row"><span className="report-row-label">🍼 Смесь / молоко</span><span className="report-row-value">{totalBottle} мл</span></div>}
                {totalFood > 0 && <div className="report-row"><span className="report-row-label">🥣 Твёрдая пища</span><span className="report-row-value">{totalFood} г</span></div>}
                <div className="report-row"><span className="report-row-label">Всего приёмов</span><span className="report-row-value">{pf.length}</span></div>
                <div className="report-row"><span className="report-row-label">Среднее в день</span><span className="report-row-value">{avgFeeds} приёма</span></div>
              </div>
            </div>
          )}

          {/* SLEEP */}
          {ps.length > 0 && (
            <div className="card">
              <div className="card-header"><div className="card-title">🌙 Сон</div><span className="card-badge badge-indigo">{ps.length} запис{ps.length !== 1 ? "ей" : "ь"}</span></div>
              <div className="report-highlight" style={{ background: "linear-gradient(135deg,#e8eaf6,#c5cae9)" }}>
                <div className="report-highlight-val">{avgSleepH} ч</div>
                <div className="report-highlight-label">среднее сна в сутки</div>
                {prevAvgSleepH > 0 && <div className={`stat-change ${parseFloat(avgSleepH) >= parseFloat(prevAvgSleepH) ? "change-up" : "change-down"}`} style={{ marginTop: 4 }}>{parseFloat(avgSleepH) >= parseFloat(prevAvgSleepH) ? "↑" : "↓"} vs прошл. {period === "week" ? "неделя" : "месяц"}</div>}
              </div>
              <div className="report-section">
                <div className="report-section-title">Разбивка</div>
                <div className="report-row"><span className="report-row-label">🌙 Ночной сон</span><span className="report-row-value">{fmtDuration(nightMins)}</span></div>
                <div className="report-row"><span className="report-row-label">☀️ Дневной сон</span><span className="report-row-value">{fmtDuration(dayMins)}</span></div>
                <div className="report-row"><span className="report-row-label">Всего за период</span><span className="report-row-value">{fmtDuration(totalSleepMins)}</span></div>
                <div className="report-row"><span className="report-row-label">Количество сеансов</span><span className="report-row-value">{ps.length}</span></div>
              </div>
            </div>
          )}

          {/* COMPARISON */}
          {(prevGrowth.length > 0 || prevFeeding.length > 0 || prevSleep.length > 0) && (
            <div className="card">
              <div className="card-header"><div className="card-title">📈 Сравнение</div><span className="card-badge badge-peach">vs прошл. {period === "week" ? "неделя" : "месяц"}</span></div>
              <div className="report-section">
                {prevGrowth.length && pg.length ? (
                  <>{prevGrowth[prevGrowth.length - 1].height && pg[pg.length - 1].height && <div className="report-row"><span className="report-row-label">Рост</span><span className="report-row-value">{prevGrowth[prevGrowth.length - 1].height} → {pg[pg.length - 1].height} см</span></div>}
                    {prevGrowth[prevGrowth.length - 1].weight && pg[pg.length - 1].weight && <div className="report-row"><span className="report-row-label">Вес</span><span className="report-row-value">{prevGrowth[prevGrowth.length - 1].weight} → {pg[pg.length - 1].weight} кг</span></div>}</>
                ) : null}
                {prevFeeding.length > 0 && pf.length > 0 && <div className="report-row"><span className="report-row-label">Приёмов пищи</span><span className="report-row-value">{prevFeeding.length} → {pf.length}</span></div>}
                {prevSleep.length > 0 && ps.length > 0 && <div className="report-row"><span className="report-row-label">Сон (всего)</span><span className="report-row-value">{fmtDuration(prevSleepMins)} → {fmtDuration(totalSleepMins)}</span></div>}
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
}
