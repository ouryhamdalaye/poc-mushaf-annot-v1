'use client';

import React from 'react';
import surahs from '../data/surah.meta.json';
import type { SurahMeta } from '../lib/types';

export type SurahPickerProps = {
  value: { surah: number; fromAyah: number; toAyah: number };
  onChange: (next: { surah: number; fromAyah: number; toAyah: number }) => void;
};

export default function SurahPicker({ value, onChange }: SurahPickerProps) {
  const list = surahs as unknown as SurahMeta[];
  const current = list.find((s) => s.number === value.surah) || list[0];
  const ayahOptions = Array.from({ length: current?.ayahCount || 1 }, (_, i) => i + 1);

  return (
    <div className="flex gap-3 items-end flex-wrap">
      <label className="flex flex-col text-sm gap-1">
        <span className="opacity-80">Sourate</span>
        <select
          className="border rounded px-2 py-2 text-sm"
          value={value.surah}
          onChange={(e) => {
            const s = parseInt(e.target.value, 10);
            const meta = list.find((m) => m.number === s)!;
            onChange({ surah: s, fromAyah: 1, toAyah: meta.ayahCount });
          }}
        >
          {list.map((s) => (
            <option key={s.number} value={s.number}>
              {s.number}. {s.nameSimple} ({s.nameArabic})
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col text-sm gap-1">
        <span className="opacity-80">Ayah début</span>
        <select
          className="border rounded px-2 py-2 text-sm"
          value={value.fromAyah}
          onChange={(e) => onChange({ ...value, fromAyah: parseInt(e.target.value, 10) })}
        >
          {ayahOptions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col text-sm gap-1">
        <span className="opacity-80">Ayah fin</span>
        <select
          className="border rounded px-2 py-2 text-sm"
          value={value.toAyah}
          onChange={(e) => onChange({ ...value, toAyah: parseInt(e.target.value, 10) })}
        >
          {ayahOptions.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
