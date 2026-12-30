import { TILE_THEMES, type TileTone } from '@/lib/tokens'

/* ============================================================================
   Visual Miniature Thumbnails (Pure UI Wireframes in authentic Glaze palettes)
   ============================================================================ */

export function MiniThumb({ slug, tone }: { slug: string; tone: TileTone }) {
  const theme = TILE_THEMES[tone] ?? TILE_THEMES.accent
  // White cards inside a white thumbnail would vanish: sit them on the page background instead.
  const bg = theme.id === 'white' ? 'var(--glaze-canvas)' : theme.bg
  const accent = theme.accent
  const soft = theme.mutedBar

  switch (slug) {
    case 'ai-studio':
    case 'ai-chat-workbench-block':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            <div className="flex flex-col gap-1.5">
              <div className="ml-auto h-3 w-3/5 rounded-full" style={{ backgroundColor: bg }} />
              <div className="h-3 w-4/5 rounded-full bg-glaze-n50" />
              <div className="h-3 w-2/3 rounded-full bg-glaze-n50" />
            </div>
            <div className="flex items-center justify-between rounded-full bg-glaze-n25 px-2.5 py-1">
              <span className="h-2 w-14 rounded-full bg-glaze-n300" />
              <span className="h-4 w-4 rounded-full" style={{ backgroundColor: accent }} />
            </div>
          </div>
          <div className="flex w-2/5 flex-col gap-1.5 rounded-item glaze-on-dark bg-glaze-ink p-2.5">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-glaze-n0/35" />
              <span className="h-1.5 w-1.5 rounded-full bg-glaze-n0/35" />
            </div>
            <div className="mt-1 h-2 w-4/5 rounded-full bg-glaze-n0/25" />
            <div className="h-2 w-3/5 rounded-full" style={{ backgroundColor: soft }} />
            <div className="h-2 w-5/6 rounded-full bg-glaze-n0/20" />
            <div className="mt-auto h-5 w-full rounded-thumb bg-glaze-n0/10" />
          </div>
        </div>
      )

    case 'analytics':
    case 'dashboard-kpi-overview-block':
      return (
        <div
          className="flex h-36 w-full flex-col gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="grid grid-cols-3 gap-2">
            <div className="h-11 rounded-[7px] bg-glaze-n0 p-2">
              <div className="h-1.5 w-6 rounded-full bg-glaze-n300" />
              <div className="mt-1.5 h-3 w-10 rounded-full bg-glaze-inverse" />
            </div>
            <div className="h-11 rounded-[7px] glaze-on-dark bg-glaze-ink p-2">
              <div className="h-1.5 w-6 rounded-full bg-glaze-n0/40" />
              <div className="mt-1.5 h-3 w-10 rounded-full bg-glaze-n0" />
            </div>
            <div className="h-11 rounded-[7px] bg-glaze-n0 p-2">
              <div className="h-1.5 w-6 rounded-full bg-glaze-n300" />
              <div className="mt-1.5 h-3 w-9 rounded-full" style={{ backgroundColor: accent }} />
            </div>
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-item bg-glaze-n0 px-3 pt-3 pb-2">
            {[36, 52, 44, 68, 58, 84, 74, 96].map((h, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-[3px]"
                style={{
                  height: `${h}%`,
                  backgroundColor: idx === 7 ? accent : soft,
                }}
              />
            ))}
          </div>
        </div>
      )

    case 'mail-desk':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-10 flex-col items-center gap-2 rounded-[7px] bg-glaze-n0 py-2.5">
            <span className="h-4 w-4 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-2.5 w-4 rounded-full bg-glaze-n100" />
            <span className="h-2.5 w-4 rounded-full bg-glaze-n100" />
            <span className="mt-auto h-4 w-4 rounded-full bg-glaze-n50" />
          </div>
          <div className="flex w-2/5 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2">
            <div className="rounded-[5px] p-1.5" style={{ backgroundColor: bg }}>
              <div className="h-2 w-3/4 rounded-full bg-glaze-inverse" />
              <div className="mt-1 h-1.5 w-1/2 rounded-full bg-glaze-n700/40" />
            </div>
            <div className="px-1.5 py-1">
              <div className="h-2 w-4/5 rounded-full bg-glaze-n300" />
            </div>
            <div className="px-1.5 py-1">
              <div className="h-2 w-2/3 rounded-full bg-glaze-n100" />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2.5">
            <div className="h-2.5 w-3/5 rounded-full bg-glaze-inverse" />
            <div className="h-2 w-full rounded-full bg-glaze-n150" />
            <div className="h-2 w-5/6 rounded-full bg-glaze-n150" />
            <div className="mt-auto ml-auto h-5 w-12 rounded-full bg-glaze-inverse" />
          </div>
        </div>
      )

    case 'network-topology':
      return (
        <div
          className="relative flex h-36 w-full items-center justify-center rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <svg viewBox="0 0 240 100" className="h-full w-full" aria-hidden="true">
            <path
              d="M 54 50 C 86 50, 86 24, 118 24 M 54 50 C 86 50, 86 76, 118 76 M 154 24 C 174 24, 174 50, 194 50 M 154 76 C 174 76, 174 50, 194 50"
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <rect x="16" y="34" width="44" height="32" rx="10" fill="var(--glaze-n0)" />
            <circle cx="38" cy="50" r="6" fill={accent} />
            <rect x="114" y="10" width="44" height="28" rx="9" fill="var(--glaze-n0)" />
            <rect x="124" y="21" width="24" height="6" rx="3" fill={soft} />
            <rect x="114" y="62" width="44" height="28" rx="9" fill="var(--glaze-n0)" />
            <rect x="124" y="73" width="24" height="6" rx="3" fill="var(--glaze-mint-500)" opacity="0.65" />
            <rect x="188" y="34" width="38" height="32" rx="10" fill="var(--glaze-inverse)" />
            <circle cx="207" cy="50" r="5" fill="var(--glaze-on-inverse)" />
          </svg>
        </div>
      )

    case 'calendar-planner':
    case 'calendar-booking-block':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="grid flex-1 grid-cols-7 gap-1 rounded-item bg-glaze-n0 p-2.5">
            {Array.from({ length: 21 }).map((_, idx) => (
              <span
                key={idx}
                className="flex items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    idx === 9 ? 'var(--glaze-inverse)' : idx === 10 || idx === 11 ? bg : 'var(--glaze-n25)',
                }}
              />
            ))}
          </div>
          <div className="flex w-20 flex-col justify-center gap-1.5 rounded-item bg-glaze-n0 p-2">
            <span className="h-5 w-full rounded-full bg-glaze-n50" />
            <span className="h-5 w-full rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-5 w-full rounded-full bg-glaze-n50" />
          </div>
        </div>
      )

    case 'smart-home':
      return (
        <div
          className="grid h-36 w-full grid-cols-3 grid-rows-2 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="col-span-2 flex items-center justify-between rounded-item bg-glaze-n0 px-3">
            <div className="flex flex-col gap-1">
              <span className="h-2 w-10 rounded-full bg-glaze-n300" />
              <span className="h-3.5 w-14 rounded-full bg-glaze-inverse" />
            </div>
            <span className="flex h-5 w-9 items-center justify-end rounded-full p-0.5" style={{ backgroundColor: accent }}>
              <span className="h-4 w-4 rounded-full bg-glaze-n0" />
            </span>
          </div>
          <div className="row-span-2 flex flex-col justify-between rounded-item glaze-on-dark bg-glaze-ink p-2.5">
            <span className="h-2 w-7 rounded-full bg-glaze-n0/40" />
            <span className="h-7 w-7 self-center rounded-full border-4 border-glaze-n0/25 border-t-glaze-n0" />
            <span className="h-2 w-8 self-center rounded-full bg-glaze-n0/50" />
          </div>
          <div className="flex items-center gap-1.5 rounded-item bg-glaze-n0 px-2.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-2 flex-1 rounded-full bg-glaze-n100" />
          </div>
          <div className="flex items-center gap-1.5 rounded-item bg-glaze-n0 px-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-glaze-peach-500" />
            <span className="h-2 flex-1 rounded-full bg-glaze-n100" />
          </div>
        </div>
      )

    case 'auth-login-block':
      return (
        <div
          className="flex h-36 w-full items-center justify-center rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-44 flex-col gap-2 rounded-control bg-glaze-n0 p-3">
            <div className="mx-auto h-5 w-5 rounded-thumb bg-glaze-inverse" />
            <div className="h-4.5 w-full rounded-full bg-glaze-n25" />
            <div className="h-4.5 w-full rounded-full bg-glaze-n25" />
            <div className="h-5 w-full rounded-full bg-glaze-inverse" />
          </div>
        </div>
      )

    case 'data-management-block':
      return (
        <div
          className="flex h-36 w-full flex-col gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="h-5 w-28 rounded-full bg-glaze-n0" />
            <span className="h-5 w-14 rounded-full bg-glaze-inverse" />
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            {[0, 1, 2].map((r) => (
              <div key={r} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-glaze-n100" />
                <span className="h-2 flex-1 rounded-full bg-glaze-n150" />
                <span
                  className="h-3.5 w-10 rounded-full"
                  style={{ backgroundColor: r === 0 ? bg : 'var(--glaze-n50)' }}
                />
              </div>
            ))}
          </div>
        </div>
      )

    case 'crm-pipeline':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          {[2, 3, 2, 1].map((count, col) => (
            <div key={col} className="flex flex-1 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-1.5">
              <span
                className="h-1.5 w-3/5 rounded-full"
                style={{ backgroundColor: col === 3 ? accent : 'var(--glaze-n300)' }}
              />
              {Array.from({ length: count }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1 rounded-[5px] p-1"
                  style={{ backgroundColor: col === 1 && idx === 0 ? bg : 'var(--glaze-n25)' }}
                >
                  <span className="h-1.5 w-4/5 rounded-full bg-glaze-n300" />
                  <span className="h-1.5 w-1/2 rounded-full bg-glaze-n150" />
                </div>
              ))}
            </div>
          ))}
        </div>
      )

    case 'settings-portal':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/4 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-3 w-full rounded-full" style={{ backgroundColor: bg }} />
            <span className="h-2 w-4/5 rounded-full bg-glaze-n100" />
            <span className="h-2 w-3/5 rounded-full bg-glaze-n100" />
            <span className="h-2 w-4/5 rounded-full bg-glaze-n100" />
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-[7px] bg-glaze-n0 p-2.5">
            {[true, false, true].map((on, row) => (
              <div key={row} className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="h-2 w-16 rounded-full bg-glaze-n300" />
                  <span className="h-1.5 w-10 rounded-full bg-glaze-n150" />
                </div>
                <span
                  className={`flex h-4 w-7 items-center rounded-full p-0.5 ${on ? 'justify-end' : 'justify-start'}`}
                  style={{ backgroundColor: on ? accent : 'var(--glaze-n150)' }}
                >
                  <span className="h-3 w-3 rounded-full bg-glaze-n0" />
                </span>
              </div>
            ))}
          </div>
        </div>
      )

    case 'auth-onboarding':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-2/5 flex-col justify-between rounded-item glaze-on-dark bg-glaze-ink p-2.5">
            <span className="h-4 w-4 rounded-[4px]" style={{ backgroundColor: accent }} />
            <div className="flex flex-col gap-1.5">
              <span className="h-2 w-4/5 rounded-full bg-glaze-n0/35" />
              <span className="h-2 w-3/5 rounded-full bg-glaze-n0/20" />
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 rounded-item bg-glaze-n0 p-2.5">
            <div className="mb-0.5 flex items-center gap-1">
              <span className="h-1.5 w-5 rounded-full" style={{ backgroundColor: accent }} />
              <span className="h-1.5 w-5 rounded-full bg-glaze-n150" />
              <span className="h-1.5 w-5 rounded-full bg-glaze-n150" />
            </div>
            <span className="h-4.5 w-full rounded-full bg-glaze-n25" />
            <span className="h-4.5 w-full rounded-full bg-glaze-n25" />
            <span className="h-5 w-full rounded-full bg-glaze-inverse" />
          </div>
        </div>
      )

    case 'admin-shell':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/4 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-3.5 w-3.5 rounded-[4px] bg-glaze-inverse" />
            <span className="h-3 w-full rounded-full" style={{ backgroundColor: bg }} />
            <span className="h-2 w-4/5 rounded-full bg-glaze-n100" />
            <span className="h-2 w-3/5 rounded-full bg-glaze-n100" />
            <span className="mt-auto h-3.5 w-3.5 rounded-full" style={{ backgroundColor: accent }} />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex h-6 items-center justify-between rounded-full bg-glaze-n0 px-2.5">
              <span className="h-2 w-14 rounded-full bg-glaze-n150" />
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: accent }} />
            </div>
            <div className="grid flex-1 grid-cols-2 gap-2">
              <div className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-2">
                <span className="h-1.5 w-8 rounded-full bg-glaze-n300" />
                <span className="h-3 w-12 rounded-full bg-glaze-inverse" />
              </div>
              <div className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-2">
                <span className="h-1.5 w-8 rounded-full bg-glaze-n300" />
                <span className="h-3 w-full rounded-full" style={{ backgroundColor: soft }} />
              </div>
            </div>
          </div>
        </div>
      )

    case 'home-network':
      return (
        <div
          className="relative flex h-36 w-full items-center justify-center rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <svg viewBox="0 0 240 100" className="h-full w-full" aria-hidden="true">
            <path
              d="M 120 34 C 120 52, 44 46, 44 64 M 120 34 L 120 64 M 120 34 C 120 52, 196 46, 196 64"
              fill="none"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <rect x="96" y="6" width="48" height="28" rx="9" fill="var(--glaze-inverse)" />
            <circle cx="120" cy="20" r="5" fill="var(--glaze-on-inverse)" />
            <rect x="20" y="64" width="48" height="28" rx="9" fill="var(--glaze-n0)" />
            <rect x="32" y="75" width="24" height="6" rx="3" fill={soft} />
            <rect x="96" y="64" width="48" height="28" rx="9" fill="var(--glaze-n0)" />
            <circle cx="120" cy="78" r="6" fill={accent} />
            <rect x="172" y="64" width="48" height="28" rx="9" fill="var(--glaze-n0)" />
            <rect x="184" y="75" width="24" height="6" rx="3" fill="var(--glaze-peach-500)" opacity="0.65" />
          </svg>
        </div>
      )

    case 'homelab':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-2 rounded-full bg-glaze-n25 px-2 py-1.5">
                <span
                  className={`h-2 w-2 rounded-full ${row === 2 ? 'bg-glaze-peach-500' : 'bg-glaze-mint-500'}`}
                />
                <span className="h-1.5 flex-1 rounded-full bg-glaze-n150" />
                <span className="h-1.5 w-6 rounded-full" style={{ backgroundColor: soft }} />
              </div>
            ))}
          </div>
          <div className="grid w-2/5 grid-cols-2 grid-rows-3 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((idx) =>
              idx === 3 ? (
                <div
                  key={idx}
                  className="flex items-center justify-center rounded-thumb glaze-on-dark bg-glaze-ink"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-glaze-n0" />
                </div>
              ) : (
                <div key={idx} className="flex items-center justify-center rounded-thumb bg-glaze-n0">
                  <span
                    className="h-2.5 w-2.5 rounded-[3px]"
                    style={{ backgroundColor: idx === 0 ? accent : soft }}
                  />
                </div>
              ),
            )}
          </div>
        </div>
      )

    case 'workspace':
      return (
        <div
          className="flex h-36 w-full flex-col gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            {[
              [0, 42],
              [18, 50],
              [44, 36],
              [58, 42],
            ].map(([start, width], row) => (
              <span
                key={row}
                className="h-2.5 rounded-full"
                style={{
                  marginLeft: `${start}%`,
                  width: `${width}%`,
                  backgroundColor: row === 1 ? accent : row === 3 ? 'var(--glaze-inverse)' : soft,
                }}
              />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['bg-glaze-mint-500', 'bg-glaze-mint-500', 'bg-glaze-peach-500'].map((dot, idx) => (
              <div key={idx} className="flex h-6 items-center gap-1.5 rounded-full bg-glaze-n0 px-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
                <span className="h-1.5 flex-1 rounded-full bg-glaze-n150" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'personal-os':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/3 flex-col items-center justify-center gap-2.5 rounded-item glaze-on-dark bg-glaze-ink p-2.5">
            <span className="h-11 w-11 rounded-full border-[5px] border-glaze-n0/25 border-t-glaze-n0 border-r-glaze-n0" />
            <span className="h-2 w-10 rounded-full bg-glaze-n0/50" />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-1 flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
              {['w-3/4', 'w-1/2', 'w-2/3'].map((width, row) => (
                <div key={row} className="flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
                    style={{ backgroundColor: row < 2 ? accent : 'var(--glaze-n100)' }}
                  />
                  <span className={`h-2 rounded-full bg-glaze-n150 ${width}`} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 rounded-[7px] bg-glaze-n0 p-2">
              {[1, 1, 0, 1, 2, 1, 0].map((level, idx) => (
                <span
                  key={idx}
                  className="h-2.5 rounded-full"
                  style={{
                    backgroundColor: level === 2 ? accent : level === 1 ? soft : 'var(--glaze-n50)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )

    case 'cloud-ops':
      return (
        <div
          className="flex h-36 w-full flex-col gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex items-center gap-[3px] rounded-[7px] bg-glaze-n0 px-2.5 py-2">
            {Array.from({ length: 24 }).map((_, idx) => (
              <span
                key={idx}
                className="h-4 flex-1 rounded-full"
                style={{
                  backgroundColor:
                    idx === 16 ? 'var(--glaze-peach-500)' : idx === 7 || idx === 8 ? soft : accent,
                }}
              />
            ))}
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            <div className="flex items-center justify-center rounded-item bg-glaze-n0">
              <span
                className="h-9 w-9 rounded-full border-4"
                style={{ borderColor: soft, borderTopColor: accent, borderRightColor: accent }}
              />
            </div>
            <div className="flex items-center justify-center rounded-item glaze-on-dark bg-glaze-ink">
              <span className="h-9 w-9 rounded-full border-4 border-glaze-n0/25 border-t-glaze-n0" />
            </div>
            <div className="flex flex-col justify-center gap-1.5 rounded-item bg-glaze-n0 px-2.5">
              <span className="h-1.5 w-full rounded-full bg-glaze-n300" />
              <span className="h-1.5 w-4/5 rounded-full bg-glaze-n150" />
              <span className="h-1.5 w-3/5 rounded-full bg-glaze-n150" />
            </div>
          </div>
        </div>
      )

    case 'project-kanban':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          {[3, 2, 2, 1].map((count, col) => (
            <div key={col} className="flex flex-1 flex-col gap-1.5 rounded-[7px] bg-glaze-n0/70 p-1.5">
              <span
                className="h-2 w-8 rounded-full"
                style={{ backgroundColor: col === 1 ? accent : soft }}
              />
              {Array.from({ length: count }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex flex-col gap-1 rounded-[5px] bg-glaze-n0 p-1.5"
                  style={
                    col === 1 && idx === 0
                      ? { rotate: '-4deg', translate: '6px 4px', boxShadow: 'var(--glaze-shadow-overlay)' }
                      : undefined
                  }
                >
                  <span className="h-1.5 w-full rounded-full bg-glaze-n300" />
                  <span className="h-1.5 w-3/5 rounded-full bg-glaze-n100" />
                </div>
              ))}
            </div>
          ))}
        </div>
      )

    case 'dashboard-builder':
      return (
        <div
          className="grid h-36 w-full grid-cols-4 grid-rows-2 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="col-span-2 flex items-end gap-1 rounded-[7px] bg-glaze-n0 p-2">
            {[40, 62, 50, 78, 66, 92].map((h, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-[3px]"
                style={{ height: `${h}%`, backgroundColor: idx === 5 ? accent : soft }}
              />
            ))}
          </div>
          <div className="rounded-[7px] glaze-on-dark bg-glaze-ink p-2">
            <span className="block h-1.5 w-6 rounded-full bg-glaze-n0/40" />
            <span className="mt-1.5 block h-3 w-9 rounded-full bg-glaze-n0" />
          </div>
          <div
            className="rounded-[7px] bg-glaze-n0 p-2 outline-2 outline-offset-[-2px] outline-dashed"
            style={{ outlineColor: accent, rotate: '5deg', boxShadow: 'var(--glaze-shadow-overlay)' }}
          >
            <span className="block h-1.5 w-6 rounded-full bg-glaze-n300" />
            <span className="mt-1.5 block h-3 w-8 rounded-full" style={{ backgroundColor: accent }} />
          </div>
          <div className="rounded-[7px] bg-glaze-n0 p-2">
            <span className="block h-1.5 w-6 rounded-full bg-glaze-n300" />
            <span className="mt-1.5 block h-3 w-9 rounded-full bg-glaze-inverse" />
          </div>
          <div className="rounded-[7px] border-2 border-dashed" style={{ borderColor: soft }} />
          <div className="col-span-2 flex flex-col justify-center gap-1.5 rounded-[7px] bg-glaze-n0 px-2.5">
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
            <span className="h-1.5 w-4/5 rounded-full" style={{ backgroundColor: soft }} />
            <span className="h-1.5 w-3/5 rounded-full bg-glaze-n150" />
          </div>
        </div>
      )

    case 'stock-terminal':
      return (
        <div
          className="grid h-36 w-full grid-cols-[1.1fr_1.6fr_1fr] gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-2">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center justify-between gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-glaze-n300" />
                <span
                  className="h-2.5 w-5 rounded-full"
                  style={{ backgroundColor: row === 2 ? 'var(--glaze-mint-300)' : 'var(--glaze-coral-300)' }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-end justify-between gap-[3px] rounded-[7px] bg-glaze-n0 p-2">
            {[
              [18, 34, true],
              [30, 30, true],
              [40, 22, false],
              [34, 36, true],
              [52, 26, true],
              [48, 20, false],
              [58, 30, true],
              [70, 24, true],
            ].map(([offset, height, rising], idx) => (
              <span key={idx} className="relative h-full flex-1">
                <span
                  className="absolute inset-x-0 mx-auto w-[5px] rounded-[2px]"
                  style={{
                    bottom: `${offset}%`,
                    height: `${height}%`,
                    backgroundColor: rising ? 'var(--glaze-coral-500)' : 'var(--glaze-mint-500)',
                  }}
                />
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-1.5 w-8 rounded-full bg-glaze-n300" />
            <span className="h-3 w-full rounded-full bg-glaze-n50" />
            <span className="h-3 w-full rounded-full bg-glaze-n50" />
            <span className="mt-auto h-4 w-full rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )

    case 'wealth-dashboard':
      return (
        <div
          className="grid h-36 w-full grid-cols-4 grid-rows-2 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="col-span-2 flex flex-col justify-between rounded-[7px] p-2" style={{ backgroundColor: soft }}>
            <span className="h-1.5 w-8 rounded-full bg-glaze-n0" />
            <span className="h-3.5 w-16 rounded-full" style={{ backgroundColor: accent }} />
          </div>
          <div className="col-span-2 row-span-2 flex items-center justify-center gap-2.5 rounded-[7px] bg-glaze-n0 p-2">
            <span
              className="h-14 w-14 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(${accent} 0 42%, ${soft} 42% 68%, var(--glaze-n300) 68% 86%, var(--glaze-n150) 86% 100%)`,
                mask: 'radial-gradient(circle, transparent 46%, #000 48%)',
                WebkitMask: 'radial-gradient(circle, transparent 46%, #000 48%)',
              }}
            />
            <span className="flex flex-col gap-1.5">
              <span className="h-1.5 w-9 rounded-full bg-glaze-n300" />
              <span className="h-1.5 w-7 rounded-full bg-glaze-n150" />
              <span className="h-1.5 w-8 rounded-full bg-glaze-n150" />
            </span>
          </div>
          <div className="col-span-2 flex flex-col justify-between rounded-[7px] glaze-on-dark bg-glaze-ink p-2">
            <span className="block h-2.5 w-4 rounded-[3px] bg-glaze-accent-300" />
            <span className="block h-1.5 w-16 rounded-full bg-glaze-n0/40" />
          </div>
        </div>
      )

    case 'landing':
      return (
        <div
          className="flex h-36 w-full flex-col justify-between rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-6 rounded-full bg-glaze-inverse" />
            <span className="ml-auto h-1.5 w-5 rounded-full bg-glaze-n0" />
            <span className="h-1.5 w-5 rounded-full bg-glaze-n0" />
            <span className="h-3 w-7 rounded-full bg-glaze-inverse" />
          </div>
          <div className="flex items-end justify-between">
            <div className="flex flex-col gap-1.5">
              <span className="h-3 w-24 rounded-full bg-glaze-inverse" />
              <span className="h-3 w-16 rounded-full bg-glaze-inverse" />
            </div>
            <span className="h-4 w-10 rounded-full" style={{ backgroundColor: accent }} />
          </div>
          <div className="grid grid-cols-7 gap-1 rounded-[7px] bg-glaze-n0 p-2">
            {[1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0].map((on, idx) => (
              <span
                key={idx}
                className="h-2.5 rounded-[3px] bg-glaze-n50"
                style={on ? { backgroundColor: soft } : undefined}
              />
            ))}
          </div>
        </div>
      )

    case 'article-reader':
      return (
        <div
          className="flex h-36 w-full justify-center gap-4 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-3/5 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-3">
            <span className="h-2.5 w-4/5 rounded-full bg-glaze-inverse" />
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
            <span className="h-1.5 w-5/6 rounded-full bg-glaze-n150" />
            <div className="flex flex-1 items-end gap-1.5 rounded-[5px] bg-glaze-n25 px-2 pt-2">
              {[70, 28, 88, 34, 60, 24].map((h, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-t-[2px] bg-glaze-n300"
                  style={{ height: `${h}%`, ...(idx % 2 ? { backgroundColor: accent } : {}) }}
                />
              ))}
            </div>
            <span className="h-1.5 w-2/3 rounded-full bg-glaze-n150" />
          </div>
          <div className="flex flex-col gap-2 pt-1">
            <span className="h-2.5 w-14 rounded-full" style={{ backgroundColor: soft }} />
            <span className="h-1.5 w-10 rounded-full bg-glaze-n0" />
            <span className="h-1.5 w-12 rounded-full bg-glaze-n0" />
          </div>
        </div>
      )

    case 'product-detail':
      return (
        <div
          className="flex h-36 w-full gap-3 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/2 items-center justify-center rounded-[7px] bg-glaze-n0">
            <span className="h-14 w-11 rounded-t-[16px] rounded-b-[7px]" style={{ backgroundColor: accent }} />
          </div>
          <div className="flex flex-1 flex-col gap-2 py-1">
            <span className="h-2.5 w-4/5 rounded-full bg-glaze-inverse" />
            <span className="h-2 w-2/5 rounded-full bg-glaze-n0" />
            <span className="mt-1 flex gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: accent }} />
              <span className="h-3.5 w-3.5 rounded-full bg-glaze-peach-500" />
              <span className="h-3.5 w-3.5 rounded-full bg-glaze-mint-500" />
            </span>
            <span className="mt-1 flex gap-1.5">
              <span className="h-4 w-7 rounded-full bg-glaze-inverse" />
              <span className="h-4 w-7 rounded-full bg-glaze-n0" />
              <span className="h-4 w-7 rounded-full bg-glaze-n0" />
            </span>
            <span className="mt-auto h-5 w-full rounded-full bg-glaze-inverse" />
          </div>
        </div>
      )

    case 'checkout':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col gap-2">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex flex-1 items-center gap-2 rounded-[7px] bg-glaze-n0 px-2.5">
                <span
                  className="h-3 w-3 rounded-full border-2 border-glaze-n300"
                  style={row === 0 ? { borderColor: accent, backgroundColor: accent } : undefined}
                />
                <span className="h-1.5 w-2/3 rounded-full bg-glaze-n150" />
              </div>
            ))}
          </div>
          <div className="flex w-2/5 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2.5">
            <span className="flex justify-between">
              <span className="h-1.5 w-8 rounded-full bg-glaze-n150" />
              <span className="h-1.5 w-4 rounded-full bg-glaze-n300" />
            </span>
            <span className="flex justify-between">
              <span className="h-1.5 w-6 rounded-full bg-glaze-n150" />
              <span className="h-1.5 w-4 rounded-full bg-glaze-n300" />
            </span>
            <span className="mt-auto h-3 w-10 rounded-full bg-glaze-inverse" />
            <span className="h-5 w-full rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )

    case 'pos-register':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            {Array.from({ length: 6 }, (_, idx) => (
              <span key={idx} className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-1.5">
                <span
                  className="h-4 w-4 rounded-[5px]"
                  style={{ backgroundColor: idx % 4 === 0 ? accent : soft }}
                />
                <span className="h-1.5 w-3/4 rounded-full bg-glaze-n150" />
              </span>
            ))}
          </div>
          <div className="flex w-1/3 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
            <span className="h-1.5 w-4/5 rounded-full bg-glaze-n150" />
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
            <span className="mt-auto h-3 w-3/5 self-end rounded-full bg-glaze-inverse" />
            <span className="flex gap-1">
              <span className="h-5 flex-1 rounded-full bg-glaze-n50" />
              <span className="h-5 flex-1 rounded-full bg-glaze-inverse" />
            </span>
          </div>
        </div>
      )

    case 'inventory':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col justify-between rounded-[7px] bg-glaze-n0 p-2.5">
            {[22, 58, 6, 84, 40].map((level, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-glaze-n300" />
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glaze-n50">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${level}%`, backgroundColor: level < 30 ? 'var(--glaze-coral-500)' : accent }}
                  />
                </span>
                <span className="h-2.5 w-5 rounded-full bg-glaze-n50" />
              </span>
            ))}
          </div>
          <div className="flex w-2/5 flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2.5">
            <span className="h-2 w-10 rounded-full bg-glaze-inverse" />
            <div className="flex flex-1 items-end gap-0.5 border-b border-dashed border-glaze-n300">
              {[92, 80, 74, 60, 48, 36].map((h, idx) => (
                <span key={idx} className="flex-1" style={{ height: `${h}%`, backgroundColor: soft }} />
              ))}
            </div>
            <span className="h-1.5 w-4/5 rounded-full bg-glaze-n150" />
          </div>
        </div>
      )

    case 'support-inbox':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/4 flex-col gap-1.5">
            {[0, 1, 2, 3].map((row) => (
              <span
                key={row}
                className="flex flex-1 items-center gap-1.5 rounded-[7px] px-1.5"
                style={row === 0 ? { backgroundColor: 'var(--glaze-n0)' } : undefined}
              >
                <span className="h-3.5 w-3.5 shrink-0 rounded-full" style={{ backgroundColor: soft }} />
                <span className="h-1.5 flex-1 rounded-full bg-glaze-n300" />
              </span>
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2.5">
            <span className="h-4 w-3/5 rounded-full bg-glaze-n50" />
            <span className="h-4 w-1/2 self-end rounded-full" style={{ backgroundColor: soft }} />
            <span className="h-4 w-2/3 rounded-full bg-glaze-n50" />
            <span className="mt-auto flex h-5 items-center justify-end rounded-full bg-glaze-n25 px-1">
              <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: accent }} />
            </span>
          </div>
          <div className="flex w-1/5 flex-col items-center gap-2 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-6 w-6 rounded-full" style={{ backgroundColor: soft }} />
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
            <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
          </div>
        </div>
      )

    case 'recruiting':
      return (
        <div
          className="flex h-36 w-full flex-col gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 1, 2, 3, 4].map((stage) => (
              <span
                key={stage}
                className={stage === 2 ? 'h-6 rounded-[5px] bg-glaze-inverse' : 'h-6 rounded-[5px] bg-glaze-n0'}
              />
            ))}
          </div>
          <div className="flex min-h-0 flex-1 gap-2">
            <div className="flex w-1/3 flex-col gap-1.5">
              <span className="flex-1 rounded-[7px]" style={{ backgroundColor: soft }} />
              <span className="flex-1 rounded-[7px] bg-glaze-n0" />
            </div>
            <div className="flex flex-1 items-center gap-2.5 rounded-[7px] bg-glaze-n0 p-2.5">
              <div className="flex flex-1 flex-col gap-1.5">
                <span className="h-2 w-2/3 rounded-full bg-glaze-inverse" />
                <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
                <span className="h-1.5 w-4/5 rounded-full bg-glaze-n150" />
              </div>
              <span
                className="h-12 w-12"
                style={{
                  backgroundColor: accent,
                  clipPath: 'polygon(50% 6%, 92% 40%, 74% 88%, 30% 78%, 12% 36%)',
                }}
              />
            </div>
          </div>
        </div>
      )

    case 'course-player':
      return (
        <div
          className="flex h-36 w-full gap-2.5 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-1 flex-col gap-2">
            <div className="flex flex-1 items-center justify-center rounded-[7px] bg-glaze-n0">
              <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
                <span className="ml-0.5 h-3 w-2.5 bg-glaze-n0" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
              </span>
            </div>
            <span className="h-1.5 w-full overflow-hidden rounded-full bg-glaze-n0">
              <span className="block h-full w-2/5 rounded-full" style={{ backgroundColor: accent }} />
            </span>
          </div>
          <div className="flex w-1/3 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2">
            {[1, 1, 2, 0, 0].map((state, idx) => (
              <span
                key={idx}
                className="flex flex-1 items-center gap-1.5 rounded-[5px] px-1"
                style={state === 2 ? { backgroundColor: soft } : undefined}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-glaze-n150"
                  style={state === 1 ? { backgroundColor: accent } : undefined}
                />
                <span className="h-1.5 flex-1 rounded-full bg-glaze-n150" />
              </span>
            ))}
          </div>
        </div>
      )

    case 'trip-planner':
      return (
        <div
          className="grid h-36 w-full grid-cols-4 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          {[3, 2, 3, 2].map((stops, day) => (
            <div key={day} className="flex flex-col gap-2 rounded-[7px] bg-glaze-n0 p-2">
              <span className="h-2 w-3/4 rounded-full bg-glaze-inverse" />
              {Array.from({ length: stops }, (_, idx) => (
                <span key={idx} className="flex items-center gap-1.5">
                  <span
                    className="h-4 w-4 shrink-0 rounded-[5px]"
                    style={{ backgroundColor: (day + idx) % 3 === 0 ? accent : soft }}
                  />
                  <span className="h-1.5 flex-1 rounded-full bg-glaze-n150" />
                </span>
              ))}
            </div>
          ))}
        </div>
      )

    case 'health-report':
      return (
        <div
          className="grid h-36 w-full grid-cols-3 grid-rows-2 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="row-span-2 flex items-center justify-center rounded-[7px]" style={{ backgroundColor: soft }}>
            <span
              className="h-14 w-14 rounded-full"
              style={{
                background: `conic-gradient(${accent} 0 82%, var(--glaze-n0) 82% 100%)`,
                mask: 'radial-gradient(circle, transparent 50%, #000 52%)',
                WebkitMask: 'radial-gradient(circle, transparent 50%, #000 52%)',
              }}
            />
          </div>
          <div className="col-span-2 flex items-end gap-1.5 rounded-[7px] bg-glaze-n0 px-2.5 pt-2.5 pb-1.5">
            {[58, 66, 48, 76, 56, 96, 44].map((h, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-[3px]"
                style={{ height: `${h}%`, backgroundColor: h > 60 ? accent : soft }}
              />
            ))}
          </div>
          <div className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-1.5 w-7 rounded-full bg-glaze-n300" />
            <span className="h-3 w-9 rounded-full bg-glaze-inverse" />
          </div>
          <div className="flex flex-col justify-between rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-1.5 w-7 rounded-full bg-glaze-n300" />
            <span className="h-3 w-7 rounded-full" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )

    case 'sql-console':
      return (
        <div
          className="flex h-36 w-full gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex w-1/4 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2">
            <span className="h-2 w-4/5 rounded-full bg-glaze-n300" />
            <span className="ml-2 h-1.5 w-3/5 rounded-full bg-glaze-n150" />
            <span className="ml-2 h-1.5 w-1/2 rounded-full bg-glaze-n150" />
            <span className="h-2 w-3/5 rounded-full bg-glaze-n300" />
            <span className="h-2 w-2/3 rounded-full bg-glaze-n300" />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="relative flex flex-1 flex-col gap-1.5 rounded-[7px] bg-glaze-n0 p-2.5">
              <span className="flex gap-1">
                <span className="h-1.5 w-6 rounded-full" style={{ backgroundColor: accent }} />
                <span className="h-1.5 w-12 rounded-full bg-glaze-n300" />
              </span>
              <span className="flex gap-1">
                <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: accent }} />
                <span className="h-1.5 w-9 rounded-full bg-glaze-n300" />
              </span>
              <span className="absolute right-2 bottom-2 h-4 w-8 rounded-full bg-glaze-inverse" />
            </div>
            <div className="grid flex-1 grid-cols-3 content-between gap-x-3 rounded-[7px] bg-glaze-n0 p-2.5">
              {Array.from({ length: 9 }, (_, idx) => (
                <span
                  key={idx}
                  className="h-1.5 rounded-full bg-glaze-n150"
                  style={idx < 3 ? { backgroundColor: soft } : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      )

    case 'music-player':
      return (
        <div className="glaze-on-dark relative flex flex-col h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <div className="flex flex-1 items-center gap-5 px-5">
            <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: accent }}>
              <span className="h-12 w-12 rounded-full bg-glaze-lilac-500" />
              <span className="absolute h-5 w-5 rounded-full" style={{ backgroundColor: bg }} />
            </span>
            <div className="flex flex-1 flex-col gap-2.5">
              <span className="h-2.5 w-3/5 rounded-full bg-glaze-n0/25" />
              <span className="h-4 w-full rounded-full bg-glaze-n0" />
              <span className="h-2.5 w-4/5 rounded-full bg-glaze-n0/25" />
            </div>
          </div>
          <div className="flex h-9 items-center gap-3 bg-glaze-ink px-5">
            <span className="h-5 w-5 rounded-full" style={{ backgroundColor: accent }} />
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glaze-n0/20">
              <span className="block h-full w-2/5 rounded-full" style={{ backgroundColor: accent }} />
            </span>
          </div>
        </div>
      )

    case 'magazine':
      return (
        <div className="flex flex-col gap-2 pt-3 h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: 'var(--glaze-peach-50)' }}>
          <span className="mx-auto h-6 w-3/5 rounded-[3px] bg-glaze-n900" />
          <span className="mx-4 h-px bg-glaze-n900" />
          <div className="flex flex-1 gap-3 px-4">
            <div className="flex w-3/5 flex-col gap-1.5 border-r border-glaze-n300 pr-3">
              <span className="flex-1" style={{ backgroundColor: accent }} />
              <span className="h-2.5 w-4/5 rounded-full bg-glaze-n900" />
            </div>
            <div className="flex flex-1 flex-col gap-1.5">
              <span className="h-6" style={{ backgroundColor: soft }} />
              <span className="h-1.5 w-full rounded-full bg-glaze-n400" />
              <span className="h-1.5 w-3/4 rounded-full bg-glaze-n400" />
            </div>
          </div>
          <span className="flex h-8 items-center bg-glaze-coral-300 px-4">
            <span className="h-2.5 w-1/2 rounded-full bg-glaze-coral-900" />
          </span>
        </div>
      )

    case 'stay-booking':
      return (
        <div className="flex flex-col gap-2.5 h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: 'var(--glaze-mint-50)' }}>
          <div className="grid h-16 grid-cols-4 grid-rows-2 gap-0.5">
            <span className="col-span-2 row-span-2" style={{ backgroundColor: accent }} />
            <span className="bg-glaze-peach-300" />
            <span className="bg-glaze-mint-300" />
            <span className="bg-glaze-sky-300" />
            <span className="bg-glaze-lemon-300" />
          </div>
          <div className="flex flex-1 gap-3 px-3.5 pb-3">
            <div className="flex flex-1 flex-col gap-2">
              <span className="h-3 w-3/4 rounded-full bg-glaze-n900" />
              <span className="h-1.5 w-1/2 rounded-full bg-glaze-n400" />
              <span className="mt-auto h-4 w-full rounded-[5px]" style={{ backgroundColor: soft }} />
            </div>
            <div className="glaze-on-dark flex w-2/5 flex-col justify-between rounded-[7px] bg-glaze-aqua-dark p-2">
              <span className="h-2.5 w-1/2 rounded-full bg-glaze-n0" />
              <span className="h-3.5 w-full rounded-full bg-glaze-lemon-300" />
            </div>
          </div>
        </div>
      )

    case 'portfolio':
      return (
        <div className="relative h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: soft }}>
          <span className="absolute top-3.5 left-4 h-5 w-2/5 rounded-[3px] bg-glaze-periwinkle-900" />
          <span className="absolute top-3 right-8 h-6 w-6 rounded-full bg-glaze-coral-500" />
          <div className="absolute inset-x-0 top-12 bottom-0 flex items-start gap-1.5 bg-glaze-rose-300 px-4 pt-2">
            <span className="h-3 w-1/4 rounded-[3px] bg-glaze-rose-900" />
          </div>
          <div className="absolute inset-x-0 top-19 bottom-0 flex items-start bg-glaze-lemon-300 px-4 pt-2">
            <span className="h-3 w-1/3 rounded-[3px] bg-glaze-lemon-900" />
          </div>
          <div className="absolute inset-x-0 top-26 bottom-0 flex items-center justify-between bg-glaze-mint-300 pl-4">
            <span className="h-3 w-1/4 rounded-[3px] bg-glaze-mint-900" />
            <span className="h-full w-2/5" style={{ backgroundColor: accent }} />
          </div>
        </div>
      )

    case 'event-invite':
      return (
        <div className="flex justify-center h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: soft }}>
          <div className="flex h-full w-2/5 flex-col bg-glaze-rose-100">
            <div className="flex flex-1 flex-col items-center justify-center gap-1.5" style={{ backgroundColor: accent }}>
              <span className="h-2.5 w-3/5 rounded-full bg-glaze-on-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-glaze-on-accent" />
              <span className="h-2.5 w-2/5 rounded-full bg-glaze-on-accent" />
            </div>
            <div className="grid h-6 grid-cols-4 items-center justify-items-center bg-glaze-coral-300">
              {Array.from({ length: 4 }, (_, idx) => (
                <span key={idx} className="h-2.5 w-3 rounded-[3px] bg-glaze-coral-900" />
              ))}
            </div>
            <div className="flex h-9 items-center justify-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full bg-glaze-peach-500" />
              <span className="h-3.5 w-3.5 rounded-full bg-glaze-lemon-500" />
              <span className="h-3.5 w-3.5 rounded-full bg-glaze-coral-500" />
            </div>
          </div>
        </div>
      )

    case 'kiosk-order':
      return (
        <div className="flex h-36 w-full flex-col gap-1.5 overflow-hidden rounded-inner bg-glaze-ink p-2">
                  <div className="flex min-h-0 flex-1 gap-1.5">
                    <div className="flex w-7 flex-col gap-1">
                      <span className="h-6 rounded-thumb bg-glaze-coral-300" />
                      <span className="mx-auto mt-1 h-3 w-3 rounded-full" style={{ backgroundColor: soft }} />
                      <span className="mx-auto mt-1 h-3 w-3 rounded-full" style={{ backgroundColor: soft }} />
                      <span className="mx-auto mt-1 h-3 w-3 rounded-full" style={{ backgroundColor: soft }} />
                    </div>
                    <div className="grid flex-1 grid-cols-3 grid-rows-2 gap-1.5 rounded-item p-1.5" style={{ backgroundColor: bg }}>
                      <span className="relative col-span-2 overflow-hidden rounded-thumb bg-glaze-coral-500">
                        <span className="absolute -top-2 right-2 h-14 w-14 rounded-full" style={{ backgroundColor: soft }} />
                      </span>
                      <span className="rounded-thumb bg-glaze-lemon-300" />
                      <span className="rounded-thumb bg-glaze-mint-300" />
                      <span className="rounded-thumb bg-glaze-rose-300" />
                      <span className="rounded-thumb" style={{ backgroundColor: accent }} />
                    </div>
                  </div>
                  <div className="flex h-5 items-center gap-1.5">
                    <span className="h-4 w-10 rounded-thumb bg-glaze-coral-300" />
                    <span className="h-4 w-10 rounded-thumb bg-glaze-lemon-300" />
                    <span className="ml-auto h-5 w-14 rounded-full" style={{ backgroundColor: accent }} />
                  </div>
                </div>
      )

    case 'design-editor':
      return (
        <div className="flex h-36 w-full flex-col gap-1.5 overflow-hidden rounded-inner bg-glaze-lilac-dark p-2">
                  <div className="flex h-3 items-center gap-1">
                    <span className="h-2.5 w-14 rounded-full" style={{ backgroundColor: soft }} />
                    <span className="ml-auto h-2.5 w-7 rounded-full" style={{ backgroundColor: accent }} />
                  </div>
                  <div className="relative flex-1 rounded-item" style={{ backgroundColor: bg }}>
                    <div className="absolute top-2 left-1/2 h-20 w-16 -translate-x-1/2 bg-glaze-lemon-100 p-1.5">
                      <span className="block h-9 w-full rounded-thumb" style={{ backgroundColor: soft }} />
                      <span className="absolute top-8 right-1 h-5 w-5 rounded-full bg-glaze-coral-500" />
                      <span className="mt-2 block h-2 w-3/5 rounded-full bg-glaze-lilac-900" />
                      <span className="mt-1 block h-1.5 w-full rounded-full" style={{ backgroundColor: accent }} />
                    </div>
                    <div className="absolute top-2 left-2 flex w-12 flex-col gap-1.5 rounded-thumb bg-glaze-n0 p-1.5">
                      <span className="h-1.5 w-full rounded-full bg-glaze-n300" />
                      <span className="h-1.5 w-4/5 rounded-full" style={{ backgroundColor: accent }} />
                      <span className="h-1.5 w-full rounded-full bg-glaze-n150" />
                      <span className="h-1.5 w-3/5 rounded-full bg-glaze-n150" />
                    </div>
                    <div className="absolute top-2 right-2 flex w-12 flex-col gap-1.5 rounded-thumb bg-glaze-n0 p-1.5">
                      <span className="h-3 w-full rounded-full bg-glaze-n100" />
                      <span className="h-3 w-full rounded-full" style={{ backgroundColor: accent }} />
                      <span className="h-3 w-full rounded-full bg-glaze-n100" />
                    </div>
                    <div className="absolute bottom-1.5 left-1/2 h-4 w-24 -translate-x-1/2 rounded-full bg-glaze-n0" />
                  </div>
                </div>
      )

    case 'factory-board':
      return (
        <div className="flex h-36 w-full flex-col overflow-hidden rounded-inner bg-glaze-sky-dark">
                  <div className="flex items-end justify-between px-3 pt-3 pb-2">
                    <span className="h-7 w-20 rounded-thumb bg-glaze-on-accent" />
                    <span className="h-5 w-12 rounded-thumb" style={{ backgroundColor: accent }} />
                  </div>
                  <span className="h-3 w-full bg-glaze-coral-500" />
                  <div className="flex justify-around pt-2">
                    {[0, 1, 2, 3, 4, 5].map((idx) => (
                      <span key={idx} className="flex flex-col items-center">
                        <span
                          className="h-6 w-6 rounded-full"
                          style={{ backgroundColor: idx === 3 ? 'var(--glaze-coral-500)' : 'var(--glaze-aqua-500)' }}
                        />
                        <span className="h-2 w-1" style={{ backgroundColor: soft }} />
                      </span>
                    ))}
                  </div>
                  <span className="h-2 w-full" style={{ backgroundColor: soft }} />
                  <div className="flex flex-1 items-end gap-1 bg-glaze-ink px-3 pt-2">
                    {[78, 92, 88, 96, 54, 84, 40, 8, 8, 8].map((h, idx) => (
                      <span
                        key={idx}
                        className="flex-1 rounded-t-[2px]"
                        style={{ height: `${h}%`, backgroundColor: idx === 4 ? 'var(--glaze-peach-500)' : idx > 6 ? 'var(--glaze-n600)' : accent }}
                      />
                    ))}
                  </div>
                </div>
      )

    case 'learning-path':
      return (
        <div className="relative flex h-36 w-full flex-col overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
                  <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
                    <path d="M0 84C50 66 90 70 130 86S210 100 240 80V144H0Z" fill="var(--glaze-peach-100)" />
                    <path d="M120 -6C120 24 164 24 164 48S96 72 88 92S124 120 136 150" fill="none" stroke={soft} strokeWidth="12" strokeLinecap="round" />
                    <rect x="78" y="6" width="84" height="16" rx="8" fill="var(--glaze-mint-700)" />
                    <circle cx="164" cy="46" r="12" fill={accent} />
                    <circle cx="124" cy="70" r="12" fill={accent} />
                    <circle cx="88" cy="94" r="15" fill="var(--glaze-peach-500)" />
                    <circle cx="116" cy="124" r="12" fill="var(--glaze-n0)" />
                    <circle cx="36" cy="46" r="16" fill={soft} />
                    <rect x="33" y="58" width="6" height="16" rx="3" fill="var(--glaze-peach-500)" />
                    <path d="M176 128L198 96L222 128Z" fill="var(--glaze-peach-300)" />
                  </svg>
                </div>
      )

    case 'dispatch-map':
      return (
        <div className="relative h-36 w-full overflow-hidden rounded-inner bg-glaze-n100">
                  <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
                    <rect x="60" y="10" width="44" height="28" rx="6" fill="var(--glaze-mint-300)" />
                    <path d="M-10 74C50 64 80 96 130 92S190 40 250 44" fill="none" stroke={soft} strokeWidth="16" />
                    <path d="M0 46H240M0 88H240M52 0V144M112 0V144M172 0V144" fill="none" stroke="var(--glaze-n0)" strokeWidth="6" />
                    <path d="M52 88H112V46H172" fill="none" stroke="var(--glaze-coral-500)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="52" cy="88" r="8" fill="var(--glaze-coral-500)" stroke="var(--glaze-n0)" strokeWidth="2" />
                    <circle cx="112" cy="20" r="7" fill="var(--glaze-periwinkle-500)" stroke="var(--glaze-n0)" strokeWidth="2" />
                    <path d="M172 46L166 38H156V26H188V38H178Z" fill={accent} />
                  </svg>
                  <span className="absolute top-2 left-2 h-4 w-20 rounded-full bg-glaze-n0/90" />
                  <span className="absolute top-2 right-2 h-14 w-12 rounded-item bg-glaze-n0/90" />
                  <div className="absolute inset-x-0 bottom-0 flex h-10 gap-1.5 rounded-t-item bg-glaze-n0/90 p-2">
                    <span className="h-full w-16 rounded-thumb bg-glaze-coral-100" />
                    <span className="h-full w-16 rounded-thumb" style={{ backgroundColor: bg }} />
                    <span className="h-full w-16 rounded-thumb" style={{ backgroundColor: bg }} />
                  </div>
                </div>
      )

    case 'video-meeting':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="9" width="52" height="8" rx="3" fill="var(--glaze-n900)" />
            <clipPath id="thumb-meet0"><rect x="14" y="24" width="45" height="42" rx="8" /></clipPath>
            <g clipPath="url(#thumb-meet0)">
            <rect x="14" y="24" width="45" height="42" rx="0" fill="var(--glaze-peach-100)" />
            <path d="M22 66C22 55 29 53 36.5 53S51 55 51 66Z" fill="var(--glaze-peach-500)" />
            <circle cx="36.5" cy="44" r="7.5" fill="var(--glaze-peach-900)" />
            <rect x="31.5" y="42" width="10" height="12" rx="5" fill="var(--glaze-peach-50)" />
            </g>
            <clipPath id="thumb-meet1"><rect x="63" y="24" width="45" height="42" rx="8" /></clipPath>
            <g clipPath="url(#thumb-meet1)">
            <rect x="63" y="24" width="45" height="42" rx="0" fill="var(--glaze-sky-100)" />
            <path d="M71 66C71 55 78 53 85.5 53S100 55 100 66Z" fill="var(--glaze-sky-500)" />
            <circle cx="85.5" cy="44" r="7.5" fill="var(--glaze-sky-900)" />
            <rect x="80.5" y="42" width="10" height="12" rx="5" fill="var(--glaze-sky-50)" />
            </g>
            <clipPath id="thumb-meet2"><rect x="112" y="24" width="45" height="42" rx="8" /></clipPath>
            <g clipPath="url(#thumb-meet2)">
            <rect x="112" y="24" width="45" height="42" rx="0" fill="var(--glaze-lilac-100)" />
            <path d="M120 66C120 55 127 53 134.5 53S149 55 149 66Z" fill="var(--glaze-lilac-500)" />
            <circle cx="134.5" cy="44" r="7.5" fill="var(--glaze-lilac-900)" />
            <rect x="129.5" y="42" width="10" height="12" rx="5" fill="var(--glaze-lilac-50)" />
            </g>
            <rect x="14" y="70" width="45" height="42" rx="8" fill="var(--glaze-n0)" />
            <rect x="15" y="71" width="43" height="40" rx="7" fill="var(--glaze-mint-500)" />
            <rect x="17" y="73" width="39" height="36" rx="5.5" fill="var(--glaze-n0)" />
            <circle cx="36.5" cy="91" r="8" fill="var(--glaze-aqua-100)" />
            <clipPath id="thumb-meet4"><rect x="63" y="70" width="45" height="42" rx="8" /></clipPath>
            <g clipPath="url(#thumb-meet4)">
            <rect x="63" y="70" width="45" height="42" rx="0" fill="var(--glaze-lemon-100)" />
            <path d="M71 112C71 101 78 99 85.5 99S100 101 100 112Z" fill="var(--glaze-lemon-500)" />
            <circle cx="85.5" cy="90" r="7.5" fill="var(--glaze-lemon-900)" />
            <rect x="80.5" y="88" width="10" height="12" rx="5" fill="var(--glaze-lemon-50)" />
            </g>
            <clipPath id="thumb-meet5"><rect x="112" y="70" width="45" height="42" rx="8" /></clipPath>
            <g clipPath="url(#thumb-meet5)">
            <rect x="112" y="70" width="45" height="42" rx="0" fill="var(--glaze-mint-300)" />
            <path d="M120 112C120 101 127 99 134.5 99S149 101 149 112Z" fill="var(--glaze-mint-500)" />
            <circle cx="134.5" cy="90" r="7.5" fill="var(--glaze-mint-900)" />
            <rect x="129.5" y="88" width="10" height="12" rx="5" fill="var(--glaze-mint-50)" />
            </g>
            <rect x="161" y="24" width="65" height="88" rx="8" fill="var(--glaze-n0)" />
            <rect x="167" y="30" width="53" height="9" rx="4.5" fill="var(--glaze-n50)" />
            <rect x="169" y="31.5" width="16" height="6" rx="3" fill="var(--glaze-n0)" />
            <circle cx="171" cy="50" r="4" fill="var(--glaze-mint-300)" />
            <rect x="179" y="47" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="179" y="52" width="36" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <circle cx="171" cy="67" r="4" fill="var(--glaze-peach-300)" />
            <rect x="179" y="64" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="179" y="69" width="30" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <circle cx="171" cy="84" r="4" fill="var(--glaze-sky-300)" />
            <rect x="179" y="81" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="179" y="86" width="38" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <circle cx="171" cy="101" r="4" fill="var(--glaze-aqua-300)" />
            <rect x="179" y="98" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="179" y="103" width="24" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="64" y="117" width="112" height="18" rx="9" fill="var(--glaze-n0)" />
            <circle cx="75" cy="126" r="5" fill="var(--glaze-n50)" />
            <circle cx="89" cy="126" r="5" fill="var(--glaze-n50)" />
            <circle cx="103" cy="126" r="5" fill="var(--glaze-n50)" />
            <circle cx="117" cy="126" r="5" fill="var(--glaze-n50)" />
            <circle cx="131" cy="126" r="5" fill="var(--glaze-n900)" />
            <circle cx="145" cy="126" r="5" fill="var(--glaze-n900)" />
            <rect x="156" y="121" width="15" height="10" rx="5" fill="var(--glaze-coral-100)" />
          </svg>
        </div>
      )

    case 'video-editor':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="34" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="196" y="8" width="30" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="48" height="60" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="33" width="16" height="12" rx="3" fill="var(--glaze-peach-300)" />
            <rect x="39" y="33" width="16" height="12" rx="3" fill="var(--glaze-mint-300)" />
            <rect x="20" y="49" width="16" height="12" rx="3" fill="var(--glaze-sky-300)" />
            <rect x="39" y="49" width="16" height="12" rx="3" fill="var(--glaze-aqua-300)" />
            <rect x="20" y="65" width="16" height="12" rx="3" fill="var(--glaze-lemon-300)" />
            <rect x="39" y="65" width="16" height="12" rx="3" fill="var(--glaze-periwinkle-300)" />
            <rect x="68" y="26" width="104" height="60" rx="8" fill="var(--glaze-n0)" />
            <clipPath id="thumb-edit"><rect x="76" y="32" width="88" height="40" rx="8" /></clipPath>
            <g clipPath="url(#thumb-edit)">
            <rect x="76" y="32" width="88" height="40" rx="0" fill="var(--glaze-sky-300)" />
            <path d="M76 60L98 44L118 58L138 46L164 62V72H76Z" fill="var(--glaze-sky-700)" />
            <rect x="76" y="64" width="88" height="8" rx="0" fill="var(--glaze-sky-900)" />
            <path d="M121 42V62H110Z" fill="var(--glaze-n0)" />
            </g>
            <circle cx="120" cy="79" r="4" fill="var(--glaze-n900)" />
            <rect x="80" y="77.5" width="18" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="142" y="77.5" width="20" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="178" y="26" width="48" height="60" rx="8" fill="var(--glaze-periwinkle-300)" />
            <rect x="184" y="33" width="36" height="32" rx="5" fill="var(--glaze-n0)" />
            <rect x="189" y="39" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="204" y="37" width="12" height="7" rx="3.5" fill="var(--glaze-n50)" />
            <rect x="189" y="49" width="27" height="5" rx="2.5" fill="var(--glaze-periwinkle-300)" />
            <rect x="189" y="57" width="27" height="5" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="14" y="92" width="212" height="60" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="98" width="206" height="8" rx="0" fill="var(--glaze-n25)" />
            <rect x="24" y="109" width="28" height="7" rx="3" fill="var(--glaze-lemon-300)" />
            <rect x="66" y="109" width="22" height="7" rx="3" fill="var(--glaze-lemon-300)" />
            <rect x="108" y="109" width="30" height="7" rx="3" fill="var(--glaze-lemon-300)" />
            <rect x="170" y="109" width="26" height="7" rx="3" fill="var(--glaze-lemon-300)" />
            <rect x="20" y="119" width="38" height="11" rx="3" fill="var(--glaze-peach-300)" />
            <rect x="59" y="119" width="32" height="11" rx="3" fill="var(--glaze-mint-300)" />
            <rect x="92" y="119" width="46" height="11" rx="3" fill="var(--glaze-sky-500)" />
            <rect x="139" y="119" width="34" height="11" rx="3" fill="var(--glaze-aqua-300)" />
            <rect x="174" y="119" width="46" height="11" rx="3" fill="var(--glaze-periwinkle-300)" />
            <rect x="20" y="133" width="200" height="8" rx="3" fill="var(--glaze-mint-100)" />
            <rect x="112" y="98" width="2" height="46" rx="23" fill="var(--glaze-n900)" />
            <rect x="109" y="97" width="8" height="6" rx="3" fill="var(--glaze-n900)" />
          </svg>
        </div>
      )

    case 'weather':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="26" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="184" y="8" width="40" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="186" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <clipPath id="thumb-sky"><rect x="14" y="26" width="148" height="62" rx="8" /></clipPath>
            <g clipPath="url(#thumb-sky)">
            <rect x="14" y="26" width="148" height="62" rx="0" fill="var(--glaze-sky-300)" />
            <circle cx="112" cy="48" r="9" fill="var(--glaze-sky-100)" />
            <circle cx="122" cy="46" r="11" fill="var(--glaze-sky-100)" />
            <circle cx="132" cy="50" r="8" fill="var(--glaze-sky-100)" />
            <rect x="108" y="49" width="30" height="9" rx="4.5" fill="var(--glaze-sky-100)" />
            <path d="M14 76L40 68L62 75L88 66L118 75L162 68V88H14Z" fill="var(--glaze-sky-500)" />
            <circle cx="20" cy="31" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="73" cy="62" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="126" cy="44" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="40" cy="75" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="93" cy="57" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="146" cy="39" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="60" cy="70" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="113" cy="52" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="27" cy="34" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="80" cy="65" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="133" cy="47" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="47" cy="78" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="100" cy="60" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="153" cy="42" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="67" cy="73" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="120" cy="55" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="34" cy="37" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="87" cy="68" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="140" cy="50" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="54" cy="32" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="107" cy="63" r="1.3" fill="var(--glaze-on-accent)" />
            <circle cx="21" cy="45" r="1.3" fill="var(--glaze-on-accent)" />
            <path d="M126 82V74H122L132 68L134 62L136 68L146 74H142V82Z" fill="var(--glaze-sky-900)" />
            <path d="M14 82C60 79 110 83 162 81V88H14Z" fill="var(--glaze-sky-900)" />
            </g>
            <rect x="21" y="33" width="20" height="12" rx="3" fill="var(--glaze-n900)" />
            <rect x="21" y="49" width="34" height="3" rx="1.5" fill="var(--glaze-n900)" />
            <rect x="168" y="26" width="58" height="62" rx="8" fill="var(--glaze-n0)" />
            <rect x="174" y="34" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="34" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="197" y="34" width="12" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="174" y="42" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="42" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="190" y="42" width="14" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="174" y="50" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="50" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="188" y="50" width="20" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="174" y="58" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="58" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="192" y="58" width="22" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="174" y="66" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="66" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="198" y="66" width="18" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="174" y="74" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="188" y="74" width="32" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="200" y="74" width="14" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="14" y="94" width="96" height="42" rx="8" fill="var(--glaze-n0)" />
            <path d="M20 116C36 120 44 118 58 108S88 106 104 112" fill="none" stroke="var(--glaze-lemon-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="48" y="126" width="5" height="4" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="55" y="123" width="5" height="7" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="62" y="121" width="5" height="9" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="69" y="122" width="5" height="8" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="76" y="125" width="5" height="5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="83" y="127" width="5" height="3" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="116" y="94" width="33" height="42" rx="8" fill="var(--glaze-peach-100)" />
            <path d="M120 126C126 108 139 108 145 126" fill="none" stroke="var(--glaze-peach-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="138" cy="113" r="4" fill="var(--glaze-peach-900)" />
            <rect x="155" y="94" width="33" height="42" rx="8" fill="var(--glaze-ink)" />
            <circle cx="171.5" cy="115" r="9" fill="var(--glaze-lemon-500)" />
            <rect x="194" y="94" width="32" height="42" rx="8" fill="var(--glaze-aqua-100)" />
            <circle cx="210" cy="115" r="10" fill="none" stroke="var(--glaze-aqua-500)" strokeWidth="1.5" strokeDasharray="2 2" />
            <path d="M206 119L214 111M214 111h-4M214 111v4" fill="none" stroke="var(--glaze-aqua-700)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'cinema-tickets':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="38" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="168" y="8" width="58" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="170" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <clipPath id="thumb-poster"><rect x="14" y="26" width="56" height="68" rx="8" /></clipPath>
            <g clipPath="url(#thumb-poster)">
            <rect x="14" y="26" width="56" height="68" rx="0" fill="var(--glaze-coral-500)" />
            <circle cx="48" cy="56" r="15" fill="var(--glaze-lemon-300)" />
            <path d="M14 68C24 62 32 74 42 68S60 62 70 68V94H14Z" fill="var(--glaze-rose-300)" />
            <path d="M14 78C24 72 32 84 42 78S60 72 70 78V94H14Z" fill="var(--glaze-coral-900)" />
            </g>
            <rect x="14" y="100" width="56" height="36" rx="8" fill="var(--glaze-peach-100)" />
            <rect x="21" y="107" width="22" height="8" rx="2.5" fill="var(--glaze-peach-900)" />
            <rect x="21" y="121" width="42" height="9" rx="4.5" fill="var(--glaze-peach-900)" />
            <rect x="76" y="26" width="150" height="18" rx="8" fill="var(--glaze-n0)" />
            <rect x="82" y="30" width="48" height="10" rx="5" fill="var(--glaze-n50)" />
            <rect x="95" y="31.5" width="12" height="7" rx="3.5" fill="var(--glaze-n0)" />
            <rect x="172" y="30" width="48" height="10" rx="5" fill="var(--glaze-n50)" />
            <rect x="196" y="31.5" width="12" height="7" rx="3.5" fill="var(--glaze-n0)" />
            <rect x="76" y="50" width="150" height="86" rx="8" fill="var(--glaze-n0)" />
            <path d="M100 56Q151 66 202 56" fill="none" stroke="var(--glaze-coral-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="88" y="56.4" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="97.4" y="58.6" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="106.8" y="60.4" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="125.6" y="62.9" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="135" y="63.6" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="144.4" y="64" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="153.8" y="64" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="163.2" y="63.6" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="172.6" y="62.9" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="191.4" y="60.4" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="200.8" y="58.6" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="210.2" y="56.4" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="88" y="65.9" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="97.4" y="68.1" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="106.8" y="69.9" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="125.6" y="72.4" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="135" y="73.1" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="144.4" y="73.5" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="153.8" y="73.5" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="163.2" y="73.1" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="172.6" y="72.4" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="191.4" y="69.9" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="200.8" y="68.1" width="6.5" height="6" rx="2" fill="var(--glaze-lemon-300)" />
            <rect x="210.2" y="65.9" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="88" y="75.4" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="97.4" y="77.6" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="106.8" y="79.4" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="125.6" y="81.9" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="135" y="82.6" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="144.4" y="83" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="153.8" y="83" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="163.2" y="82.6" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="172.6" y="81.9" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="191.4" y="79.4" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="200.8" y="77.6" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="210.2" y="75.4" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="88" y="84.9" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="97.4" y="87.1" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="106.8" y="88.9" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="125.6" y="91.4" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="135" y="92.1" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="144.4" y="92.5" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="153.8" y="92.5" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="163.2" y="92.1" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="172.6" y="91.4" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="191.4" y="88.9" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="200.8" y="87.1" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="210.2" y="84.9" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="88" y="94.4" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="97.4" y="96.6" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="106.8" y="98.4" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="125.6" y="100.9" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="135" y="101.6" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="144.4" y="102" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="153.8" y="102" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="163.2" y="101.6" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="172.6" y="100.9" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="191.4" y="98.4" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="200.8" y="96.6" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="210.2" y="94.4" width="6.5" height="6" rx="2" fill="var(--glaze-rose-300)" />
            <rect x="88" y="103.9" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="97.4" y="106.1" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="106.8" y="107.9" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="125.6" y="110.4" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="135" y="111.1" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="144.4" y="111.5" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="153.8" y="111.5" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="163.2" y="111.1" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="172.6" y="110.4" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
            <rect x="191.4" y="107.9" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="200.8" y="106.1" width="6.5" height="6" rx="2" fill="var(--glaze-peach-300)" />
            <rect x="210.2" y="103.9" width="6.5" height="6" rx="2" fill="var(--glaze-n100)" />
          </svg>
        </div>
      )

    case 'kitchen-display':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="7" width="50" height="7" rx="3" fill="var(--glaze-n900)" />
            <rect x="120" y="5" width="64" height="10" rx="5" fill="var(--glaze-n100)" />
            <rect x="122" y="6.5" width="14" height="7" rx="3.5" fill="var(--glaze-n0)" />
            <rect x="200" y="6" width="26" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="14" y="20" width="46" height="104" rx="8" fill="var(--glaze-sky-300)" />
            <rect x="20" y="28" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="30.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="31" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="39" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="41.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="42" width="20" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="50" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="52.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="53" width="15" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="61" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="63.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="64" width="17" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="72" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="74.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="75" width="12" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="83" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="85.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="86" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="94" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="96.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="97" width="14" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="105" width="34" height="8.5" rx="3" fill="var(--glaze-n0)" />
            <rect x="23" y="107.5" width="4" height="4" rx="1" fill="var(--glaze-sky-900)" />
            <rect x="30" y="108" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="66" y="20" width="49" height="64" rx="8" fill="var(--glaze-coral-100)" />
            <rect x="72" y="26" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="99" y="27.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="35" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="72" y="35" width="37" height="2.5" rx="1.25" fill="var(--glaze-coral-500)" />
            <rect x="72" y="41" width="37" height="8" rx="2.5" fill="var(--glaze-n0)" />
            <rect x="75" y="43" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="43.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="51" width="37" height="8" rx="2.5" fill="var(--glaze-n0)" />
            <rect x="75" y="53" width="4" height="4" rx="1.2" fill="var(--glaze-n900)" />
            <rect x="82" y="53.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="61" width="37" height="8" rx="2.5" fill="var(--glaze-n0)" />
            <rect x="75" y="63" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="63.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="72" width="37" height="7" rx="3.5" fill="var(--glaze-n900)" />
            <rect x="66" y="90" width="49" height="60" rx="8" fill="var(--glaze-n0)" />
            <rect x="72" y="96" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="99" y="97.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="105" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="72" y="105" width="33.30" height="2.5" rx="1.25" fill="var(--glaze-peach-500)" />
            <rect x="72" y="111" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="75" y="113" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="113.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="121" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="75" y="123" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="123.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="131" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="75" y="133" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="133.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="72" y="141" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="75" y="143" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="82" y="143.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="121.5" y="20" width="49" height="78" rx="8" fill="var(--glaze-n0)" />
            <rect x="127.5" y="26" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="154.5" y="27.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="35" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="127.5" y="35" width="25.9" height="2.5" rx="1.25" fill="var(--glaze-peach-500)" />
            <rect x="127.5" y="41" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="43" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="43.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="51" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="53" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="53.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="61" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="63" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="63.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="71" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="73" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="73.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="86" width="37" height="7" rx="3.5" fill="var(--glaze-n900)" />
            <rect x="121.5" y="104" width="49" height="46" rx="8" fill="var(--glaze-n0)" />
            <rect x="127.5" y="110" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="154.5" y="111.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="119" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="127.5" y="119" width="18.5" height="2.5" rx="1.25" fill="var(--glaze-lemon-500)" />
            <rect x="127.5" y="125" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="127" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="127.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="127.5" y="135" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="130.5" y="137" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="137.5" y="137.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="177" y="20" width="49" height="50" rx="8" fill="var(--glaze-n0)" />
            <rect x="183" y="26" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="210" y="27.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="183" y="35" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="183" y="35" width="14.8" height="2.5" rx="1.25" fill="var(--glaze-lemon-500)" />
            <rect x="183" y="41" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="186" y="43" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="193" y="43.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="183" y="58" width="37" height="7" rx="3.5" fill="var(--glaze-n900)" />
            <rect x="177" y="76" width="49" height="34" rx="8" fill="var(--glaze-n0)" />
            <rect x="183" y="82" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="210" y="83.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="183" y="91" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="183" y="91" width="7.4" height="2.5" rx="1.25" fill="var(--glaze-mint-500)" />
            <rect x="183" y="97" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="186" y="99" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="193" y="99.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="183" y="98" width="37" height="7" rx="3.5" fill="var(--glaze-n900)" />
            <rect x="177" y="116" width="49" height="34" rx="8" fill="var(--glaze-n0)" />
            <rect x="183" y="122" width="14" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="210" y="123.5" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="183" y="131" width="37" height="2.5" rx="1.25" fill="var(--glaze-n100)" />
            <rect x="183" y="131" width="3.7" height="2.5" rx="1.25" fill="var(--glaze-mint-500)" />
            <rect x="183" y="137" width="37" height="8" rx="2.5" fill="var(--glaze-n25)" />
            <rect x="186" y="139" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="193" y="139.5" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
          </svg>
        </div>
      )

    case 'patient-chart':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="8" width="212" height="20" rx="8" fill="var(--glaze-aqua-300)" />
            <circle cx="26" cy="18" r="5.5" fill="var(--glaze-n0)" />
            <rect x="36" y="14" width="24" height="8" rx="3" fill="var(--glaze-aqua-900)" />
            <rect x="196" y="12" width="24" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="34" width="140" height="48" rx="8" fill="var(--glaze-n0)" />
            <rect x="48" y="41" width="98" height="3" rx="1.5" fill="var(--glaze-aqua-500)" />
            <circle cx="52" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <circle cx="69" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <circle cx="86" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <circle cx="103" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <circle cx="120" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <circle cx="137" cy="50" r="2.6" fill="var(--glaze-aqua-300)" />
            <rect x="20" y="58" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="54" y="57" width="20" height="5" rx="2.5" fill="var(--glaze-aqua-100)" />
            <rect x="74" y="57" width="72" height="5" rx="2.5" fill="var(--glaze-aqua-300)" />
            <rect x="20" y="65.5" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="74" y="64.5" width="30" height="5" rx="2.5" fill="var(--glaze-aqua-100)" />
            <rect x="104" y="64.5" width="42" height="5" rx="2.5" fill="var(--glaze-aqua-300)" />
            <rect x="20" y="73" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="48" y="72" width="54" height="5" rx="2.5" fill="var(--glaze-aqua-100)" />
            <rect x="102" y="72" width="44" height="5" rx="2.5" fill="var(--glaze-aqua-300)" />
            <rect x="120" y="39" width="1.5" height="40" rx="20" fill="var(--glaze-n900)" />
            <rect x="160" y="34" width="66" height="48" rx="8" fill="var(--glaze-n0)" />
            <rect x="167" y="42" width="22" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="167" y="50" width="52" height="8" rx="3" fill="var(--glaze-n50)" />
            <rect x="167" y="60" width="52" height="8" rx="3" fill="var(--glaze-n50)" />
            <rect x="167" y="70" width="52" height="8" rx="3" fill="var(--glaze-n50)" />
            <rect x="14" y="88" width="67" height="48" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="95" width="16" height="7" rx="2.5" fill="var(--glaze-n900)" />
            <rect x="21" y="113" width="53" height="9" rx="1" fill="var(--glaze-aqua-100)" />
            <path d="M21 110L33 114L46 118L58 121L74 125" fill="none" stroke="var(--glaze-aqua-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="87" y="88" width="67" height="48" rx="8" fill="var(--glaze-n0)" />
            <rect x="94" y="95" width="16" height="7" rx="2.5" fill="var(--glaze-n900)" />
            <rect x="94" y="113" width="53" height="9" rx="1" fill="var(--glaze-aqua-100)" />
            <path d="M94 112L106 118L118 113L128 128L138 116L147 120" fill="none" stroke="var(--glaze-aqua-500)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="160" y="88" width="66" height="48" rx="8" fill="var(--glaze-n0)" />
            <circle cx="170" cy="98" r="3" fill="var(--glaze-aqua-100)" />
            <rect x="177" y="96.5" width="34" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <circle cx="170" cy="108" r="3" fill="var(--glaze-aqua-500)" />
            <rect x="177" y="106.5" width="26" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <circle cx="170" cy="118" r="3" fill="var(--glaze-aqua-100)" />
            <rect x="177" y="116.5" width="38" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <circle cx="170" cy="128" r="3" fill="var(--glaze-aqua-100)" />
            <rect x="177" y="126.5" width="30" height="3" rx="1.5" fill="var(--glaze-n600)" />
          </svg>
        </div>
      )

    case 'warehouse-picking':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="50" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="184" y="8" width="40" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="186" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="14" y="26" width="86" height="30" rx="8" fill="var(--glaze-lemon-300)" />
            <rect x="21" y="33" width="40" height="12" rx="3" fill="var(--glaze-lemon-900)" />
            <rect x="80" y="31" width="13" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="80" y="35.6" width="13" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="80" y="40.2" width="13" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="80" y="44.8" width="13" height="3" rx="1.5" fill="var(--glaze-lemon-900)" />
            <rect x="80" y="49.4" width="13" height="3" rx="1.5" fill="var(--glaze-lemon-500)" />
            <rect x="14" y="62" width="86" height="40" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="68" width="24" height="14" rx="4" fill="var(--glaze-n50)" />
            <rect x="25" y="72" width="9" height="7" rx="2" fill="var(--glaze-n900)" />
            <rect x="49" y="68" width="44" height="14" rx="4" fill="var(--glaze-n50)" />
            <rect x="52" y="70.5" width="10" height="9" rx="2.5" fill="var(--glaze-lemon-700)" />
            <rect x="64" y="70.5" width="10" height="9" rx="2.5" fill="var(--glaze-n0)" />
            <rect x="76" y="70.5" width="10" height="9" rx="2.5" fill="var(--glaze-n0)" />
            <rect x="21" y="87" width="18" height="10" rx="5" fill="var(--glaze-n100)" />
            <rect x="42" y="87" width="51" height="10" rx="5" fill="var(--glaze-n900)" />
            <rect x="106" y="26" width="120" height="76" rx="8" fill="var(--glaze-n0)" />
            <rect x="116" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="116" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="116" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="116" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="116" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-lemon-500)" />
            <rect x="116" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="129" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="129" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="129" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-lemon-300)" />
            <rect x="129" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="129" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="129" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="142" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="155" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="155" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-lemon-300)" />
            <rect x="155" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="155" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="155" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="155" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="168" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="168" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="168" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="168" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-lemon-300)" />
            <rect x="168" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="168" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="181" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="194" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="194" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="194" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-lemon-300)" />
            <rect x="194" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="194" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="194" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="40" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="47" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="54" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="61" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="68" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <rect x="207" y="75" width="7" height="5.5" rx="1.2" fill="var(--glaze-n100)" />
            <path d="M113 90V64M126 34V90M126 34H113M126 90H178V34H204V84" fill="none" stroke="var(--glaze-n600)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="113" cy="67" r="3" fill="var(--glaze-lemon-500)" />
            <rect x="14" y="108" width="212" height="44" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="114" width="200" height="9" rx="3" fill="var(--glaze-lemon-50)" />
            <rect x="24" y="117" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="60" y="117" width="40" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="190" y="117" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="24" y="127" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="60" y="127" width="48" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="190" y="127" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="24" y="137" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="60" y="137" width="34" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="190" y="137" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
          </svg>
        </div>
      )

    case 'year-review':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="54" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="200" y="8" width="26" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="106" height="44" rx="8" fill="var(--glaze-peach-300)" />
            <rect x="21" y="32" width="34" height="10" rx="3" fill="var(--glaze-peach-900)" />
            <path d="M21 62C32 66 36 52 48 56S66 48 76 54S92 48 113 58" fill="none" stroke="var(--glaze-peach-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="126" y="26" width="100" height="44" rx="8" fill="var(--glaze-n0)" />
            <rect x="134" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="139.4" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="144.8" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="150.2" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="155.6" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="161" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="166.4" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="171.8" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="177.2" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="182.6" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="188" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="193.4" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="198.8" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="204.2" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="209.60" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="215" y="34" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="134" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="139.4" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="144.8" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="150.2" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="155.6" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="161" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="166.4" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="171.8" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="177.2" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="182.6" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="188" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="193.4" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="198.8" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="204.2" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="209.60" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="215" y="39.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="134" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="139.4" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="144.8" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="150.2" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="155.6" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="161" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="166.4" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="171.8" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="177.2" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="182.6" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="188" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="193.4" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="198.8" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="204.2" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="209.60" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="215" y="45" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="134" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="139.4" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="144.8" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="150.2" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="155.6" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="161" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="166.4" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="171.8" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="177.2" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="182.6" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="188" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="193.4" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="198.8" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="204.2" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="209.60" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="215" y="50.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="134" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="139.4" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="144.8" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="150.2" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="155.6" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="161" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="166.4" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="171.8" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="177.2" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="182.6" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="188" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="193.4" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="198.8" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="204.2" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="209.60" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="215" y="56" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="134" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="139.4" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="144.8" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="150.2" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="155.6" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="161" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="166.4" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="171.8" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="177.2" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="182.6" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="188" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="193.4" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="198.8" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="204.2" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-n100)" />
            <rect x="209.60" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="215" y="61.5" width="4.2" height="4.2" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="14" y="76" width="86" height="76" rx="8" fill="var(--glaze-ink)" />
            <path d="M57.3 108.0L57.5 103.6L60.5 104.0L59.5 108.3Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M60.2 108.5L60.7 106.9L63.0 107.9L62.2 109.3Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M62.8 109.7L63.1 109.2L64.9 110.6L64.5 111.0Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M65.0 111.5L65.3 111.2L66.6 113.0L66.3 113.2Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M66.7 113.8L67.0 113.6L67.8 115.7L67.5 115.8Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M67.7 116.5L68.0 116.4L68.3 118.6L68.0 118.7Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M68.0 119.3L68.5 119.4L68.2 121.6L67.7 121.5Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M67.5 122.2L70.2 123.0L69.1 125.5L66.7 124.2Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M66.3 124.8L70.6 127.4L68.6 129.9L65.0 126.5Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M64.5 127.0L65.7 128.2L63.7 129.8L62.8 128.3Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M62.2 128.7L62.7 129.7L60.5 130.6L60.2 129.5Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M59.5 129.7L59.8 130.8L57.4 131.1L57.3 130.0Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M56.7 130.0L56.6 133.3L53.7 132.9L54.5 129.7Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M53.8 129.5L53.2 131.6L50.8 130.6L51.8 128.7Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M51.2 128.3L50.6 129.3L48.7 127.8L49.5 127.0Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M49.0 126.5L48.2 127.3L46.7 125.4L47.7 124.8Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M47.3 124.2L45.9 125.0L44.9 122.7L46.5 122.2Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M46.3 121.5L44.7 121.9L44.4 119.4L46.0 119.3Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M46.0 118.7L43.8 118.6L44.1 116.0L46.3 116.5Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M46.5 115.8L43.3 114.9L44.4 112.2L47.3 113.8Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M47.7 113.2L43.0 110.3L45.0 107.7L49.0 111.5Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M49.5 111.0L44.2 105.4L47.1 103.1L51.2 109.7Z" fill="var(--glaze-periwinkle-500)" />
            <path d="M51.8 109.3L47.1 100.6L51.0 99.0L53.8 108.5Z" fill="var(--glaze-lemon-500)" />
            <path d="M54.5 108.3L52.9 101.3L56.4 100.9L56.7 108.0Z" fill="var(--glaze-periwinkle-500)" />
            <rect x="106" y="76" width="58" height="60" rx="8" fill="var(--glaze-n0)" />
            <circle cx="135" cy="106" r="15" fill="none" stroke="var(--glaze-n100)" strokeWidth="7" />
            <circle cx="135" cy="106" r="15" fill="none" stroke="var(--glaze-coral-500)" strokeWidth="7" strokeDasharray="40 95" transform="rotate(-90 135 106)" />
            <circle cx="135" cy="106" r="15" fill="none" stroke="var(--glaze-periwinkle-500)" strokeWidth="7" strokeDasharray="20 95" strokeDashoffset="-43" transform="rotate(-90 135 106)" />
            <circle cx="135" cy="106" r="15" fill="none" stroke="var(--glaze-lemon-500)" strokeWidth="7" strokeDasharray="14 95" strokeDashoffset="-66" transform="rotate(-90 135 106)" />
            <rect x="170" y="76" width="56" height="27" rx="8" fill="var(--glaze-coral-100)" />
            <rect x="176" y="82" width="14" height="9" rx="2.5" fill="var(--glaze-coral-900)" />
            <circle cx="178" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="184.6" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="191.2" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="197.8" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="204.4" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="211" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <circle cx="217.6" cy="97" r="1.8" fill="var(--glaze-coral-500)" />
            <rect x="170" y="109" width="56" height="27" rx="8" fill="var(--glaze-mint-100)" />
            <rect x="176" y="116" width="16" height="8" rx="2.5" fill="var(--glaze-mint-900)" />
            <circle cx="212" cy="122" r="7.5" fill="none" stroke="var(--glaze-mint-500)" strokeWidth="3" strokeDasharray="20 48" />
          </svg>
        </div>
      )

    case 'match-center':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="32" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="140" height="110" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="33" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="37.7" r="2" fill="var(--glaze-coral-500)" />
            <rect x="30" y="36.2" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="45.4" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="50.1" r="2" fill="var(--glaze-sky-500)" />
            <rect x="30" y="48.6" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="57.8" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="62.5" r="2" fill="var(--glaze-lemon-500)" />
            <rect x="30" y="61" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="70.2" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="74.9" r="2" fill="var(--glaze-mint-500)" />
            <rect x="30" y="73.4" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="82.6" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="87.30" r="2" fill="var(--glaze-periwinkle-500)" />
            <rect x="30" y="85.80" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="95" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="99.7" r="2" fill="var(--glaze-lilac-500)" />
            <rect x="30" y="98.2" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="107.4" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="112.10" r="2" fill="var(--glaze-aqua-500)" />
            <rect x="30" y="110.60" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="119.8" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <circle cx="25" cy="124.5" r="2" fill="var(--glaze-peach-500)" />
            <rect x="30" y="123" width="13" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="56" y="39.2" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <rect x="61" y="42.4" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <path d="M48 37.7h4v12.4h-4M52 43.9h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="56" y="64" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <rect x="61" y="67.2" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <path d="M48 62.5h4v12.4h-4M52 68.7h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="56" y="88.80" width="28" height="9.5" rx="3" fill="var(--glaze-mint-100)" />
            <rect x="61" y="92" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <path d="M48 87.30000000000001h4v12.4h-4M52 93.5h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="56" y="113.60" width="28" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <rect x="61" y="116.80" width="16" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <path d="M48 112.10000000000001h4v12.4h-4M52 118.30000000000001h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="92" y="51.6" width="24" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <rect x="97" y="54.8" width="13" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M84 43.9h4v24.8h-4M88 56.3h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="92" y="101.2" width="24" height="9.5" rx="3" fill="var(--glaze-n50)" />
            <rect x="97" y="104.4" width="13" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M84 93.5h4v24.8h-4M88 105.9h4" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="122" y="74" width="26" height="14" rx="4" fill="var(--glaze-lemon-100)" />
            <path d="M116 56.3h3v49.6h-3M119 81h3" fill="none" stroke="var(--glaze-n150)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M130 55h10v6a5 5 0 0 1 -10 0ZM134 65h2v4h3v2h-8v-2h3Z" fill="var(--glaze-lemon-500)" />
            <clipPath id="thumb-score"><rect x="160" y="26" width="66" height="34" rx="8" /></clipPath>
            <g clipPath="url(#thumb-score)">
            <rect x="160" y="26" width="33" height="34" rx="0" fill="var(--glaze-periwinkle-100)" />
            <rect x="193" y="26" width="33" height="34" rx="0" fill="var(--glaze-mint-300)" />
            </g>
            <rect x="169" y="36" width="8" height="14" rx="2.5" fill="var(--glaze-periwinkle-900)" />
            <rect x="209" y="36" width="8" height="14" rx="2.5" fill="var(--glaze-mint-900)" />
            <rect x="184" y="38" width="18" height="10" rx="4" fill="var(--glaze-n900)" />
            <rect x="160" y="66" width="66" height="34" rx="8" fill="var(--glaze-n0)" />
            <rect x="167" y="74" width="24" height="3" rx="1.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="193" y="74" width="26" height="3" rx="1.5" fill="var(--glaze-mint-500)" />
            <rect x="167" y="83" width="24" height="3" rx="1.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="193" y="83" width="26" height="3" rx="1.5" fill="var(--glaze-mint-500)" />
            <rect x="167" y="92" width="24" height="3" rx="1.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="193" y="92" width="26" height="3" rx="1.5" fill="var(--glaze-mint-500)" />
            <rect x="160" y="106" width="66" height="30" rx="8" fill="var(--glaze-aqua-100)" />
            <circle cx="170" cy="115" r="3" fill="var(--glaze-n0)" />
            <rect x="177" y="113.5" width="34" height="3" rx="1.5" fill="var(--glaze-aqua-900)" />
            <circle cx="170" cy="126" r="3" fill="var(--glaze-n0)" />
            <rect x="177" y="124.5" width="34" height="3" rx="1.5" fill="var(--glaze-aqua-900)" />
          </svg>
        </div>
      )

    case 'cook-mode':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="42" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="196" y="8" width="30" height="12" rx="6" fill="var(--glaze-n900)" />
            <clipPath id="thumb-dish"><rect x="14" y="26" width="118" height="76" rx="8" /></clipPath>
            <g clipPath="url(#thumb-dish)">
            <rect x="14" y="26" width="118" height="76" rx="0" fill="var(--glaze-ink)" />
            <circle cx="73" cy="66" r="35" fill="var(--glaze-peach-500)" />
            <path d="M48 60C58 50 66 70 78 58S98 62 102 72" fill="none" stroke="var(--glaze-on-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M46 74C58 66 66 84 80 74S96 80 98 84" fill="none" stroke="var(--glaze-on-accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="64" cy="58" r="7" fill="var(--glaze-coral-500)" />
            <circle cx="80" cy="70" r="8" fill="var(--glaze-coral-500)" />
            <circle cx="66" cy="78" r="6" fill="var(--glaze-coral-500)" />
            <circle cx="90" cy="56" r="2.5" fill="var(--glaze-mint-500)" />
            <circle cx="56" cy="68" r="2.5" fill="var(--glaze-mint-500)" />
            </g>
            <rect x="138" y="26" width="88" height="76" rx="8" fill="var(--glaze-n0)" />
            <rect x="145" y="34" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="145" y="43" width="74" height="8.5" rx="3" fill="var(--glaze-n25)" />
            <rect x="148" y="45.2" width="4" height="4" rx="1.2" fill="var(--glaze-n900)" />
            <rect x="156" y="45.8" width="22" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="206" y="45.8" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="145" y="54" width="74" height="8.5" rx="3" fill="var(--glaze-n25)" />
            <rect x="148" y="56.2" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="156" y="56.8" width="28" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="206" y="56.8" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="145" y="65" width="74" height="8.5" rx="3" fill="var(--glaze-n25)" />
            <rect x="148" y="67.2" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="156" y="67.8" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="206" y="67.8" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="145" y="76" width="74" height="8.5" rx="3" fill="var(--glaze-n25)" />
            <rect x="148" y="78.2" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="156" y="78.8" width="24" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="206" y="78.8" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="145" y="87" width="74" height="8.5" rx="3" fill="var(--glaze-n25)" />
            <rect x="148" y="89.2" width="4" height="4" rx="1.2" fill="var(--glaze-n300)" />
            <rect x="156" y="89.8" width="20" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="206" y="89.8" width="9" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="14" y="108" width="48.5" height="28" rx="8" fill="var(--glaze-coral-300)" />
            <rect x="20" y="114" width="5" height="8" rx="2" fill="var(--glaze-coral-900)" />
            <rect x="20" y="126" width="18" height="3" rx="1.5" fill="var(--glaze-coral-900)" />
            <rect x="68.5" y="108" width="48.5" height="28" rx="8" fill="var(--glaze-peach-100)" />
            <rect x="74.5" y="114" width="5" height="8" rx="2" fill="var(--glaze-peach-900)" />
            <rect x="74.5" y="126" width="18" height="3" rx="1.5" fill="var(--glaze-peach-900)" />
            <rect x="123" y="108" width="48.5" height="28" rx="8" fill="var(--glaze-lemon-100)" />
            <rect x="129" y="114" width="5" height="8" rx="2" fill="var(--glaze-lemon-900)" />
            <rect x="129" y="126" width="18" height="3" rx="1.5" fill="var(--glaze-lemon-900)" />
            <rect x="177.5" y="108" width="48.5" height="28" rx="8" fill="var(--glaze-mint-100)" />
            <rect x="183.5" y="114" width="5" height="8" rx="2" fill="var(--glaze-mint-900)" />
            <rect x="183.5" y="126" width="18" height="3" rx="1.5" fill="var(--glaze-mint-900)" />
          </svg>
        </div>
      )

    case 'contract-sign':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="58" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="198" y="8" width="28" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="142" height="130" rx="8" fill="var(--glaze-n0)" />
            <rect x="22" y="34" width="60" height="24" rx="5" fill="var(--glaze-sky-100)" />
            <rect x="28" y="39" width="18" height="3" rx="1.5" fill="var(--glaze-sky-900)" />
            <rect x="28" y="46" width="48" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="88" y="34" width="60" height="24" rx="5" fill="var(--glaze-n50)" />
            <rect x="94" y="39" width="18" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <path d="M94 51c4 -7 6 4 10 -1s5 4 9 -1s6 2 10 0" fill="none" stroke="var(--glaze-n900)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="22" y="67" width="30" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="22" y="76" width="122" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="22" y="82" width="96" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="22" y="91" width="126" height="16" rx="4" fill="var(--glaze-n50)" />
            <rect x="28" y="95" width="34" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="22" y="115" width="124" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="22" y="122" width="110" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="22" y="129" width="118" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="22" y="136" width="70" height="3" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="162" y="26" width="64" height="30" rx="8" fill="var(--glaze-sky-300)" />
            <rect x="169" y="33" width="20" height="8" rx="2.5" fill="var(--glaze-sky-900)" />
            <rect x="169" y="47" width="50" height="4" rx="2" fill="var(--glaze-n0)" />
            <rect x="169" y="47" width="14" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="162" y="62" width="64" height="40" rx="8" fill="var(--glaze-n0)" />
            <circle cx="172" cy="72" r="3" fill="var(--glaze-sky-700)" />
            <rect x="179" y="70.5" width="32" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <circle cx="172" cy="82" r="3" fill="var(--glaze-sky-700)" />
            <rect x="179" y="80.5" width="26" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <circle cx="172" cy="92" r="3" fill="var(--glaze-sky-300)" />
            <rect x="179" y="90.5" width="30" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="162" y="108" width="64" height="28" rx="8" fill="var(--glaze-n0)" />
            <circle cx="172" cy="117" r="1.8" fill="var(--glaze-sky-500)" />
            <rect x="179" y="115.5" width="36" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <circle cx="172" cy="126" r="1.8" fill="var(--glaze-sky-500)" />
            <rect x="179" y="124.5" width="28" height="3" rx="1.5" fill="var(--glaze-n300)" />
          </svg>
        </div>
      )

    case 'code-review':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="62" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="196" y="8" width="30" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="52" height="56" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="33" width="20" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="20" y="42" width="40" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="20" y="55" width="40" height="8" rx="3" fill="var(--glaze-periwinkle-100)" />
            <rect x="26" y="57.5" width="24" height="3" rx="1.5" fill="var(--glaze-periwinkle-900)" />
            <rect x="26" y="66.5" width="20" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="49" width="18" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="20" y="75" width="16" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="14" y="88" width="52" height="48" rx="8" fill="var(--glaze-periwinkle-300)" />
            <rect x="20" y="96" width="16" height="4" rx="2" fill="var(--glaze-periwinkle-900)" />
            <rect x="20" y="106" width="38" height="3" rx="1.5" fill="var(--glaze-periwinkle-700)" />
            <rect x="20" y="113" width="32" height="3" rx="1.5" fill="var(--glaze-periwinkle-700)" />
            <rect x="20" y="120" width="36" height="3" rx="1.5" fill="var(--glaze-periwinkle-700)" />
            <rect x="72" y="26" width="144" height="126" rx="8" fill="var(--glaze-n0)" />
            <rect x="79" y="31" width="42" height="3" rx="1.5" fill="var(--glaze-n900)" />
            <rect x="78" y="38" width="132" height="8" rx="0" fill="var(--glaze-n25)" />
            <rect x="94" y="40.5" width="50" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="40.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="46" width="132" height="8" rx="0" fill="var(--glaze-coral-100)" />
            <rect x="94" y="48.5" width="62" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="48.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="54" width="132" height="8" rx="0" fill="var(--glaze-mint-100)" />
            <rect x="94" y="56.5" width="58" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="56.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="62" width="132" height="8" rx="0" fill="var(--glaze-n25)" />
            <rect x="82" y="64.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="70" width="132" height="8" rx="0" fill="var(--glaze-mint-100)" />
            <rect x="94" y="72.5" width="44" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="72.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="78" width="132" height="8" rx="0" fill="var(--glaze-n25)" />
            <rect x="94" y="80.5" width="70" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="80.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="86" width="132" height="8" rx="0" fill="var(--glaze-coral-100)" />
            <rect x="94" y="88.5" width="36" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="88.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="94" width="132" height="8" rx="0" fill="var(--glaze-mint-100)" />
            <rect x="94" y="96.5" width="84" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="96.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="102" width="132" height="8" rx="0" fill="var(--glaze-mint-100)" />
            <rect x="94" y="104.5" width="56" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="82" y="104.5" width="5" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="78" y="113" width="132" height="30" rx="5" fill="var(--glaze-periwinkle-50)" />
            <circle cx="87" cy="122" r="4" fill="var(--glaze-peach-300)" />
            <rect x="95" y="118" width="26" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="95" y="124" width="72" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="95" y="131" width="22" height="7" rx="3.5" fill="var(--glaze-n900)" />
            <rect x="220" y="26" width="6" height="110" rx="3" fill="var(--glaze-n0)" />
            <rect x="221.5" y="32" width="3" height="5" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="221.5" y="39" width="3" height="8" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="221.5" y="54" width="3" height="14" rx="1" fill="var(--glaze-periwinkle-500)" />
            <rect x="221.5" y="74" width="3" height="6" rx="1" fill="var(--glaze-mint-500)" />
            <rect x="221.5" y="88" width="3" height="5" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="221.5" y="96" width="3" height="18" rx="1" fill="var(--glaze-mint-500)" />
          </svg>
        </div>
      )

    case 'presenter-view':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="38" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="140" height="82" rx="8" fill="var(--glaze-n0)" />
            <clipPath id="thumb-slide"><rect x="20" y="32" width="128" height="62" rx="8" /></clipPath>
            <g clipPath="url(#thumb-slide)">
            <rect x="20" y="32" width="128" height="62" rx="0" fill="var(--glaze-sky-100)" />
            <path d="M20 70C46 58 60 84 92 76S128 80 148 70" fill="none" stroke="var(--glaze-sky-300)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 50H52L74 68H148" fill="none" stroke="var(--glaze-coral-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 82H76L124 38V32" fill="none" stroke="var(--glaze-mint-700)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 32V94" fill="none" stroke="var(--glaze-periwinkle-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M98 64L120 86H148" fill="none" stroke="var(--glaze-peach-500)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <circle cx="98" cy="65" r="6" fill="var(--glaze-n900)" />
            <circle cx="98" cy="65" r="3.5" fill="var(--glaze-n0)" />
            <rect x="27" y="38" width="42" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="20" y="98" width="8" height="6" rx="3" fill="var(--glaze-n50)" />
            <rect x="42" y="98" width="8" height="6" rx="3" fill="var(--glaze-n900)" />
            <rect x="124" y="98" width="6" height="6" rx="3" fill="var(--glaze-n50)" />
            <rect x="133" y="98" width="6" height="6" rx="3" fill="var(--glaze-n50)" />
            <rect x="142" y="98" width="6" height="6" rx="3" fill="var(--glaze-n50)" />
            <rect x="160" y="26" width="66" height="26" rx="8" fill="var(--glaze-sky-300)" />
            <rect x="167" y="33" width="26" height="12" rx="3" fill="var(--glaze-sky-900)" />
            <circle cx="212" cy="39" r="5.5" fill="var(--glaze-n900)" />
            <rect x="160" y="58" width="66" height="50" rx="8" fill="var(--glaze-n0)" />
            <rect x="167" y="67" width="50" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="167" y="75" width="44" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="167" y="83" width="52" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="167" y="91" width="30" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="14" y="114" width="50" height="30" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="131" width="4.5" height="7" rx="1" fill="var(--glaze-n150)" />
            <rect x="27.2" y="128" width="4.5" height="10" rx="1" fill="var(--glaze-n150)" />
            <rect x="33.4" y="122" width="4.5" height="16" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="39.6" y="120" width="4.5" height="18" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="45.8" y="123" width="4.5" height="15" rx="1" fill="var(--glaze-coral-500)" />
            <rect x="52" y="132" width="4.5" height="6" rx="1" fill="var(--glaze-n150)" />
            <rect x="70" y="114" width="156" height="30" rx="8" fill="var(--glaze-n0)" />
            <rect x="77" y="121" width="8" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="87" y="121" width="14" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="103" y="121" width="26" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="131" y="121" width="14" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="147" y="121" width="26" height="8" rx="2.5" fill="var(--glaze-sky-100)" />
            <rect x="175" y="121" width="24" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="201" y="121" width="18" height="8" rx="2.5" fill="var(--glaze-n50)" />
            <rect x="77" y="133" width="64" height="3" rx="1.5" fill="var(--glaze-peach-500)" />
            <rect x="143" y="133" width="14" height="3" rx="1.5" fill="var(--glaze-sky-500)" />
            <rect x="159" y="133" width="60" height="3" rx="1.5" fill="var(--glaze-n100)" />
          </svg>
        </div>
      )

    case 'exhibition':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="60" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="168" y="8" width="58" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="170" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="14" y="26" width="68" height="38" rx="8" fill="var(--glaze-periwinkle-100)" />
            <rect x="21" y="33" width="10" height="7" rx="2.5" fill="var(--glaze-periwinkle-900)" />
            <rect x="21" y="45" width="28" height="3" rx="1.5" fill="var(--glaze-periwinkle-700)" />
            <circle cx="68" cy="48" r="6" fill="var(--glaze-coral-500)" />
            <rect x="64" y="54" width="8" height="10" rx="0" fill="var(--glaze-periwinkle-300)" />
            <rect x="14" y="70" width="68" height="34" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="78" width="9" height="9" rx="0" fill="var(--glaze-lemon-300)" />
            <rect x="30" y="78" width="9" height="9" rx="0" fill="var(--glaze-periwinkle-900)" />
            <rect x="39" y="78" width="9" height="9" rx="0" fill="var(--glaze-coral-500)" />
            <rect x="48" y="78" width="9" height="9" rx="0" fill="var(--glaze-rose-300)" />
            <rect x="57" y="78" width="9" height="9" rx="0" fill="var(--glaze-periwinkle-500)" />
            <rect x="66" y="78" width="9" height="9" rx="0" fill="var(--glaze-coral-900)" />
            <path d="M21 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-coral-500)" />
            <path d="M30 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-lemon-300)" />
            <path d="M39 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-periwinkle-900)" />
            <path d="M48 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-coral-700)" />
            <path d="M57 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-lemon-100)" />
            <path d="M66 87a9 9 0 0 1 9 -9v9Z" fill="var(--glaze-rose-300)" />
            <rect x="21" y="95" width="24" height="3" rx="1.5" fill="var(--glaze-n900)" />
            <rect x="88" y="26" width="80" height="78" rx="8" fill="var(--glaze-lemon-100)" />
            <rect x="99" y="32" width="58" height="58" rx="2" fill="var(--glaze-peach-100)" />
            <circle cx="128" cy="63" r="24" fill="var(--glaze-peach-300)" />
            <circle cx="127" cy="64" r="18" fill="var(--glaze-coral-300)" />
            <circle cx="129" cy="66" r="12" fill="var(--glaze-coral-500)" />
            <circle cx="127" cy="68" r="7" fill="var(--glaze-coral-900)" />
            <rect x="95" y="95" width="20" height="3" rx="1.5" fill="var(--glaze-lemon-900)" />
            <rect x="174" y="26" width="52" height="78" rx="8" fill="var(--glaze-rose-300)" />
            <rect x="181" y="36" width="38" height="50" rx="1.5" fill="var(--glaze-n0)" />
            <rect x="183.5" y="38.5" width="33" height="45" rx="1" fill="var(--glaze-periwinkle-900)" />
            <path d="M188 59a11 11 0 0 1 22 0Z" fill="var(--glaze-lemon-300)" />
            <path d="M191 62a11 11 0 0 0 22 0Z" fill="var(--glaze-rose-300)" />
            <rect x="181" y="95" width="18" height="3" rx="1.5" fill="var(--glaze-rose-900)" />
            <rect x="14" y="110" width="50" height="40" rx="8" fill="var(--glaze-mint-100)" />
            <rect x="20" y="118" width="30" height="3" rx="1.5" fill="var(--glaze-mint-900)" />
            <circle cx="42" cy="136" r="9" fill="var(--glaze-periwinkle-500)" />
            <rect x="43" y="127" width="12" height="18" rx="0" fill="var(--glaze-coral-500)" />
            <rect x="70" y="110" width="84" height="40" rx="8" fill="var(--glaze-n0)" />
            <rect x="77" y="118" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="112" y="118" width="34" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="77" y="127" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="112" y="127" width="34" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="77" y="136" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="112" y="136" width="34" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="160" y="110" width="66" height="40" rx="8" fill="var(--glaze-n0)" />
            <rect x="167" y="119" width="16" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="194" y="115" width="25" height="9" rx="4.5" fill="var(--glaze-n50)" />
            <rect x="167" y="129" width="16" height="9" rx="2.5" fill="var(--glaze-n900)" />
            <rect x="197" y="128" width="22" height="11" rx="5.5" fill="var(--glaze-n900)" />
          </svg>
        </div>
      )

    case 'diary':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="46" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="118" y="8" width="38" height="12" rx="6" fill="var(--glaze-n0)" />
            <rect x="166" y="8" width="60" height="12" rx="6" fill="var(--glaze-n0)" />
            <rect x="180" y="12.5" width="30" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="14" y="26" width="140" height="58" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="34" width="22" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="21" y="43" width="126" height="35" rx="5" fill="var(--glaze-n25)" />
            <rect x="27" y="49" width="108" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="27" y="56" width="88" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="27" y="68" width="64" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="160" y="26" width="66" height="26" rx="8" fill="var(--glaze-mint-100)" />
            <rect x="167" y="33" width="16" height="6" rx="2" fill="var(--glaze-mint-900)" />
            <path d="M207 34v3M215 34v3M205 42q6 5 12 0" fill="none" stroke="var(--glaze-mint-900)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <clipPath id="thumb-bowl"><rect x="160" y="58" width="66" height="26" rx="8" /></clipPath>
            <g clipPath="url(#thumb-bowl)">
            <rect x="160" y="58" width="66" height="26" rx="0" fill="var(--glaze-ink)" />
            <circle cx="193" cy="74" r="15" fill="var(--glaze-peach-500)" />
            <circle cx="188" cy="72" r="4" fill="var(--glaze-coral-500)" />
            <circle cx="198" cy="76" r="4.5" fill="var(--glaze-coral-500)" />
            </g>
            <rect x="14" y="90" width="68" height="26" rx="8" fill="var(--glaze-coral-100)" />
            <rect x="21" y="101" width="2.4" height="4" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="25.4" y="99" width="2.4" height="8" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="29.8" y="97" width="2.4" height="12" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="34.2" y="99.5" width="2.4" height="7" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="38.6" y="96" width="2.4" height="14" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="43" y="98" width="2.4" height="10" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="47.40" y="100.5" width="2.4" height="5" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="51.80" y="98.5" width="2.4" height="9" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="56.2" y="96.5" width="2.4" height="13" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="60.6" y="99" width="2.4" height="8" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="65" y="101" width="2.4" height="4" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="69.4" y="100" width="2.4" height="6" rx="1.2" fill="var(--glaze-coral-500)" />
            <rect x="88" y="90" width="138" height="26" rx="8" fill="var(--glaze-peach-100)" />
            <rect x="94" y="96" width="60" height="14" rx="4" fill="var(--glaze-peach-50)" />
            <rect x="99" y="101.5" width="40" height="3" rx="1.5" fill="var(--glaze-peach-900)" />
            <rect x="160" y="96" width="60" height="14" rx="4" fill="var(--glaze-peach-50)" />
            <rect x="165" y="101.5" width="34" height="3" rx="1.5" fill="var(--glaze-peach-900)" />
            <rect x="14" y="122" width="212" height="30" rx="8" fill="var(--glaze-n0)" />
            <rect x="21" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="29.6" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="38.2" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="46.8" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="55.4" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="64" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="72.6" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="81.19" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="89.8" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="98.39" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="107" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="115.6" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="124.19" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="132.8" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="141.39" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="150" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="158.6" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="167.2" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="175.79" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="184.4" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="193" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="201.6" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-coral-300)" />
            <rect x="210.2" y="128" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="21" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="29.6" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="38.2" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="46.8" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="55.4" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="64" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="72.6" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="81.19" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="89.8" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="98.39" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="107" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="115.6" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="124.19" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="132.8" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="141.39" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="150" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="158.6" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="167.2" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="175.79" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="184.4" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="193" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-lilac-300)" />
            <rect x="201.6" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-sky-300)" />
            <rect x="210.2" y="135" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="21" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="29.6" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="38.2" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
            <rect x="46.8" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="55.4" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="64" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="72.6" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
            <rect x="81.19" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="89.8" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="98.39" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="107" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
            <rect x="115.6" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="124.19" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="132.8" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="141.39" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
            <rect x="150" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="158.6" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="167.2" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="175.79" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
            <rect x="184.4" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="193" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="201.6" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-mint-300)" />
            <rect x="210.2" y="142" width="7" height="5.5" rx="1.5" fill="var(--glaze-lemon-300)" />
          </svg>
        </div>
      )

    case 'auction':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="50" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="102" height="72" rx="8" fill="var(--glaze-sky-300)" />
            <path d="M60.2 31H69.8C69.1 36.4 81.3 39.2 81.3 48.7C81.3 60.9 73.8 67.7 73.2 82.7H56.8C56.2 67.7 48.7 60.9 48.7 48.7C48.7 39.2 60.9 36.4 60.2 31Z" fill="var(--glaze-aqua-500)" />
            <ellipse cx="65" cy="31" rx="4.8" ry="1.2" fill="var(--glaze-aqua-900)" />
            <path d="M54 42L62 50L58 62M62 50L74 46L78 56M58 62L68 72" fill="none" stroke="var(--glaze-aqua-300)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="45" y="86" width="40" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="122" y="26" width="104" height="72" rx="8" fill="var(--glaze-n0)" />
            <rect x="129" y="33" width="24" height="7" rx="3.5" fill="var(--glaze-n50)" />
            <rect x="205" y="33" width="14" height="7" rx="2.5" fill="var(--glaze-n900)" />
            <rect x="129" y="44" width="90" height="3" rx="1.5" fill="var(--glaze-n100)" />
            <rect x="129" y="44" width="20" height="3" rx="1.5" fill="var(--glaze-aqua-500)" />
            <rect x="129" y="51" width="40" height="12" rx="3" fill="var(--glaze-n900)" />
            <rect x="129" y="69" width="90" height="11" rx="5.5" fill="var(--glaze-n900)" />
            <rect x="129" y="83" width="43" height="9" rx="4.5" fill="var(--glaze-n100)" />
            <rect x="176" y="83" width="43" height="9" rx="4.5" fill="var(--glaze-aqua-100)" />
            <rect x="14" y="104" width="48.5" height="32" rx="8" fill="var(--glaze-aqua-100)" />
            <path d="M25.2 110H28.8C28.6 112.1 33.2 113.1 33.2 116.8C33.2 121.4 30.4 124.0 30.1 129.8H23.9C23.6 124.0 20.8 121.4 20.8 116.8C20.8 113.1 25.4 112.1 25.2 110Z" fill="var(--glaze-aqua-500)" />
            <ellipse cx="27" cy="110" rx="1.8" ry="0.5" fill="var(--glaze-aqua-900)" />
            <rect x="38" y="113" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="38" y="122" width="11" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="68.5" y="104" width="48.5" height="32" rx="8" fill="var(--glaze-n0)" />
            <path d="M79.7 110H83.3C83.1 112.1 87.7 113.1 87.7 116.8C87.7 121.4 84.9 124.0 84.6 129.8H78.4C78.1 124.0 75.3 121.4 75.3 116.8C75.3 113.1 79.9 112.1 79.7 110Z" fill="var(--glaze-periwinkle-500)" />
            <ellipse cx="81.5" cy="110" rx="1.8" ry="0.5" fill="var(--glaze-periwinkle-900)" />
            <rect x="92.5" y="113" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="92.5" y="122" width="11" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="123" y="104" width="48.5" height="32" rx="8" fill="var(--glaze-n0)" />
            <path d="M134.2 110H137.8C137.6 112.1 142.2 113.1 142.2 116.8C142.2 121.4 139.4 124.0 139.1 129.8H132.9C132.6 124.0 129.8 121.4 129.8 116.8C129.8 113.1 134.4 112.1 134.2 110Z" fill="var(--glaze-peach-500)" />
            <ellipse cx="136" cy="110" rx="1.8" ry="0.5" fill="var(--glaze-peach-900)" />
            <rect x="147" y="113" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="147" y="122" width="11" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="177.5" y="104" width="48.5" height="32" rx="8" fill="var(--glaze-n0)" />
            <path d="M188.7 110H192.3C192.1 112.1 196.7 113.1 196.7 116.8C196.7 121.4 193.9 124.0 193.6 129.8H187.4C187.1 124.0 184.3 121.4 184.3 116.8C184.3 113.1 188.9 112.1 188.7 110Z" fill="var(--glaze-lemon-500)" />
            <ellipse cx="190.5" cy="110" rx="1.8" ry="0.5" fill="var(--glaze-lemon-900)" />
            <rect x="201.5" y="113" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="201.5" y="122" width="11" height="3" rx="1.5" fill="var(--glaze-n300)" />
          </svg>
        </div>
      )

    case 'store-dashboard':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="44" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="178" y="9" width="48" height="10" rx="5" fill="var(--glaze-n0)" />
            <rect x="14" y="26" width="140" height="72" rx="8" fill="var(--glaze-n0)" />
            <rect x="22" y="34" width="40" height="9" rx="3" fill="var(--glaze-n900)" />
            <path d="M22 72C34 76 44 78 54 74S74 50 84 50S104 74 114 74S136 66 146 64" fill="none" stroke="var(--glaze-lilac-500)" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="22" y="82" width="28" height="10" rx="4" fill="var(--glaze-lilac-100)" />
            <rect x="54" y="82" width="28" height="10" rx="4" fill="var(--glaze-n50)" />
            <rect x="86" y="82" width="28" height="10" rx="4" fill="var(--glaze-n50)" />
            <rect x="118" y="82" width="28" height="10" rx="4" fill="var(--glaze-n50)" />
            <rect x="160" y="26" width="66" height="72" rx="8" fill="var(--glaze-lilac-300)" />
            <rect x="166" y="33" width="54" height="17" rx="5" fill="var(--glaze-n0)" />
            <rect x="171" y="38" width="26" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="171" y="43" width="14" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="166" y="54" width="54" height="17" rx="5" fill="var(--glaze-n0)" />
            <rect x="171" y="59" width="26" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="171" y="64" width="14" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="166" y="75" width="54" height="17" rx="5" fill="var(--glaze-n0)" />
            <rect x="171" y="80" width="26" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="171" y="85" width="14" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="14" y="104" width="103" height="32" rx="8" fill="var(--glaze-n0)" />
            <rect x="22" y="113" width="87" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="113" width="60" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="22" y="123" width="87" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="123" width="38" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="123" y="104" width="103" height="32" rx="8" fill="var(--glaze-n0)" />
            <rect x="131" y="113" width="87" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="131" y="113" width="74" height="4" rx="2" fill="var(--glaze-lilac-500)" />
            <rect x="131" y="123" width="87" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="131" y="123" width="52" height="4" rx="2" fill="var(--glaze-lilac-500)" />
          </svg>
        </div>
      )

    case 'ads-dashboard':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="44" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="168" y="8" width="58" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="170" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="14" y="26" width="152" height="58" rx="8" fill="var(--glaze-n0)" />
            <path d="M24 74C40 76 48 76 60 62S84 38 100 38S124 50 156 44" fill="none" stroke="var(--glaze-sky-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 76C44 77 56 74 70 66S92 56 108 58S132 54 156 62" fill="none" stroke="var(--glaze-peach-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 75C42 77 52 76 66 60S90 52 104 60S130 48 156 56" fill="none" stroke="var(--glaze-lilac-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="172" y="26" width="54" height="58" rx="8" fill="var(--glaze-sky-300)" />
            <rect x="179" y="33" width="28" height="7" rx="2.5" fill="var(--glaze-sky-900)" />
            <rect x="179" y="50" width="40" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="179" y="50" width="24" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="179" y="58" width="40" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="179" y="58" width="18" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="179" y="66" width="40" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="179" y="66" width="28" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="179" y="74" width="40" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="179" y="74" width="20" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="14" y="90" width="212" height="62" rx="8" fill="var(--glaze-n0)" />
            <rect x="20" y="95" width="200" height="9" rx="3" fill="var(--glaze-sky-50)" />
            <rect x="23" y="97" width="5" height="5" rx="1.5" fill="var(--glaze-n900)" />
            <rect x="34" y="98" width="38" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="98" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="92" y="98" width="23.79" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="140" y="98" width="14" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="164" y="98" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M184 102l8 -3l7 1l8 -5l9 2" fill="none" stroke="var(--glaze-sky-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="20" y="105" width="200" height="9" rx="3" fill="var(--glaze-sky-50)" />
            <rect x="23" y="107" width="5" height="5" rx="1.5" fill="var(--glaze-n900)" />
            <rect x="34" y="108" width="33" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="108" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="92" y="108" width="17" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="140" y="108" width="14" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="164" y="108" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M184 112l8 -3l7 1l8 -5l9 2" fill="none" stroke="var(--glaze-sky-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="23" y="117" width="5" height="5" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="34" y="118" width="28" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="118" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="92" y="118" width="21.08" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="140" y="118" width="14" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="164" y="118" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M184 122l8 -3l7 1l8 -5l9 2" fill="none" stroke="var(--glaze-sky-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="23" y="127" width="5" height="5" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="34" y="128" width="23" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="128" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="92" y="128" width="11.89" height="4" rx="2" fill="var(--glaze-sky-500)" />
            <rect x="140" y="128" width="14" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="164" y="128" width="10" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <path d="M184 132l8 -3l7 1l8 -5l9 2" fill="none" stroke="var(--glaze-sky-500)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )

    case 'hotel-dashboard':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="38" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="200" y="8" width="26" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="48.5" height="24" rx="8" fill="var(--glaze-aqua-300)" />
            <rect x="68.5" y="26" width="48.5" height="24" rx="8" fill="var(--glaze-n0)" />
            <rect x="123" y="26" width="48.5" height="24" rx="8" fill="var(--glaze-n0)" />
            <rect x="177.5" y="26" width="48.5" height="24" rx="8" fill="var(--glaze-sky-100)" />
            <rect x="20" y="32" width="12" height="6" rx="2" fill="var(--glaze-aqua-900)" />
            <rect x="74.5" y="32" width="12" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="129" y="32" width="12" height="6" rx="2" fill="var(--glaze-n900)" />
            <rect x="183.5" y="32" width="12" height="6" rx="2" fill="var(--glaze-sky-900)" />
            <rect x="20" y="42" width="36" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="20" y="42" width="28.8" height="4" rx="2" fill="var(--glaze-aqua-500)" />
            <rect x="74.5" y="42" width="36" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="74.5" y="42" width="7.2" height="4" rx="2" fill="var(--glaze-aqua-500)" />
            <rect x="129" y="42" width="36" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="129" y="42" width="9" height="4" rx="2" fill="var(--glaze-aqua-500)" />
            <rect x="183.5" y="42" width="20" height="3" rx="1.5" fill="var(--glaze-sky-700)" />
            <rect x="14" y="56" width="212" height="96" rx="8" fill="var(--glaze-n0)" />
            <rect x="92" y="56" width="14" height="88" rx="0" fill="var(--glaze-aqua-50)" />
            <rect x="22" y="62" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="73" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="84" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="95" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="106" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="117" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="22" y="128" width="10" height="3" rx="1.5" fill="var(--glaze-n600)" />
            <rect x="44" y="60" width="62" height="8" rx="4" fill="var(--glaze-aqua-300)" />
            <rect x="112" y="60" width="54" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="58" y="71" width="34" height="8" rx="4" fill="var(--glaze-periwinkle-300)" />
            <rect x="96" y="71" width="48" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="160" y="71" width="44" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="76" y="82" width="80" height="8" rx="4" fill="var(--glaze-aqua-300)" />
            <rect x="166" y="82" width="30" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="94" y="93" width="40" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="150" y="93" width="58" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="44" y="104" width="48" height="8" rx="4" fill="var(--glaze-periwinkle-300)" />
            <rect x="118" y="104" width="36" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="66" y="115" width="56" height="8" rx="4" fill="var(--glaze-aqua-300)" />
            <rect x="128" y="115" width="40" height="8" rx="4" fill="var(--glaze-sky-100)" />
            <rect x="58" y="126" width="84" height="8" rx="4" fill="var(--glaze-aqua-300)" />
            <rect x="156" y="126" width="40" height="8" rx="4" fill="var(--glaze-sky-100)" />
          </svg>
        </div>
      )

    case 'gym-dashboard':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="56" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="140" y="8" width="58" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="142" y="10" width="18" height="8" rx="4" fill="var(--glaze-n0)" />
            <rect x="202" y="8" width="24" height="12" rx="6" fill="var(--glaze-n900)" />
            <rect x="14" y="26" width="48.5" height="54" rx="8" fill="var(--glaze-mint-300)" />
            <rect x="21" y="33" width="20" height="12" rx="3" fill="var(--glaze-mint-900)" />
            <rect x="21" y="53" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="21" y="53" width="23.79" height="4" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="21" y="61" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="21" y="61" width="17" height="4" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="21" y="69" width="34" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="21" y="69" width="10.2" height="4" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="68.5" y="26" width="103" height="54" rx="8" fill="var(--glaze-n0)" />
            <rect x="78" y="62" width="6" height="10" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="87.8" y="54" width="6" height="18" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="97.6" y="58" width="6" height="14" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="107.4" y="63" width="6" height="9" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="117.2" y="56" width="6" height="16" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="127" y="48" width="6" height="24" rx="2" fill="var(--glaze-mint-500)" />
            <rect x="136.8" y="38" width="6" height="34" rx="2" fill="var(--glaze-mint-100)" />
            <rect x="146.60" y="34" width="6" height="38" rx="2" fill="var(--glaze-mint-100)" />
            <rect x="156.4" y="44" width="6" height="28" rx="2" fill="var(--glaze-mint-100)" />
            <rect x="177.5" y="26" width="48.5" height="54" rx="8" fill="var(--glaze-peach-100)" />
            <rect x="184" y="34" width="22" height="4" rx="2" fill="var(--glaze-peach-900)" />
            <rect x="184" y="44" width="35" height="8" rx="3" fill="var(--glaze-n0)" />
            <rect x="184" y="55" width="35" height="8" rx="3" fill="var(--glaze-n0)" />
            <rect x="184" y="66" width="35" height="8" rx="3" fill="var(--glaze-n0)" />
            <rect x="14" y="86" width="103" height="50" rx="8" fill="var(--glaze-n0)" />
            <rect x="22" y="94" width="24" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="22" y="106" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="40" y="106" width="34" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="104" width="17" height="7" rx="3.5" fill="var(--glaze-mint-100)" />
            <rect x="22" y="115" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="40" y="115" width="29" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="113" width="17" height="7" rx="3.5" fill="var(--glaze-mint-100)" />
            <rect x="22" y="124" width="12" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="40" y="124" width="24" height="3" rx="1.5" fill="var(--glaze-n700)" />
            <rect x="92" y="122" width="17" height="7" rx="3.5" fill="var(--glaze-mint-100)" />
            <rect x="123" y="86" width="48.5" height="50" rx="8" fill="var(--glaze-periwinkle-100)" />
            <circle cx="134" cy="98" r="4.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="143" y="96.5" width="20" height="3" rx="1.5" fill="var(--glaze-periwinkle-900)" />
            <circle cx="134" cy="111" r="4.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="143" y="109.5" width="20" height="3" rx="1.5" fill="var(--glaze-periwinkle-900)" />
            <circle cx="134" cy="124" r="4.5" fill="var(--glaze-periwinkle-500)" />
            <rect x="143" y="122.5" width="20" height="3" rx="1.5" fill="var(--glaze-periwinkle-900)" />
            <rect x="177.5" y="86" width="48.5" height="50" rx="8" fill="var(--glaze-n0)" />
            <rect x="184" y="94" width="18" height="4" rx="2" fill="var(--glaze-n900)" />
            <rect x="184" y="106" width="34" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="184" y="111" width="16" height="5" rx="2.5" fill="var(--glaze-lemon-100)" />
            <rect x="184" y="120" width="34" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="184" y="125" width="16" height="5" rx="2.5" fill="var(--glaze-lemon-100)" />
          </svg>
        </div>
      )

    case 'morning-brief':
      return (
        <div className="h-36 w-full overflow-hidden rounded-inner" style={{ backgroundColor: bg }}>
          <svg viewBox="0 0 240 144" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
            <rect x="14" y="10" width="50" height="8" rx="3" fill="var(--glaze-n900)" />
            <rect x="100" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="113" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="126" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="139" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="152" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="165" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-n50)" />
            <rect x="178" y="8" width="11" height="12" rx="5.5" fill="var(--glaze-peach-100)" />
            <rect x="204" y="8" width="22" height="12" rx="6" fill="var(--glaze-n100)" />
            <rect x="14" y="26" width="139" height="58" rx="8" fill="var(--glaze-n0)" />
            <rect x="24" y="32" width="30" height="6" rx="2.5" fill="var(--glaze-n900)" />
            <rect x="24" y="58" width="5" height="20" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="30" y="54" width="5" height="24" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="41" y="60" width="5" height="18" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="47" y="56" width="5" height="22" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="58" y="56" width="5" height="22" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="64" y="59" width="5" height="19" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="75" y="59" width="5" height="19" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="81" y="52" width="5" height="26" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="92" y="54" width="5" height="24" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="98" y="50" width="5" height="28" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="109" y="46" width="5" height="32" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="115" y="42" width="5" height="36" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="126" y="48" width="5" height="30" rx="1.5" fill="var(--glaze-n150)" />
            <rect x="132" y="40" width="5" height="38" rx="1.5" fill="var(--glaze-peach-500)" />
            <rect x="159" y="26" width="67" height="58" rx="8" fill="var(--glaze-peach-300)" />
            <rect x="165" y="33" width="55" height="20" rx="5" fill="var(--glaze-n0)" />
            <rect x="170" y="38" width="34" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="170" y="44" width="16" height="5" rx="2.5" fill="var(--glaze-peach-500)" />
            <rect x="165" y="57" width="55" height="20" rx="5" fill="var(--glaze-n0)" />
            <rect x="170" y="62" width="34" height="3" rx="1.5" fill="var(--glaze-n300)" />
            <rect x="170" y="68" width="16" height="5" rx="2.5" fill="var(--glaze-peach-500)" />
            <rect x="14" y="90" width="66.5" height="46" rx="8" fill="var(--glaze-n0)" />
            <rect x="22" y="99" width="50" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="99" width="45" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="22" y="108" width="50" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="108" width="35" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="22" y="117" width="50" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="117" width="27.50" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="22" y="126" width="50" height="4" rx="2" fill="var(--glaze-n100)" />
            <rect x="22" y="126" width="15" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="86.5" y="90" width="66.5" height="46" rx="8" fill="var(--glaze-n0)" />
            <rect x="94" y="99" width="42" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="138" y="99" width="6" height="4" rx="2" fill="var(--glaze-n150)" />
            <rect x="94" y="108" width="34" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="130" y="108" width="6" height="4" rx="2" fill="var(--glaze-n150)" />
            <rect x="94" y="117" width="26" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="122" y="117" width="6" height="4" rx="2" fill="var(--glaze-n150)" />
            <rect x="94" y="126" width="18" height="4" rx="2" fill="var(--glaze-peach-500)" />
            <rect x="114" y="126" width="6" height="4" rx="2" fill="var(--glaze-n150)" />
            <rect x="159" y="90" width="30.5" height="46" rx="8" fill="var(--glaze-sky-100)" />
            <circle cx="174" cy="106" r="7" fill="var(--glaze-lemon-500)" />
            <rect x="166" y="122" width="16" height="5" rx="2" fill="var(--glaze-sky-900)" />
            <rect x="195.5" y="90" width="30.5" height="46" rx="8" fill="var(--glaze-lemon-100)" />
            <rect x="201" y="99" width="14" height="3" rx="1.5" fill="var(--glaze-lemon-900)" />
            <rect x="201" y="107" width="18" height="3" rx="1.5" fill="var(--glaze-lemon-700)" />
            <rect x="201" y="115" width="11" height="3" rx="1.5" fill="var(--glaze-lemon-700)" />
          </svg>
        </div>
      )

    default:
      return (
        <div
          className="grid h-36 w-full grid-cols-3 gap-2 rounded-inner p-3.5"
          style={{ backgroundColor: bg }}
        >
          <div className="flex flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            <span className="h-2 w-8 rounded-full bg-glaze-n300" />
            <span className="h-4 w-full rounded-full bg-glaze-n50" />
          </div>
          <div className="flex flex-col justify-between rounded-item glaze-on-dark bg-glaze-ink p-2.5">
            <span className="h-2 w-8 rounded-full bg-glaze-n0/40" />
            <span className="h-4 w-full rounded-full bg-glaze-n0" />
          </div>
          <div className="flex flex-col justify-between rounded-item bg-glaze-n0 p-2.5">
            <span className="h-2 w-8 rounded-full bg-glaze-n300" />
            <span className="h-4 w-full rounded-full bg-glaze-n50" />
          </div>
        </div>
      )
  }
}
