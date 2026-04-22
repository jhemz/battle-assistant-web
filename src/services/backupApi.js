import { supabase } from '../components/account/accountFlow'

const backupApiBaseUrl = import.meta.env.VITE_AWS_BACKUP_API_BASE_URL?.trim().replace(/\/$/, '')
const RETRYABLE_STATUS_CODES = new Set([408, 425, 429, 500, 502, 503, 504])

function delay(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

async function sendAuthorizedApiRequest(path, token) {
  const response = await fetch(`${backupApiBaseUrl}/${path}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return response
}

async function getCurrentAccessToken() {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session?.access_token) {
    throw new Error('Please log in again before using cloud backups.')
  }

  return session.access_token
}

async function refreshAccessToken() {
  if (!supabase) {
    throw new Error('Supabase is not configured for this site yet.')
  }

  const { data, error } = await supabase.auth.refreshSession()
  if (error || !data.session?.access_token) {
    throw new Error('Your login has expired. Please log in again before using cloud backups.')
  }

  return data.session.access_token
}

function isRetryableResponse(response) {
  return RETRYABLE_STATUS_CODES.has(response.status)
}

function isRetryableError(error) {
  const message = String(error?.message || '').toLowerCase()
  return message.includes('failed to fetch') || message.includes('networkerror') || message.includes('load failed')
}

async function fetchWithRetry(url, options = {}, attempts = 3, initialDelayMs = 500) {
  let lastError = null

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url, options)

      if (!response.ok && isRetryableResponse(response) && attempt < attempts - 1) {
        await delay(initialDelayMs * 2 ** attempt)
        continue
      }

      return response
    } catch (error) {
      lastError = error

      if (!isRetryableError(error) || attempt === attempts - 1) {
        throw error
      }

      await delay(initialDelayMs * 2 ** attempt)
    }
  }

  throw lastError || new Error('Request failed.')
}

async function sendBackupApi(path, attempts = 3) {
  if (!backupApiBaseUrl || backupApiBaseUrl.includes('YOUR_API_ID')) {
    throw new Error('AWS backup API is not configured. Set VITE_AWS_BACKUP_API_BASE_URL in your environment.')
  }

  let lastError = null

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    let token = await getCurrentAccessToken()
    let response = await sendAuthorizedApiRequest(path, token)

    if (response.status === 401) {
      token = await refreshAccessToken()
      response = await sendAuthorizedApiRequest(path, token)
    }

    if (response.ok) {
      return response.json()
    }

    const content = await response.text()
    const error = new Error(`Backup API failed: ${response.status} ${content}`)
    lastError = error

    if (!isRetryableResponse(response) || attempt === attempts - 1) {
      throw error
    }

    await delay(500 * 2 ** attempt)
  }

  throw lastError || new Error('Backup API failed.')
}

export async function fetchBackupData() {
  const signedUrl = await sendBackupApi('backup/download-url?kind=data')

  if (!signedUrl?.url) {
    throw new Error('Backup API did not return a download URL.')
  }

  const response = await fetchWithRetry(signedUrl.url, {}, 3, 500)
  if (!response.ok) {
    const content = await response.text()
    throw new Error(`S3 download failed: ${response.status} ${content}`)
  }

  return response.json()
}

export async function fetchCharacterImageList() {
  const response = await sendBackupApi('backup/list?kind=images')
  return response?.items ?? []
}
