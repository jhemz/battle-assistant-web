import { Search } from 'lucide-react'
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
      className={`grid h-[64px] w-[64px] place-items-center rounded-full border transition ${
        active
          ? 'border-[#dbb15d] bg-[radial-gradient(circle_at_30%_28%,rgba(253,228,164,0.28),transparent_40%),linear-gradient(180deg,#d9bb79,#b38539)] shadow-[0_0_0_2px_rgba(219,177,93,0.18)]'
          : 'border-[#9f7731] bg-[radial-gradient(circle_at_30%_25%,rgba(222,183,104,0.08),transparent_42%),linear-gradient(180deg,rgba(56,40,20,0.95),rgba(24,18,10,0.98))]'
      }`}
      title={filter.label}
      aria-pressed={active}
    >
      {filter.src ? (
        <img src={filter.src} alt="" className="h-12 w-12 rounded-full object-contain" draggable={false} />
      ) : (
        <span className={`text-sm font-semibold uppercase tracking-[0.18em] ${active ? 'text-[#211508]' : 'text-[#f0dcad]'}`}>All</span>
      )}
    </button>
  )
}

function StatSeal({ label, value }) {
  return (
    <div className="min-w-[34px] text-center">
      <div className="mx-auto grid h-8 w-8 place-items-center rounded-full border border-[#ab7d35] bg-[linear-gradient(180deg,rgba(83,60,26,0.98),rgba(45,32,14,0.98))] text-[0.9rem] text-[#f1ddb0] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        {label}
      </div>
      <div className="mt-1 text-[0.98rem] font-semibold leading-none tracking-tight text-[#d8a45b]">
        {value ?? '-'}
      </div>
    </div>
  )
}

function CharacterIconRow({ icons }) {
  if (!icons.length) return null

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {icons.map((icon) => (
        <div
          key={icon.key}
          title={icon.label}
          className="grid h-[40px] w-[40px] place-items-center rounded-full border border-[#ab7d35] bg-[radial-gradient(circle_at_30%_25%,rgba(222,183,104,0.08),transparent_42%),linear-gradient(180deg,rgba(56,40,20,0.95),rgba(24,18,10,0.98))]"
        >
          <img src={icon.src} alt="" className="h-[31px] w-[31px] rounded-full object-contain" draggable={false} />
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
        className={`overflow-hidden rounded-[30px] border border-[#7f6029]/75 bg-[radial-gradient(circle_at_top,rgba(30,55,49,0.22),transparent_36%),linear-gradient(180deg,#08110e,#050908)] shadow-[0_34px_90px_-54px_rgba(0,0,0,0.98)] ${
          fillHeight ? 'xl:flex xl:h-full xl:flex-col' : ''
        }`}
      >
        <div className="relative isolate overflow-hidden px-5 py-8 sm:px-8 sm:py-10">
          <img
            src={baseModelsHeaderImg}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 select-none"
            style={{ objectPosition: 'center 42%' }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,6,0.5),rgba(3,7,6,0.72),rgba(4,8,7,0.9))]" />
          <div className="relative">
            <div className="text-center">
              <div className="text-[2rem] font-semibold uppercase tracking-[0.16em] text-[#f5e9c8] sm:text-[3rem]">
                Base Models
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.35em] text-[#b8863b]">
                Character cards from your account
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {FILTERS.map((filter) => (
                <FilterPill
                  key={filter.key}
                  filter={filter}
                  active={activeFilter === filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                />
              ))}
            </div>

            <div className="mx-auto mt-7 max-w-5xl rounded-full border border-[#4f4023] bg-[linear-gradient(180deg,rgba(22,22,22,0.96),rgba(15,15,15,0.98))] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <label className="flex items-center gap-4">
                <Search size={24} className="shrink-0 text-[#f3ead0]" />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search character by name"
                  className="w-full bg-transparent text-lg text-[#f4ead1] outline-none placeholder:text-[#72654f] sm:text-2xl"
                />
              </label>
            </div>
          </div>
        </div>

        <div className={`px-3 pb-4 pt-2 sm:px-5 sm:pb-6 ${fillHeight ? 'xl:min-h-0 xl:flex-1' : ''}`}>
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
                    className={`relative overflow-hidden rounded-[20px] border bg-[radial-gradient(circle_at_20%_24%,rgba(90,71,31,0.12),transparent_22%),linear-gradient(180deg,rgba(12,18,16,0.96),rgba(7,10,9,0.98))] px-3.5 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-[#d6ae61]/65 sm:px-4 sm:py-3.5 ${
                      selectedCharacterId === character.id
                        ? 'border-[#d2aa5b] shadow-[0_0_0_1px_rgba(210,170,91,0.24)]'
                        : 'border-[#796034] hover:border-[#c49345] hover:brightness-110'
                    }`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_100%,rgba(120,88,37,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_35%)]" />

                    <div className="relative grid gap-3 sm:grid-cols-[92px_minmax(0,1fr)] sm:items-start">
                      <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-center sm:justify-start">
                        <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full border-[3px] border-[#a87a31] bg-white p-[3px] shadow-[0_16px_32px_-18px_rgba(0,0,0,0.72)] sm:h-[88px] sm:w-[88px]">
                          <CharacterPortrait key={imageSources.join('|')} sources={imageSources} alt={character.name} />
                        </div>

                        <div className="text-center text-[1.18rem] font-semibold leading-none tracking-tight text-[#cb9348] sm:mt-2 sm:text-[1.28rem]">
                          ({character.pointsLabel.replace(' pts', 'pts')})
                        </div>

                        {displayIcons[0] && (
                          <div className="hidden sm:mt-2 sm:grid sm:h-[40px] sm:w-[40px] sm:place-items-center sm:rounded-full sm:border sm:border-[#ab7d35] sm:bg-[radial-gradient(circle_at_30%_25%,rgba(222,183,104,0.08),transparent_42%),linear-gradient(180deg,rgba(56,40,20,0.95),rgba(24,18,10,0.98))]">
                            <img src={displayIcons[0].src} alt="" className="h-[31px] w-[31px] rounded-full object-contain" draggable={false} />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-col gap-1.5">
                          <h3 className="truncate pr-2 text-[1.45rem] font-semibold uppercase leading-none tracking-tight text-[#f5e7c6] sm:text-[1.7rem]">
                            {character.name}
                          </h3>
                          <div className="text-[0.68rem] uppercase tracking-[0.16em] text-[#9a7a46] sm:text-[0.72rem]">
                            {character.subtitle || 'Base model'}
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-2">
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
