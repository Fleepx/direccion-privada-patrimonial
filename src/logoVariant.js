import { useSyncExternalStore } from 'react'

const listeners = new Set()
const root = document.documentElement

const read = () => (root.dataset.logo === 'b' ? 'b' : 'a')

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const toggleLogo = () => {
  const next = read() === 'a' ? 'b' : 'a'
  root.dataset.logo = next
  const icon = document.querySelector('link[rel="icon"]')
  icon.href = icon.href.replace(/favicon(-b)?\.svg/, next === 'b' ? 'favicon-b.svg' : 'favicon.svg')
  try {
    localStorage.setItem('logo', next)
  } catch {
    root.dataset.logo = next
  }
  listeners.forEach((listener) => listener())
}

export const useLogo = () => useSyncExternalStore(subscribe, read)
