import { Search, UserCircle2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import appIcon from '../assets/appicon.png'
import baseModelsHeaderImg from '../assets/base-models-header.png'
import { getCharacterDisplayIcons, getFilterIcons } from '../utils/characterDisplayIcons'
import { resolveCharacterImageSources } from '../utils/supabaseCharacters'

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

const FILTERS = getFilterIcons()

function CharacterPortrait({ sources, alt }) {
  const [sourceIndex, setSourceIndex] = useState(0)
  const currentSrc = sources?.[sourceIndex] || appIcon

  function handleError() {
    if (!sources?.length) return

    if (sourceIndex >= sources.length - 1) {
      setSourceIndex(sources.length)
      return
    }

    setSourceIndex((value) => value + 1)
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      className="h-full w-full rounded-full object-cover"
      draggable={false}
      onError={handleError}
    />
  )
}

function FilterPill({ filter, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`grid h-[46px] w-[46px] place-items-center rounded-[8px] border transition ${
        active
          ? 'border-[#c99b45] bg-[linear-gradient(180deg,#d8b565,#9c6f25)] text-[#171009] shadow-[0_0_0_1px_rgba(215,178,99,0.28),0_14px_30px_-22px_rgba(230,190,98,0.95)]'
          : 'border-[#4f452c] bg-[linear-gradient(180deg,rgba(18,22,19,0.92),rgba(8,11,10,0.96))] hover:border-[#9f7731]'
      }`}
      title={filter.label}
      aria-pressed={active}
    >
      {filter.src ? (
        <img src={filter.src} alt="" className="h-9 w-9 rounded-full object-contain" draggable={false} />
      ) : (
        <span className={`text-[0.64rem] font-semibold uppercase tracking-[0.14em] ${active ? 'text-[#211508]' : 'text-[#f0dcad]'}`}>All</span>
      )}
    </button>
  )
}

function StatSeal({ label, value }) {
  return (
    <div className="min-w-[30px] text-center">
      <div className="mx-auto grid h-7 w-7 place-items-center rounded-[7px] border border-[#6d5529] bg-[linear-gradient(180deg,rgba(26,28,22,0.98),rgba(11,12,10,0.98))] text-[0.7rem] font-semibold text-[#d8bc6f] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        {label}
      </div>
      <div className="mt-1 text-[0.88rem] font-semibold leading-none tracking-tight text-[#f0dec0]">
        {value ?? '-'}
      </div>
    </div>
  )
}

function CharacterIconRow({ icons }) {
  if (!icons.length) return null

  return (
    <div className="mt-3 flex flex-wrap gap-1.5">
      {icons.map((icon) => (
        <div
          key={icon.key}
          title={icon.label}
          className="grid h-[34px] w-[34px] place-items-center rounded-[8px] border border-[#51442a] bg-[linear-gradient(180deg,rgba(20,24,20,0.96),rgba(8,10,9,0.98))]"
        >
          <img src={icon.src} alt="" className="h-[26px] w-[26px] rounded-full object-contain" draggable={false} />
        </div>
      ))}
    </div>
  )
}

function matchesFilter(character, filter) {
  switch (filter) {
    case 'mount':
      return character.hasMount
    case 'ranged':
      return character.isRanged
    case 'melee':
      return character.isMelee
    case 'hero':
      return character.isHero
    case 'terrifying':
      return character.isTerrifying
    default:
      return true
  }
}

