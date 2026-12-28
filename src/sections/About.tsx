import talk from '../assets/about/charla.webp'
import design from '../assets/about/diseno.webp'
import award from '../assets/about/reconocimiento.webp'
import thumbsUp from '../assets/about/pulgar.webp'
import portrait from '../assets/about/retrato.webp'
import { ContactLinks } from '../components/ContactLinks'
import { SectionHeading } from '../components/SectionHeading'
import { portfolioLinks } from '../config/links'
import { translations } from '../data/translations'
import type { Language } from '../types/portfolio'

export function About({ language }: { language: Language }) {
  const copy = translations[language].about
  const photos = [
    { src: thumbsUp, height: 1165, ...copy.photos.work },
    { src: talk, height: 1237, ...copy.photos.talk },
    { src: design, height: 1422, ...copy.photos.design },
  ]

  return (
    <>
      <section className="section !pt-16" aria-labelledby="about-title">
        <div className="grid items-center gap-10 md:grid-cols-[5fr_6fr] md:gap-16">
          <img
            data-reveal
            src={portrait}
            alt={copy.portrait}
            width="456"
            height="552"
            fetchPriority="high"
            className="mx-auto w-full max-w-md rounded-panel"
          />
          <div data-reveal>
            <h1 id="about-title" className="section-title">
              {copy.title}
            </h1>
            <p className="mt-6 text-2xl leading-9 font-light text-heading">{copy.lead}</p>
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-xl leading-7 text-body">
                {paragraph}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={portfolioLinks.cv[language]} target="_blank" rel="noreferrer" className="btn btn-primary">
                {copy.cv}
              </a>
              <a href="/#projects" className="btn btn-outline">
                {copy.projects}
              </a>
            </div>
            <div className="mt-6">
              <ContactLinks social />
            </div>
          </div>
        </div>
      </section>

      <section className="section text-center" aria-labelledby="outside-title">
        <SectionHeading id="outside-title" title={copy.outside.title} />
        <p data-reveal className="mx-auto -mt-4 mb-14 max-w-xl text-lg leading-8 text-body">{copy.outside.text}</p>
        <div className="mx-auto grid max-w-sm gap-10 md:max-w-5xl md:grid-cols-3 md:gap-8">
          {photos.map((photo) => (
            <div key={photo.src} data-reveal>
              {/* El giro va dentro: el contenedor ya usa su transición para la entrada. */}
              <figure className="photo-card rounded-card p-4">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width="800"
                  height={photo.height}
                  loading="lazy"
                  className="aspect-[2/3] w-full rounded-inner object-cover"
                />
                <figcaption className="pt-4 pb-1 text-sm text-muted">{photo.caption}</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="section text-center" aria-labelledby="award-title">
        <SectionHeading id="award-title" title={copy.award.title} />
        <p data-reveal className="mx-auto -mt-4 mb-14 max-w-2xl text-lg leading-8 text-body">{copy.award.text}</p>
        <img
          data-reveal
          src={award}
          alt={copy.award.alt}
          width="1600"
          height="901"
          loading="lazy"
          className="w-full rounded-panel"
        />
      </section>
    </>
  )
}
