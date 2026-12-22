'use client'

import { createElement, useEffect, useRef } from 'react'
import s from './presentation.module.css'

export function ChibiViewer({ label }: { label: string }) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    let active = true
    import('@google/model-viewer').then(() => {
      if (!active || !ref.current) return
      ref.current.setAttribute('camera-controls', '')
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ref.current.setAttribute('auto-rotate', '')
      }
    }).catch(() => { /* The rendered poster remains available. */ })
    return () => { active = false }
  }, [])
  return <div className={s.portraitStage}>
    {createElement('model-viewer', {
      ref,
      className: s.chibiViewer,
      src: '/presentation/aof-character.glb?v=3',
      poster: '/presentation/aof-character.png?v=3',
      'camera-orbit': '8deg 85deg 105%',
      'min-camera-orbit': 'auto 45deg auto',
      'max-camera-orbit': 'auto 110deg auto',
      'shadow-intensity': '0.6',
      'rotation-per-second': '12deg',
      alt: label,
    })}
  </div>
}
