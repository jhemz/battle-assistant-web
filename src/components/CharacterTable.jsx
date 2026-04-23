import {
  BowArrow,
  Crown,
  Flag,
  Search,
  Skull,
  Swords,
} from 'lucide-react'
import { useState } from 'react'
import appIcon from '../assets/appicon.png'
import baseModelsHeaderImg from '../assets/base-models-header.png'
import goldCorner from '../assets/band.png'
const STAT_COLUMNS = [
  ['F', 'fight'],
  ['S', 'strength'],
  ['D', 'defence'],
  ['A', 'attack'],
  ['W', 'wounds'],
  ['C', 'courage'],
  ['M', 'might'],
  ['W', 'will'],
  ['F', 'fate'],
]

function TraitBadge({ show, icon, label }) {
  if (!show) return null

  const IconComponent = icon

  return (
    <div
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#8e6b33] bg-[#2a2011] text-[#ead296] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
    >
      <IconComponent size={18} />
    </div>
  )
}

function CharacterPortrait({ src, alt }) {
  const [attempt, setAttempt] = useState(0)
  const separator = src?.includes('?') ? '&' : '?'
  const currentSrc = src
    ? attempt > 0
      ? `${src}${separator}retry=${attempt}`
      : src
    : appIcon

  function handleError() {
    if (!src) return

    if (attempt >= 2) {
      setAttempt(99)
      return
    }

    setAttempt((value) => value + 1)
  }

  return (
    <img
      src={attempt >= 99 ? appIcon : currentSrc}
      alt={alt}
      className="h-full w-full rounded-full object-cover"
      draggable={false}
      onError={handleError}
    />
  )
}

