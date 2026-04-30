import { useEffect, useMemo, useState } from 'react'
import { attachAccountIndexes, fetchAccountData } from '../services/accountDataApi'
import { fetchCharacterImageList } from '../services/backupApi'
import { buildImageUrlMap } from '../utils/characters'
import { buildSupabaseImageUrlMap, normalizeSupabaseCharacters } from '../utils/supabaseCharacters'

const CACHE_TTL_MS = 1000 * 60 * 5

function cacheKey(userId) {
  return `battleassistant:${userId}:supabase-account-data`
}

function readCache(userId) {
  try {
    const raw = window.localStorage.getItem(cacheKey(userId))
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null
    }

    return attachAccountIndexes(parsed.value)
  } catch {
    return null
  }
}

function writeCache(userId, value) {
  try {
    const serializable = { ...value }
    delete serializable.indexes

    window.localStorage.setItem(
      cacheKey(userId),
      JSON.stringify({
        timestamp: Date.now(),
        value: serializable,
      }),
    )
  } catch {
    // Storage is only an optimisation; live Supabase data still wins.
  }
}

export function useAccountData(session) {
  const userId = session?.user?.id || ''
  const [state, setState] = useState({
    status: session?.user ? 'loading' : 'idle',
    data: null,
    imageItems: [],
    error: '',
    source: 'network',
    isRefreshing: false,
  })

  useEffect(() => {
    let cancelled = false

    if (!userId) {
      setState({
        status: 'idle',
        data: null,
        imageItems: [],
        error: '',
        source: 'network',
        isRefreshing: false,
      })
      return () => {
        cancelled = true
      }
    }

    const cached = readCache(userId)
    setState({
      status: cached ? 'ready' : 'loading',
      data: cached,
      error: '',
      source: cached ? 'cache' : 'network',
      isRefreshing: Boolean(cached),
    })

    async function load() {
      try {
        const data = await fetchAccountData(userId)
        const imageItems = await fetchCharacterImageList().catch(() => [])
        writeCache(userId, data)

        if (!cancelled) {
          setState({
            status: 'ready',
            data,
            imageItems,
            error: '',
            source: 'network',
            isRefreshing: false,
          })
        }
      } catch (error) {
        if (!cancelled) {
          setState((current) => ({
            ...current,
            status: current.data ? 'ready' : 'error',
            error: current.data ? '' : error.message || 'Account data could not be loaded.',
            isRefreshing: false,
          }))
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [userId])

  const characters = useMemo(() => normalizeSupabaseCharacters(state.data), [state.data])
  const imageUrls = useMemo(() => {
    const merged = new Map()
    const backupUrls = buildImageUrlMap(state.imageItems)
    const supabaseUrls = buildSupabaseImageUrlMap(characters)

    backupUrls.forEach((value, key) => merged.set(key, value))
    supabaseUrls.forEach((value, key) => merged.set(key, value))

    return merged
  }, [characters, state.imageItems])

  return {
    ...state,
    characters,
    imageUrls,
  }
}
