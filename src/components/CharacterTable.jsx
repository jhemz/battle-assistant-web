import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { resolveCharacterImageSources } from '../utils/supabaseCharacters'
import { Card, EmptyNote, Portrait, Tag } from './account/ui'

const FILTERS = [
  ['all', 'All'],
  ['hero', 'Heroes'],
  ['mount', 'Mounted'],
  ['ranged', 'Ranged'],
  ['terrifying', 'Terrifying'],
]

function matchesFilter(character, filter) {
  switch (filter) {
    case 'mount':
      return character.hasMount
    case 'ranged':
      return character.isRanged
    case 'hero':
      return character.isHero
    case 'terrifying':
      return character.isTerrifying
    default:
      return true
  }
}

// The list of base models: compact rows, as in the app, with a search box and a few filters.
export default function CharacterTable({ characters, imageUrls, onCharacterSelect, selectedCharacterId = null }) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = useMemo(() => {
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

  if (!characters?.length) {
    return (
      <Card>
        <EmptyNote>No models yet. Add some in the app and they will appear here.</EmptyNote>
      </Card>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full border border-[#EDB55A]/30 px-4 py-2">
          <Search size={16} className="shrink-0 text-[#EDB55A]" />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search models"
            className="w-full bg-transparent text-sm text-[#f3ecdc] outline-none placeholder:text-[#8a7d63]"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveFilter(key)}
              aria-pressed={activeFilter === key}
              className={`rounded-full border px-3 py-1.5 text-sm transition ${
                activeFilter === key
                  ? 'border-[#EDB55A] bg-[#EDB55A] text-[#191713]'
                  : 'border-[#EDB55A]/30 text-[#cfc6b2] hover:border-[#EDB55A]/60'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <Card className="mt-4">
        {filtered.length ? (
          <ul className="divide-y divide-[#e3dccb]">
            {filtered.map((character) => {
              const sources = resolveCharacterImageSources(character, imageUrls)
              const selected = selectedCharacterId === character.id

              return (
                <li key={character.id || character.name}>
                  <button
                    type="button"
                    onClick={() => onCharacterSelect?.(character)}
                    className={`flex w-full items-center gap-4 px-5 py-3 text-left transition ${
                      selected ? 'bg-[#f6dc9c]' : 'hover:bg-[#f3ecdc]'
                    }`}
                  >
                    <Portrait key={sources.join('|')} sources={sources} alt="" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-lg leading-tight">{character.name}</span>
                      {character.faction?.name && (
                        <span className="mt-0.5 block truncate text-xs text-[#8a7d63]">{character.faction.name}</span>
                      )}
                    </span>
                    {character.isHero && <Tag tone="gold">HERO</Tag>}
                    <span className="w-16 text-right text-sm text-[#6f6552]">{character.pointsLabel}</span>
                    <span className="text-[#8a7d63]">›</span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <EmptyNote>No models match that search.</EmptyNote>
        )}
      </Card>
    </div>
  )
}