export default function CharacterTable({ characters, imageUrls, onCharacterSelect }) {
  if (!characters.length) {
    return (
      <div className="rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,31,22,0.95),rgba(9,24,18,0.95))] px-4 py-4 text-sm text-[#dbc898]">
        The backup loaded, but no character records were found in a format the website recognises yet.
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="rounded-[28px] border border-[#7e6632]/60 bg-[linear-gradient(180deg,rgba(13,29,22,0.98),rgba(8,21,16,0.98))] p-4 shadow-[0_30px_80px_-42px_rgba(0,0,0,0.82)]">
        <div className="relative isolate overflow-hidden rounded-[22px] border border-[#9b7d3d]/45 bg-[linear-gradient(180deg,rgba(30,29,20,0.78),rgba(24,20,14,0.88))] px-5 py-8">
          <img
            src={baseModelsHeaderImg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-60 select-none"
            style={{ objectPosition: 'center 55%' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,8,0.42),rgba(9,12,10,0.56))]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#dfbf79] to-transparent opacity-80" />
          <div className="relative text-center text-[#e2c27b]">
            <div className="text-3xl font-semibold uppercase tracking-[0.3em]">Base Models</div>
            <div className="mt-3 text-xs uppercase tracking-[0.28em] text-[#c9a761]">
              Character cards from your cloud backup
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-[16px] border border-[#8f7238]/50 bg-[linear-gradient(180deg,rgba(12,35,25,0.92),rgba(10,29,21,0.92))] px-4 py-4 text-sm text-[#d9c795] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="grid h-10 w-10 place-items-center rounded-full border border-[#8f7238]/55 bg-black/20 text-[#d9be78]">
            <Search size={18} />
          </div>
          <div>Search and summary are coming next. For now this table shows all recovered characters.</div>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <div className="hidden grid-cols-[92px_minmax(220px,1.4fr)_repeat(9,minmax(36px,1fr))_132px] items-center gap-2 rounded-[16px] border border-[#8b6b33]/70 bg-[linear-gradient(180deg,rgba(47,36,21,0.96),rgba(30,22,14,0.98))] px-5 py-4 text-[#e3c47d] shadow-[0_18px_50px_-34px_rgba(0,0,0,0.8)] md:grid">
          <div className="text-xs font-semibold uppercase tracking-[0.2em]">Model</div>
          <div className="text-xs font-semibold uppercase tracking-[0.2em]">Name</div>
          {STAT_COLUMNS.map(([label], index) => (
            <div
              key={`${label}-${index}`}
              className="flex justify-center"
            >
              <div className="grid h-8 w-8 place-items-center rounded-full border border-[#b18b4a]/65 bg-[#20160d] text-xs font-semibold">
                {label}
              </div>
            </div>
          ))}
          <div className="text-center text-xs font-semibold uppercase tracking-[0.2em]">Traits</div>
        </div>

        {characters.map((character) => {
          const imageUrl = imageUrls.get(character.id) || imageUrls.get(character.nameSlug) || appIcon

          return (
            <article
              key={character.id || character.name}
              role={onCharacterSelect ? 'button' : undefined}
              tabIndex={onCharacterSelect ? 0 : undefined}
              onClick={() => onCharacterSelect?.(character)}
              onKeyDown={(event) => {
                if (!onCharacterSelect) return
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  onCharacterSelect(character)
                }
              }}
              className="relative overflow-hidden rounded-[18px] border border-[#8f7238]/70 bg-[radial-gradient(circle_at_20%_50%,rgba(18,58,40,0.34),transparent_30%),radial-gradient(circle_at_80%_50%,rgba(24,45,34,0.18),transparent_30%),linear-gradient(180deg,rgba(13,33,24,0.98),rgba(10,27,20,0.98))] p-4 shadow-[0_18px_46px_-30px_rgba(0,0,0,0.6)] transition hover:border-[#d7bc7b]/70 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#d7bc7b]/70"
            >
              <div className="absolute inset-0 rounded-[18px] ring-1 ring-[#d7bc7b]/18" />
           
              <div className="absolute left-0 top-0 h-full w-18 opacity-80">
                <div className="absolute left-3 top-3 h-10 w-10 rounded-tl-[18px] border-l border-t border-[#c7a55f]/60" />
                <div className="absolute left-5 top-5 h-5 w-5 rounded-tl-[12px] border-l border-t border-[#c7a55f]/55" />
              </div>
<img
  src={goldCorner}
  alt=""
  className="pointer-events-none absolute left-0 top-0 w-[120px] opacity-90 select-none"
/>
              <div className="relative md:hidden">
                <div className="grid gap-4 md:grid-cols-[90px_minmax(0,1fr)]">
                  <div className="flex flex-col items-center justify-start">
                    <div className="relative flex h-[78px] w-[78px] items-center justify-center rounded-full border-[3px] border-[#8e6b33]/75 bg-white p-[3px] shadow-[0_10px_26px_-18px_rgba(0,0,0,0.6)]">
                      <CharacterPortrait key={imageUrl} src={imageUrl} alt={character.name} />
                    </div>

                    <div className="mt-3 text-center text-[#5b1607]">
                      <div className="rounded-full border border-[#8f7238]/65 bg-[rgba(45,32,17,0.72)] px-3 py-1 text-sm font-semibold tracking-tight text-[#dfbf79]">{character.pointsLabel}</div>
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <h3 className="text-2xl font-semibold tracking-tight text-[#ddb970] md:text-3xl">{character.name}</h3>
                        <p className="mt-1 text-sm leading-6 text-[#d9c99e]/78">
                          {character.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <TraitBadge show={character.hasMount} icon={Flag} label="Mounted" />
                        <TraitBadge show={character.isRanged} icon={BowArrow} label="Ranged" />
                        <TraitBadge show={character.isMelee} icon={Swords} label="Melee" />
                        <TraitBadge show={character.isHero} icon={Crown} label="Hero" />
                        <TraitBadge show={character.isTerrifying} icon={Skull} label="Terrifying" />
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-9">
                      {STAT_COLUMNS.map(([label, key], index) => {
                        const hiddenForNonHero = index >= 6 && !character.isHero

                        return (
                          <div
                            key={`${character.id}-${key}`}
                            className={hiddenForNonHero ? 'hidden sm:block opacity-40' : ''}
                          >
                            <div className="rounded-2xl border border-[#c7b28c]/60 bg-[#f8efdd] px-2 py-2 text-center shadow-sm">
                              <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7a6335]">{label}</div>
                              <div className="mt-1 text-base font-semibold text-[#3d2e18]">
                                {hiddenForNonHero ? '-' : character[key] ?? '-'}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {character.wargear.length > 0 && (
                      <div className="mt-4 rounded-2xl border border-[#8f7238]/45 bg-black/12 px-4 py-3 text-sm text-[#dccb9c]">
                        <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d3b16b]">
                          Wargear
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {character.wargear.map((item) => (
                            <span
                            key={item}
                              className="rounded-full border border-[#8f7238]/55 bg-[rgba(31,22,12,0.56)] px-3 py-1.5 text-xs font-medium text-[#e2c684]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative hidden md:grid md:grid-cols-[92px_minmax(220px,1.4fr)_repeat(9,minmax(36px,1fr))_132px] md:items-center md:gap-2">
                <div className="flex flex-col items-center">
                  <div className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-[3px] border-[#8e6b33]/75 bg-white p-[3px] shadow-[0_10px_26px_-18px_rgba(0,0,0,0.6)]">
                    <CharacterPortrait key={imageUrl} src={imageUrl} alt={character.name} />
                  </div>
                  <div className="mt-3 rounded-full border border-[#8f7238]/65 bg-[rgba(45,32,17,0.72)] px-3 py-1 text-center text-sm font-semibold tracking-tight text-[#dfbf79]">
                    {character.pointsLabel}
                  </div>
                </div>

                <div>
                  <h3 className="text-3xl font-semibold tracking-tight text-[#ddb970]">{character.name}</h3>
                  <p className="mt-1 text-sm leading-5 text-[#d9c99e]/78">
                      {character.subtitle}
                    </p>
                  {character.wargear.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {character.wargear.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#8f7238]/55 bg-[rgba(31,22,12,0.56)] px-2.5 py-1 text-[11px] font-medium text-[#e2c684]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {STAT_COLUMNS.map(([label, key], index) => {
                  const hiddenForNonHero = index >= 6 && !character.isHero

                  return (
                    <div
                      key={`${character.id}-${key}`}
                      className="flex justify-center"
                    >
                      <div className="text-center">
                        <div className="text-[2rem] leading-none font-semibold tracking-tight text-[#f0e3be] [text-shadow:0_1px_0_rgba(0,0,0,0.25)]">
                          {hiddenForNonHero ? '-' : character[key] ?? '-'}
                        </div>
                        {(label === 'S' || label === 'D') && String(character[key] || '').includes('+') && (
                          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d86d48]">bonus</div>
                        )}
                      </div>
                    </div>
                  )
                })}

                <div className="flex flex-wrap justify-end gap-2">
                  <TraitBadge show={character.hasMount} icon={Flag} label="Mounted" />
                  <TraitBadge show={character.isRanged} icon={BowArrow} label="Ranged" />
                  <TraitBadge show={character.isMelee} icon={Swords} label="Melee" />
                  <TraitBadge show={character.isHero} icon={Crown} label="Hero" />
                  <TraitBadge show={character.isTerrifying} icon={Skull} label="Terrifying" />
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