export default function CharacterTable({
  characters,
  imageUrls,
  onCharacterSelect,
  selectedCharacterId = null,
  fillHeight = false,
}) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredCharacters = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return (characters ?? []).filter((character) => {
      if (!matchesFilter(character, activeFilter)) return false

      if (!needle) return true

      const haystack = [
        character.name,
        character.subtitle,
        ...(character.wargear ?? []),
        ...(character.powers ?? []).map((power) => power.name),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return haystack.includes(needle)
    })
  }, [activeFilter, characters, query])

  if (!characters.length) {
    return (
      <div className="rounded-2xl border border-[#8f7238]/55 bg-[linear-gradient(180deg,rgba(12,31,22,0.95),rgba(9,24,18,0.95))] px-4 py-4 text-sm text-[#dbc898]">
        The backup loaded, but no character records were found in a format the website recognises yet.
      </div>
    )
  }

  return (
    <div className={`w-full ${fillHeight ? 'xl:h-full' : ''}`}>
      <div
        className={`overflow-hidden rounded-[12px] border border-[#3b3424] bg-[radial-gradient(circle_at_50%_0%,rgba(168,128,50,0.09),transparent_34%),linear-gradient(180deg,#07100d,#030706)] shadow-[0_34px_90px_-54px_rgba(0,0,0,0.98)] ${
          fillHeight ? 'xl:flex xl:h-full xl:flex-col' : ''
        }`}
      >
        <div className="relative isolate overflow-hidden border-b border-[#332c1f] px-4 py-5 sm:px-5">
          <img
            src={baseModelsHeaderImg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 select-none"
            style={{ objectPosition: 'center 42%' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,6,0.62),rgba(3,7,6,0.84),rgba(4,8,7,0.96))]" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[8px] border border-[#5d4a26] bg-black/30 text-[#d8bc6f]">
                <UserCircle2 size={19} />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d8bc6f]">Catalogue</div>
                <div className="mt-1 text-2xl font-semibold uppercase tracking-[0.12em] text-[#f5e9c8]">
                  Base Models
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {FILTERS.map((filter) => (
                <FilterPill
                  key={filter.key}
                  filter={filter}
                  active={activeFilter === filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                />
              ))}
            </div>

            <div className="mt-5 rounded-[8px] border border-[#3e3625] bg-[linear-gradient(180deg,rgba(11,15,13,0.88),rgba(5,7,6,0.94))] px-3 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <label className="flex items-center gap-3">
                <Search size={18} className="shrink-0 text-[#d8bc6f]" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search models..."
                  className="w-full bg-transparent text-sm text-[#f4ead1] outline-none placeholder:text-[#72654f]"
                />
              </label>
            </div>
          </div>
        </div>

        <div className={`px-3 pb-4 pt-3 sm:px-4 sm:pb-5 ${fillHeight ? 'xl:min-h-0 xl:flex-1' : ''}`}>
          {filteredCharacters.length ? (
            <div className={`space-y-2.5 ${fillHeight ? 'xl:h-full xl:overflow-y-auto xl:pr-1' : ''}`}>
              {filteredCharacters.map((character) => {
                const imageSources = resolveCharacterImageSources(character, imageUrls)
                const displayIcons = getCharacterDisplayIcons(character)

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
                    className={`relative overflow-hidden rounded-[8px] border bg-[radial-gradient(circle_at_20%_24%,rgba(90,71,31,0.1),transparent_22%),linear-gradient(180deg,rgba(12,16,14,0.98),rgba(6,8,7,0.99))] px-3 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-[#d6ae61]/65 ${
                      selectedCharacterId === character.id
                        ? 'border-[#c99b45] shadow-[0_0_0_1px_rgba(210,170,91,0.24),inset_3px_0_0_rgba(210,170,91,0.75)]'
                        : 'border-[#352f22] hover:border-[#8b6a32] hover:brightness-110'
                    }`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_100%,rgba(120,88,37,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_35%)]" />

                    <div className="relative grid gap-3 sm:grid-cols-[74px_minmax(0,1fr)] sm:items-start">
                      <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-center sm:justify-start">
                        <div className="flex h-[62px] w-[62px] items-center justify-center rounded-[10px] border border-[#7a5b28] bg-black/45 p-[3px] shadow-[0_16px_32px_-18px_rgba(0,0,0,0.72)] sm:h-[68px] sm:w-[68px]">
                          <CharacterPortrait key={imageSources.join('|')} sources={imageSources} alt={character.name} />
                        </div>

                        <div className="text-center text-[0.9rem] font-semibold leading-none tracking-tight text-[#d8bc6f] sm:mt-1">
                          ({character.pointsLabel.replace(' pts', 'pts')})
                        </div>

                        {displayIcons[0] && (
                          <div className="hidden sm:mt-1 sm:grid sm:h-[34px] sm:w-[34px] sm:place-items-center sm:rounded-[8px] sm:border sm:border-[#51442a] sm:bg-[linear-gradient(180deg,rgba(20,24,20,0.96),rgba(8,10,9,0.98))]">
                            <img src={displayIcons[0].src} alt="" className="h-[26px] w-[26px] rounded-full object-contain" draggable={false} />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-col gap-1.5">
                          <h3 className="truncate pr-2 text-[1.08rem] font-semibold uppercase leading-none tracking-[0.06em] text-[#f5e7c6] sm:text-[1.18rem]">
                            {character.name}
                          </h3>
                          <div className="text-[0.64rem] uppercase tracking-[0.16em] text-[#9a7a46]">
                            {character.subtitle || 'Base model'}
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-x-2 gap-y-2">
                          {STAT_COLUMNS.map(([label, key], index) => {
                            const hiddenForNonHero = index >= 6 && !character.isHero

                            return (
                              <StatSeal
                                key={`${character.id}-${key}`}
                                label={label}
                                value={hiddenForNonHero ? '-' : character[key] ?? '-'}
                              />
                            )
                          })}
                        </div>

                        <CharacterIconRow icons={displayIcons.slice(0, 10)} />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#6f552b] bg-[linear-gradient(180deg,rgba(12,18,16,0.96),rgba(7,10,9,0.98))] px-5 py-8 text-center text-[#d7c191]">
              No characters match that search yet.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
