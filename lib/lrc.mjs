export function parseLrc(text) {
  const lines = String(text || "").split(/\r?\n/);
  const cues = [];
  const errors = [];
  const warnings = [];
  const re = /^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]\s*(.*)$/;
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw || /^\[(ti|ar|al|by|offset):/i.test(raw)) continue;
    const m = raw.match(re);
    if (!m) {
      errors.push(`Line ${i + 1}: invalid LRC timestamp syntax`);
      continue;
    }
    const mins = Number(m[1]);
    const secs = Number(m[2]);
    const frac = m[3] ? Number(m[3].padEnd(3, "0")) : 0;
    if (secs >= 60) errors.push(`Line ${i + 1}: seconds >= 60`);
    const ms = mins * 60000 + secs * 1000 + frac;
    const lyric = m[4].trim();
    if (cues.length > 0) {
      const prev = cues[cues.length - 1];
      if (ms < prev.ms) errors.push(`Line ${i + 1}: timestamp moves backwards (${ms}ms < ${prev.ms}ms)`);
      else if (ms - prev.ms < 400) warnings.push(`Line ${i + 1}: gap under 400ms may flash too fast`);
    }
    if (lyric.length > 48) warnings.push(`Line ${i + 1}: ${lyric.length} chars exceeds 48-char vertical budget`);
    cues.push({ line: i + 1, ms, lyric });
  }
  const durationSec = cues.length ? +(cues[cues.length - 1].ms / 1000).toFixed(2) : 0;
  if (durationSec > 240) warnings.push(`Track cue length (${durationSec}s) exceeds 240s (4-minute) standard render window`);
  return { ok: errors.length === 0 && cues.length > 0, count: cues.length, durationSec, cues, errors, warnings };
}
