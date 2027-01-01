import { useSyncExternalStore } from 'react'

export const logos = ['a', 'b', 'c']

const icons = { a: 'favicon.svg', b: 'favicon-b.svg', c: 'favicon-c.svg' }
const listeners = new Set()
const root = document.documentElement

const read = () => (logos.includes(root.dataset.logo) ? root.dataset.logo : 'a')

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const setLogo = (logo) => {
  root.dataset.logo = logo
  const icon = document.querySelector('link[rel="icon"]')
  icon.href = icon.href.replace(/favicon(-[bc])?\.svg/, icons[logo])
  try {
    localStorage.setItem('logo', logo)
  } catch {
    root.dataset.logo = logo
  }
  listeners.forEach((listener) => listener())
}

export const useLogo = () => useSyncExternalStore(subscribe, read)
