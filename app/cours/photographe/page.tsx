"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/schema-visee-reflex-hybride.jpg",
    titleKey: "lessons.photographer.s1title",
    textKey: "lessons.photographer.s1text",
  },
  {
    image: "/images/landscape-1.jpeg",
    titleKey: "lessons.photographer.s2title",
    textKey: "lessons.photographer.s2text",
  },
  {
    image: "/images/portrait-1.jpeg",
    titleKey: "lessons.photographer.s3title",
    textKey: "lessons.photographer.s3text",
  },
  {
    image: "/images/architecture-1.jpeg",
    titleKey: "lessons.photographer.s4title",
    textKey: "lessons.photographer.s4text",
  },
  {
    image: "/images/street-1.jpeg",
    titleKey: "lessons.photographer.s5title",
    textKey: "lessons.photographer.s5text",
  },
  {
    image: "/images/exhibition-1.jpg",
    titleKey: "lessons.photographer.s6title",
    textKey: "lessons.photographer.s6text",
  },
]

export default function PhotographerLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.photographer.title"
      subtitleKey="lessons.photographer.subtitle"
      heroImage="/images/portrait-3.jpeg"
      steps={steps}
    />
  )
}
