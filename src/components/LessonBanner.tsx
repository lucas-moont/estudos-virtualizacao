type LessonBannerProps = {
  title: string
  children: string
}

export function LessonBanner({ title, children }: LessonBannerProps) {
  return (
    <section className="lesson-banner">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  )
}
