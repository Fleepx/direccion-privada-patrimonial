import PageHero from '../components/PageHero.jsx'
import { photos } from '../photos.js'

export default function Legal({ title, sections }) {
  return (
    <article>
      <PageHero title={title} photo={photos.legal} compact />
      <div className="wrap section">
        <div className="rows entries">
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
