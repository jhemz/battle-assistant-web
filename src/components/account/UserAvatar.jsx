import { useEffect, useMemo, useState } from 'react'
import { supabase } from './accountFlow'

function buildAvatarSources(userId) {
  if (!supabase || !userId) return []

  const paths = [`${userId}.png`, `avatars/${userId}.png`]

  return paths
    .map((path) => supabase.storage.from('avatars').getPublicUrl(path)?.data?.publicUrl)
    .filter(Boolean)
}

export default function UserAvatar({ userId, alt = '', className = '', fallbackSrc, draggable = false }) {
  const sources = useMemo(() => buildAvatarSources(userId), [userId])
  const [sourceIndex, setSourceIndex] = useState(0)

  useEffect(() => {
    setSourceIndex(0)
  }, [userId])

  const src = sources[sourceIndex] || fallbackSrc

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      draggable={draggable}
      onError={() => {
        setSourceIndex((current) => (current < sources.length ? current + 1 : current))
      }}
    />
  )
}
