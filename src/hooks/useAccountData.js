import { useEffect, useMemo, useState } from 'react'
import { attachAccountIndexes, fetchAccountData } from '../services/accountDataApi'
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
        writeCache(userId, data)

        if (!cancelled) {
          setState({
            status: 'ready',
            data,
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
  const imageUrls = useMemo(() => buildSupabaseImageUrlMap(characters), [characters])

  return {
    ...state,
    characters,
    imageUrls,
  }
}
