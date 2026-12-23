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
