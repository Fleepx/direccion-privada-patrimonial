import { copyFileSync, mkdirSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const routes = ['servicios', 'membresias', 'nuestra-empresa', 'contacto', 'terminos', 'privacidad']

const staticRoutes = () => ({
  name: 'static-routes',
  apply: 'build',
  closeBundle() {
    copyFileSync('dist/index.html', 'dist/404.html')
    routes.forEach((route) => {
      mkdirSync(`dist/${route}`, { recursive: true })
      copyFileSync('dist/index.html', `dist/${route}/index.html`)
    })
  },
})

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/direccion-privada-patrimonial/' : '/',
  plugins: [react(), staticRoutes()],
  server: { port: 4210, strictPort: true },
  preview: { port: 4211, strictPort: true },
}))
