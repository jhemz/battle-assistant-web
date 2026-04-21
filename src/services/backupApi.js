import { supabase } from '../components/account/accountFlow'

const backupApiBaseUrl = import.meta.env.VITE_AWS_BACKUP_API_BASE_URL?.trim().replace(/\/$/, '')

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

async function sendBackupApi(path) {
  if (!backupApiBaseUrl || backupApiBaseUrl.includes('YOUR_API_ID')) {
    throw new Error('AWS backup API is not configured. Set VITE_AWS_BACKUP_API_BASE_URL in your environment.')
  }

  let token = await getCurrentAccessToken()
  let response = await sendAuthorizedApiRequest(path, token)

  if (response.status === 401) {
    token = await refreshAccessToken()
    response = await sendAuthorizedApiRequest(path, token)
  }

  if (!response.ok) {
    const content = await response.text()
    throw new Error(`Backup API failed: ${response.status} ${content}`)
  }

  return response.json()
}

export async function fetchBackupData() {
  const signedUrl = await sendBackupApi('backup/download-url?kind=data')

  if (!signedUrl?.url) {
    throw new Error('Backup API did not return a download URL.')
  }

  const response = await fetch(signedUrl.url)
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
