// Shared building blocks for the signed-in pages. They follow the app: light cards on a dark page,
// the display face for names and titles, a plain face for everything else.

import { useState } from 'react'
import fallbackIcon from '../../assets/home/icon.webp'

export function Card({ className = '', children }) {
  return (
    <section className={`rounded-xl border border-[#d3cbb8] bg-[#faf7f0] text-[#191713] ${className}`}>{children}</section>
  )
}

export function CardTitle({ children, action = null }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 pt-4">
      <h2 className="font-display text-lg text-[#7b180f]">{children}</h2>
      {action}
    </div>
  )
}

export function Tag({ children, tone = 'plain' }) {
  const tones = {
    plain: 'border-[#d3cbb8] text-[#6f6552]',
    gold: 'border-[#EDB55A] bg-[#f6dc9c] text-[#191713]',
    red: 'border-[#7b180f] text-[#7b180f]',
  }

  return (
    <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function Stat({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-[11px] text-[#8a7d63]">{label}</div>
      <div className="text-lg font-semibold leading-tight">{value ?? '-'}</div>
    </div>
  )
}

export function BackLink({ children, onClick }) {
  return (
    <button type="button" onClick={onClick} className="text-sm text-[#cfc6b2] transition hover:text-[#EDB55A]">
      ‹ {children}
    </button>
  )
}

export function EmptyNote({ children }) {
  return <p className="px-5 py-6 text-sm text-[#8a7d63]">{children}</p>
}

// A plain list inside a card: one line per row, divided by hairlines.
export function RowList({ children }) {
  return <ul className="mt-2 divide-y divide-[#e3dccb]">{children}</ul>
}

export function Row({ title, meta = null, body = null, right = null, onClick = null, left = null }) {
  const content = (
    <>
      {left}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-lg leading-tight">{title}</span>
        {meta && <span className="mt-0.5 block text-xs text-[#8a7d63]">{meta}</span>}
        {body && <span className="mt-1 block text-sm leading-relaxed text-[#4a4336]">{body}</span>}
      </span>
      {right}
      {onClick && <span className="text-[#8a7d63]">›</span>}
    </>
  )

  if (onClick) {
    return (
      <li>
        <button
          type="button"
          onClick={onClick}
          className="flex w-full items-center gap-4 px-5 py-3 text-left transition hover:bg-[#f3ecdc]"
        >
          {content}
        </button>
      </li>
    )
  }

  return <li className="flex items-center gap-4 px-5 py-3">{content}</li>
}

// A round portrait that works through a list of possible pictures and ends on the app icon.
export function Portrait({ sources, alt = '', size = 'h-11 w-11' }) {
  const [index, setIndex] = useState(0)
  const src = sources?.[index] || fallbackIcon

  return (
    <span className={`block shrink-0 overflow-hidden rounded-full border border-[#d3cbb8] bg-[#191713] ${size}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        draggable={false}
        onError={() => {
          if (sources?.length) setIndex((value) => Math.min(value + 1, sources.length))
        }}
      />
    </span>
  )
}
