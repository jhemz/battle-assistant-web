import { AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react'

function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

export default function StatusMessage({ kind, children }) {
  const styles = {
    loading: 'border-[#cfb06a]/55 bg-[linear-gradient(180deg,#fff5dc,#f0dfb3)] text-[#493711]',
    success: 'border-[#7e9872]/55 bg-[linear-gradient(180deg,#eef4e7,#dfe8d4)] text-[#22321c]',
    error: 'border-[#b36f5a]/55 bg-[linear-gradient(180deg,#f8e6dd,#edd1c4)] text-[#4a2116]',
    note: 'border-[#c7b28c]/60 bg-[linear-gradient(180deg,#faf1df,#ecdfc4)] text-[#4e4125]',
  }

  const Icon =
    kind === 'success' ? CheckCircle2 : kind === 'error' ? AlertCircle : ShieldCheck

  return (
    <div className={cx('flex gap-3 rounded-2xl border px-4 py-3 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]', styles[kind])}>
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div>{children}</div>
    </div>
  )
}
