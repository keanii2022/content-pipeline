import type { ReactNode } from 'react'

type IconProps = {
  className?: string
}

function Stroke({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function CloudUploadIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 8.5a4.25 4.25 0 0 1-.5 9.5" />
      <path d="M12 20v-8" />
      <path d="m8.5 15 3.5-3.5 3.5 3.5" />
    </Stroke>
  )
}

export function PencilIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
      <path d="m13.5 6.5 4 4" />
    </Stroke>
  )
}

export function ShareUpIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M12 15V4" />
      <path d="m8 8 4-4 4 4" />
      <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
    </Stroke>
  )
}

export function DownloadIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M12 4v11" />
      <path d="m8 11 4 4 4-4" />
      <path d="M5 20h14" />
    </Stroke>
  )
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
    </svg>
  )
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  )
}

export function VolumeIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6" />
      <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
    </Stroke>
  )
}

export function ExpandIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Stroke>
  )
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Stroke>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Stroke>
  )
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Stroke>
  )
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="m6 9 6 6 6-6" />
    </Stroke>
  )
}

export function BackIcon({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Stroke>
  )
}

/** Neutral glyph for a streaming-video link (not a platform logo). */
export function VideoLinkGlyph({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor" />
      <path d="M10 9v6l5-3z" fill="#fff" />
    </svg>
  )
}

/** Neutral glyph for a live-stream VOD (not a platform logo). */
export function StreamGlyph({ className }: IconProps) {
  return (
    <Stroke className={className}>
      <path d="M5 4h14v10l-4 4h-4l-3 2.5V18H5z" />
      <path d="M11 8v4M15 8v4" />
    </Stroke>
  )
}

export function SparkLogo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="spark-logo" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c084fc" />
          <stop offset="1" stopColor="#60a5fa" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="none" stroke="url(#spark-logo)" strokeWidth="2" />
      <rect x="11" y="7.5" width="10" height="17" rx="2.5" fill="none" stroke="url(#spark-logo)" strokeWidth="2" />
      <path d="M14.5 13v6l4.5-3z" fill="url(#spark-logo)" />
    </svg>
  )
}

export function SignalIcons({ className }: IconProps) {
  return (
    <svg viewBox="0 0 54 12" className={className} aria-hidden="true" fill="currentColor">
      <rect x="0" y="8" width="2.5" height="4" rx="0.6" />
      <rect x="4" y="6" width="2.5" height="6" rx="0.6" />
      <rect x="8" y="3.5" width="2.5" height="8.5" rx="0.6" />
      <rect x="12" y="1" width="2.5" height="11" rx="0.6" />
      <path d="M26 11.5 23 8.3a4.3 4.3 0 0 1 6 0zM20.7 6a7.6 7.6 0 0 1 10.6 0l-1.3 1.3a5.7 5.7 0 0 0-8 0z" />
      <rect x="36" y="1.5" width="15" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="37.6" y="3.1" width="11.8" height="5.8" rx="1" />
      <rect x="51.8" y="4.3" width="1.6" height="3.4" rx="0.6" />
    </svg>
  )
}
