import { useState } from 'react'
import { photoSources } from '../photos.js'
import { isPhotoReady, pageHeroSizes } from '../preload.js'

export default function PageHero({ title, text, photo, focus = '50% 50%', compact, tall, children }) {
  const [shown, setShown] = useState(() => isPhotoReady(photo))

  return (
    <section className={`page-hero${compact ? ' is-compact' : ''}${tall ? ' is-tall' : ''}`}>
      <img
        className={shown ? 'page-hero-image is-shown' : 'page-hero-image'}
        sizes={pageHeroSizes}
        {...photoSources(photo)}
        decoding="sync"
        style={{ objectPosition: focus }}
        alt=""
        onLoad={() => setShown(true)}
      />
      <div className="wrap page-hero-content">
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  )
}
