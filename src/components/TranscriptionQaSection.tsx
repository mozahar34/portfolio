import { useState } from 'react';
import { AudioLines, Check, CheckCircle2, AlertTriangle, Headphones } from 'lucide-react';
import {
  AUDIO_TRANSCRIPTION_QA_SAMPLE,
  UI_COPY,
  type Locale,
} from '../data/portfolioData';

type ViewMode = 'split' | 'raw' | 'audited';

interface TranscriptionQaSectionProps {
  lang: Locale;
}

const WAVEFORM_BARS = [
  18, 32, 46, 28, 62, 74, 44, 24, 52, 68, 36, 20, 14, 30, 58, 82, 64, 42, 26,
  48, 72, 54, 34, 18, 40, 66, 78, 52, 30, 22, 50, 70, 60, 38, 20, 14, 36, 64,
  76, 48, 32, 56, 80, 62, 40, 26, 44, 68, 52, 30, 20, 38, 58, 46, 28, 18,
];

export function TranscriptionQaSection({ lang }: TranscriptionQaSectionProps) {
  const copy = UI_COPY[lang];
  const isBn = lang === 'bn';
  const sample = AUDIO_TRANSCRIPTION_QA_SAMPLE;
  const [mode, setMode] = useState<ViewMode>('split');
  const [activeTurnId, setActiveTurnId] = useState<string>(sample.turns[0].id);

  const tabs: { id: ViewMode; label: string }[] = [
    { id: 'split', label: copy.txQaModeSplit },
    { id: 'raw', label: copy.txQaModeRaw },
    { id: 'audited', label: copy.txQaModeAudited },
  ];

  const renderHighlightedTags = (text: string) => {
    const parts = text.split(/(\[(?:pause|laughter|noise|REDACTED_[A-Z]+)\])/g);
    return parts.map((part, idx) => {
      if (/^\[(?:pause|laughter|noise)\]$/.test(part)) {
        return (
          <mark
            key={`${part}-${idx}`}
            className="mx-0.5 inline-block rounded-[3px] bg-[#dff2f3] px-1.5 py-0.5 font-mono text-[11.5px] font-semibold text-[#0e747a] dark:bg-[#133b42] dark:text-[#56cbd2]"
          >
            {part}
          </mark>
        );
      }
      if (/^\[REDACTED_[A-Z]+\]$/.test(part)) {
        return (
          <mark
            key={`${part}-${idx}`}
            className="mx-0.5 inline-block rounded-[3px] bg-amber-100 px-1.5 py-0.5 font-mono text-[11.5px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300"
          >
            {part}
          </mark>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  const barsPerTurn = Math.floor(WAVEFORM_BARS.length / sample.turns.length);
  const activeTurnIndex = Math.max(
    0,
    sample.turns.findIndex((t) => t.id === activeTurnId)
  );
  const activeTurn = sample.turns[activeTurnIndex];

  return (
    <section
      id="transcription-qa"
      className="band-icy-wash border-b border-[#d5e6e8] py-20 transition-colors dark:border-[#1c4148] lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-14">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="lg:max-w-[66ch]">
            <p className="kicker-dash mb-3 text-[12px] font-bold tracking-[0.12em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.txQaKicker}
            </p>
            <h2 className="ref-h2 mb-3 text-[32px] font-bold leading-[1.18] tracking-[-0.02em] text-balance sm:text-[38px]">
              {copy.txQaTitle}
            </h2>
            <p className="prose-justify text-[15.5px] leading-[1.76] text-[#465b5f] dark:text-[#bdd2d4]">
              {copy.txQaLead}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={copy.txQaKicker}
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-[6px] border border-[#d5e6e8] bg-white p-1 dark:border-[#1c4148] dark:bg-[#0b2125]"
          >
            {tabs.map((tab) => {
              const selected = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setMode(tab.id)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-[4px] px-3.5 py-2 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0e747a] ${
                    selected
                      ? 'bg-[#0e747a] text-white dark:bg-[#198f96]'
                      : 'text-[#465b5f] hover:text-[#0c2226] dark:text-[#bdd2d4] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <article className="overflow-hidden rounded-[10px] border border-[#cfe3e5] bg-white shadow-[0_24px_60px_-32px_rgba(12,34,38,0.22)] dark:border-[#1c4148] dark:bg-[#0f2a2f] dark:shadow-none">
          {/* Audio Console Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#0c2b2f] px-5 py-4 text-white sm:px-7">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] bg-[#0e747a] text-white">
                <AudioLines className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-[19px] font-bold leading-snug text-white">
                  {isBn ? sample.titleBn : sample.title}
                </h3>
                <p className="mt-0.5 text-[13px] leading-relaxed text-[#c6e6e8]">
                  {isBn ? sample.contextBn : sample.context}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[4px] border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[12px] font-semibold text-white tabular-nums">
              <Headphones className="h-3.5 w-3.5 text-[#56cbd2]" aria-hidden="true" />
              {isBn ? sample.durationLabelBn : sample.durationLabel}
            </span>
          </div>

          {/* Interactive Synced Waveform Timeline */}
          <div className="border-b border-[#d5e6e8] bg-[#f4fafa] px-5 py-4 dark:border-[#1c4148] dark:bg-[#0b2125] sm:px-7">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="font-mono font-semibold text-[#0e747a] tabular-nums dark:text-[#56cbd2]">
                {activeTurn.timestampAudited} · {activeTurn.speakerAudited}
              </span>
              <span className="text-[#61767a] dark:text-[#98b6b9]">
                {isBn
                  ? 'যেকোনো টার্ন সিলেক্ট করে ওয়েভফর্ম ও QA নোট মিলিয়ে দেখুন'
                  : 'Select a waveform segment to highlight its transcript turn'}
              </span>
            </div>

            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `repeat(${sample.turns.length}, minmax(0, 1fr))` }}
            >
              {sample.turns.map((turn, tIdx) => {
                const isSelected = turn.id === activeTurnId;
                const start = tIdx * barsPerTurn;
                const slice =
                  tIdx === sample.turns.length - 1
                    ? WAVEFORM_BARS.slice(start)
                    : WAVEFORM_BARS.slice(start, start + barsPerTurn);
                return (
                  <button
                    key={turn.id}
                    type="button"
                    onClick={() => setActiveTurnId(turn.id)}
                    aria-pressed={isSelected}
                    aria-label={`${turn.speakerAudited} ${turn.timestampAudited}`}
                    className={`flex h-14 cursor-pointer flex-col justify-between rounded-[5px] border px-2 py-1.5 text-left transition-all ${
                      isSelected
                        ? 'border-[#0e747a] bg-white shadow-[0_6px_16px_-10px_rgba(14,116,122,0.55)] dark:border-[#3fb8bf] dark:bg-[#13343a]'
                        : 'border-[#dcebed] bg-white/60 hover:border-[#0e747a]/45 dark:border-[#1c4148] dark:bg-[#0f2a2f]/60'
                    }`}
                  >
                    <div className="flex h-7 w-full items-center gap-[2px]">
                      {slice.map((h, i) => (
                        <span
                          key={i}
                          className={`flex-1 rounded-full transition-colors ${
                            isSelected
                              ? 'bg-[#0e747a] dark:bg-[#4dd0d7]'
                              : 'bg-[#9ec2c5] dark:bg-[#2a5961]'
                          }`}
                          style={{ height: `${Math.max(20, h)}%` }}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="truncate font-mono text-[10px] font-semibold text-[#61767a] tabular-nums dark:text-[#98b6b9]">
                      {turn.timestampAudited}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {mode === 'split' ? (
            <div className="grid grid-cols-1 divide-y divide-[#d5e6e8] dark:divide-[#1c4148] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              <div className="p-6 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h4 className="font-display text-[17px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                    {copy.txQaModeRaw}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-amber-100 px-2.5 py-1 text-[11.5px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {copy.txQaRawBadge}
                  </span>
                </div>
                <div className="space-y-3.5">
                  {sample.turns.map((turn) => {
                    const isFocused = turn.id === activeTurnId;
                    return (
                      <div
                        key={`${turn.id}-raw`}
                        onClick={() => setActiveTurnId(turn.id)}
                        className={`cursor-pointer rounded-[6px] border p-4 transition-all ${
                          isFocused
                            ? 'border-amber-400 bg-amber-50/45 dark:border-amber-500/60 dark:bg-amber-950/20'
                            : 'border-[#dcebed] bg-[#f8fbfb] hover:border-[#bdd7d9] dark:border-[#1c4148] dark:bg-[#0b2125]'
                        }`}
                      >
                        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono font-semibold text-[#61767a] tabular-nums dark:text-[#98b6b9]">
                            {turn.timestampRaw}
                          </span>
                          <span className="font-bold text-[#2f4549] dark:text-[#d5e7e8]">
                            {turn.speakerRaw}
                          </span>
                        </div>
                        <p className="text-[14.5px] leading-[1.68] text-[#465b5f] dark:text-[#bdd2d4]">
                          {turn.textRaw}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[#f1f9f9]/70 p-6 dark:bg-[#113339]/50 sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h4 className="font-display text-[17px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                    {copy.txQaModeAudited}
                  </h4>
                  <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#0e747a] px-2.5 py-1 text-[11.5px] font-semibold text-white dark:bg-[#198f96]">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {copy.txQaAuditedBadge}
                  </span>
                </div>
                <div className="space-y-3.5">
                  {sample.turns.map((turn) => {
                    const isFocused = turn.id === activeTurnId;
                    return (
                      <div
                        key={`${turn.id}-aud`}
                        onClick={() => setActiveTurnId(turn.id)}
                        className={`cursor-pointer rounded-[6px] border p-4 transition-all ${
                          isFocused
                            ? 'border-[#0e747a] bg-white shadow-[0_8px_22px_-14px_rgba(14,116,122,0.5)] dark:border-[#3fb8bf] dark:bg-[#0b2125]'
                            : 'border-[#cfe3e5] bg-white/90 hover:border-[#0e747a]/50 dark:border-[#1c4148] dark:bg-[#0b2125]/85'
                        }`}
                      >
                        <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[12px]">
                          <span className="font-mono font-semibold text-[#0e747a] tabular-nums dark:text-[#4dd0d7]">
                            {turn.timestampAudited}
                          </span>
                          <span className="font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                            {turn.speakerAudited}
                          </span>
                        </div>
                        <p className="text-[14.5px] leading-[1.72] text-[#22393d] dark:text-[#e3f2f3]">
                          {renderHighlightedTags(turn.textAudited)}
                        </p>
                        <p className="mt-2.5 border-t border-[#e4f0f1] pt-2 text-[12.5px] leading-snug text-[#61767a] dark:border-[#1c4148] dark:text-[#98b6b9]">
                          <strong className="font-semibold text-[#0e747a] dark:text-[#4cc7ce]">
                            {copy.txQaFixesLabel}:
                          </strong>{' '}
                          {(isBn ? turn.qaIssuesBn : turn.qaIssues).join(' · ')}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : mode === 'raw' ? (
            <div className="p-6 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h4 className="font-display text-[18px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                  {copy.txQaModeRaw}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-amber-100 px-2.5 py-1 text-[11.5px] font-semibold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {copy.txQaRawBadge}
                </span>
              </div>
              <div className="space-y-3.5">
                {sample.turns.map((turn) => (
                  <div
                    key={`${turn.id}-single-raw`}
                    onClick={() => setActiveTurnId(turn.id)}
                    className={`cursor-pointer rounded-[6px] border p-4 transition-colors ${
                      turn.id === activeTurnId
                        ? 'border-amber-400 bg-amber-50/45 dark:border-amber-500/60 dark:bg-amber-950/20'
                        : 'border-[#dcebed] bg-[#f8fbfb] dark:border-[#1c4148] dark:bg-[#0b2125]'
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5 text-[12.5px]">
                      <span className="font-mono font-semibold text-[#61767a] tabular-nums dark:text-[#98b6b9]">
                        {turn.timestampRaw}
                      </span>
                      <span className="font-bold text-[#2f4549] dark:text-[#d5e7e8]">
                        {turn.speakerRaw}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.7] text-[#465b5f] dark:text-[#bdd2d4]">
                      {turn.textRaw}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#f1f9f9]/65 p-6 dark:bg-[#113339]/40 sm:p-8">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h4 className="font-display text-[18px] font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                  {copy.txQaModeAudited}
                </h4>
                <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#0e747a] px-2.5 py-1 text-[11.5px] font-semibold text-white dark:bg-[#198f96]">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {copy.txQaAuditedBadge}
                </span>
              </div>
              <div className="space-y-3.5">
                {sample.turns.map((turn) => (
                  <div
                    key={`${turn.id}-single-aud`}
                    onClick={() => setActiveTurnId(turn.id)}
                    className={`cursor-pointer rounded-[6px] border p-4 transition-all ${
                      turn.id === activeTurnId
                        ? 'border-[#0e747a] bg-white shadow-[0_8px_22px_-14px_rgba(14,116,122,0.5)] dark:border-[#3fb8bf] dark:bg-[#0b2125]'
                        : 'border-[#cfe3e5] bg-white dark:border-[#1c4148] dark:bg-[#0b2125]'
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center gap-2.5 text-[12.5px]">
                      <span className="font-mono font-semibold text-[#0e747a] tabular-nums dark:text-[#4dd0d7]">
                        {turn.timestampAudited}
                      </span>
                      <span className="font-bold text-[#0c2226] dark:text-[#f0f9f9]">
                        {turn.speakerAudited}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.75] text-[#22393d] dark:text-[#e3f2f3]">
                      {renderHighlightedTags(turn.textAudited)}
                    </p>
                    <p className="mt-2.5 border-t border-[#e4f0f1] pt-2 text-[12.5px] text-[#61767a] dark:border-[#1c4148] dark:text-[#98b6b9]">
                      <strong className="font-semibold text-[#0e747a] dark:text-[#4cc7ce]">
                        {copy.txQaFixesLabel}:
                      </strong>{' '}
                      {(isBn ? turn.qaIssuesBn : turn.qaIssues).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-[#d5e6e8] bg-[#f4fafa] px-6 py-5 dark:border-[#1c4148] dark:bg-[#13343a] sm:px-8">
            <h4 className="mb-3 font-mono text-[11.5px] font-bold tracking-[0.08em] text-[#0e747a] uppercase dark:text-[#4cc7ce]">
              {copy.txQaChecklistTitle}
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-[14px] leading-snug text-[#465b5f] dark:text-[#bdd2d4] md:grid-cols-2">
              {(isBn ? sample.auditChecklistBn : sample.auditChecklist).map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0e747a] dark:text-[#3fb8bf]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </article>

        <p className="prose-justify mt-5 text-[13.5px] leading-[1.68] text-[#61767a] dark:text-[#98b6b9]">
          {isBn ? sample.summaryNoteBn : sample.summaryNote}
        </p>
      </div>
    </section>
  );
}
