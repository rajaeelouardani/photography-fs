"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/architecture-3.jpeg",
    titleKey: "lessons.editing.s1title",
    textKey: "lessons.editing.s1text",
  },
  {
    image: "/images/landscape-4.jpeg",
    titleKey: "lessons.editing.s2title",
    textKey: "lessons.editing.s2text",
  },
  {
    image: "/images/portrait-5.jpeg",
    titleKey: "lessons.editing.s3title",
    textKey: "lessons.editing.s3text",
  },
  {
    image: "/images/street-5.jpeg",
    titleKey: "lessons.editing.s4title",
    textKey: "lessons.editing.s4text",
  },
  {
    image: "/images/macro-1.jpeg",
    titleKey: "lessons.editing.s5title",
    textKey: "lessons.editing.s5text",
  },
  {
    image: "/images/exhibition-2.jpg",
    titleKey: "lessons.editing.s6title",
    textKey: "lessons.editing.s6text",
  },
]

export default function EditingLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.editing.title"
      subtitleKey="lessons.editing.subtitle"
      heroImage="/images/architecture-5.jpeg"
      steps={steps}
    />
  )
}
