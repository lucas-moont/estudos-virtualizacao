import type { ReactNode } from 'react'

type LessonBannerProps = {
  title: string
  children: ReactNode
}

export function LessonBanner({ title, children }: LessonBannerProps) {
  return (
    <section className="lesson-banner">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  )
}
