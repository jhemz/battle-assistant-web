import { useEffect, useMemo, useState } from 'react'
import { fetchBackupData, fetchCharacterImageList } from '../services/backupApi'
import { buildImageUrlMap, extractCharacters } from '../utils/characters'

const CACHE_TTL_MS = 1000 * 60 * 10
const IMAGE_CACHE_TTL_MS = 1000 * 60 * 10

function getCacheKey(userId, suffix) {
  return `battleassistant:${userId}:${suffix}`
}

function readCache(key, maxAgeMs) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!parsed?.timestamp || Date.now() - parsed.timestamp > maxAgeMs) {
      return null
    }

    return parsed.value
  } catch {
    return null
  }
}

function writeCache(key, value) {
  try {
    window.localStorage.setItem(
      key,
      JSON.stringify({
        timestamp: Date.now(),
        value,
      }),
    )
  } catch {
    // Ignore storage failures so the live request can still succeed.
  }
}

export function useBackupData(session) {
  const userId = session?.user?.id || ''

  const [backupState, setBackupState] = useState({
    status: session?.user ? 'loading' : 'idle',
    data: null,
    imageItems: [],
    error: '',
    imageStatus: 'idle',
    isRefreshing: false,
    source: 'network',
  })

  useEffect(() => {
    let cancelled = false

    if (!userId) {
      setBackupState({
        status: 'idle',
        data: null,
        imageItems: [],
        error: '',
        imageStatus: 'idle',
        isRefreshing: false,
        source: 'network',
      })
      return () => {
        cancelled = true
      }
    }

    const backupCacheKey = getCacheKey(userId, 'backup-data')
    const imageCacheKey = getCacheKey(userId, 'backup-images')
    const cachedData = readCache(backupCacheKey, CACHE_TTL_MS)
    const cachedImages = readCache(imageCacheKey, IMAGE_CACHE_TTL_MS) || []

    setBackupState({
      status: cachedData ? 'ready' : 'loading',
      data: cachedData,
      imageItems: cachedImages,
      error: '',
      imageStatus: cachedImages.length ? 'ready' : session?.user ? 'loading' : 'idle',
      isRefreshing: Boolean(cachedData || cachedImages.length),
      source: cachedData ? 'cache' : 'network',
    })

    async function loadBackupData() {
      try {
        const data = await fetchBackupData()
        writeCache(backupCacheKey, data)

        if (!cancelled) {
          setBackupState((current) => ({
            ...current,
            status: 'ready',
            data,
            error: '',
            isRefreshing: false,
            source: 'network',
          }))
        }
      } catch (error) {
        if (!cancelled) {
          setBackupState((current) => ({
            ...current,
            status: current.data ? 'ready' : 'error',
            error: current.data ? '' : error.message || 'Cloud backup could not be loaded.',
            isRefreshing: false,
          }))
        }
      }
    }

    async function loadBackupImages() {
      try {
        const imageItems = await fetchCharacterImageList()
        writeCache(imageCacheKey, imageItems)

        if (!cancelled) {
          setBackupState((current) => ({
            ...current,
            imageItems,
            imageStatus: 'ready',
          }))
        }
      } catch {
        if (!cancelled) {
          setBackupState((current) => ({
            ...current,
            imageStatus: current.imageItems.length ? 'ready' : 'error',
          }))
        }
      }
    }

    loadBackupData()
    loadBackupImages()

    return () => {
      cancelled = true
    }
  }, [session, userId])

  const characters = useMemo(
    () => (backupState.data ? extractCharacters(backupState.data) : []),
    [backupState.data],
  )
  const imageUrls = useMemo(
    () => buildImageUrlMap(backupState.imageItems),
    [backupState.imageItems],
  )

  return {
    ...backupState,
    characters,
    imageUrls,
  }
}
