"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/event-with-students.jpeg",
    titleKey: "lessons.videographer.s1title",
    textKey: "lessons.videographer.s1text",
  },
  {
    image: "/images/photo-workshop.jpeg",
    titleKey: "lessons.videographer.s2title",
    textKey: "lessons.videographer.s2text",
  },
  {
    image: "/images/event-official-visit.jpeg",
    titleKey: "lessons.videographer.s3title",
    textKey: "lessons.videographer.s3text",
  },
  {
    image: "/images/street-3.jpeg",
    titleKey: "lessons.videographer.s4title",
    textKey: "lessons.videographer.s4text",
  },
  {
    image: "/images/event-group-photo.jpeg",
    titleKey: "lessons.videographer.s5title",
    textKey: "lessons.videographer.s5text",
  },
  {
    image: "/images/workshop-presentation.webp",
    titleKey: "lessons.videographer.s6title",
    textKey: "lessons.videographer.s6text",
  },
]

export default function VideographerLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.videographer.title"
      subtitleKey="lessons.videographer.subtitle"
      heroImage="/images/event-group-photo.jpeg"
      steps={steps}
    />
  )
}
