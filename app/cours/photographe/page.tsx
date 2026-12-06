"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/cours/photo-camera.jpg",
    titleKey: "lessons.photographer.s1title",
    textKey: "lessons.photographer.s1text",
  },
  {
    image: "/images/cours/photo-light.jpg",
    titleKey: "lessons.photographer.s2title",
    textKey: "lessons.photographer.s2text",
  },
  {
    image: "/images/cours/cand-portrait.jpg",
    titleKey: "lessons.photographer.s3title",
    textKey: "lessons.photographer.s3text",
  },
  {
    image: "/images/cours/photo-thirds.jpg",
    titleKey: "lessons.photographer.s4title",
    textKey: "lessons.photographer.s4text",
  },
  {
    image: "/images/cours/video-frame.jpg",
    titleKey: "lessons.photographer.s5title",
    textKey: "lessons.photographer.s5text",
  },
  {
    image: "/images/cours/photo-practice.jpg",
    titleKey: "lessons.photographer.s6title",
    textKey: "lessons.photographer.s6text",
  },
]

export default function PhotographerLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.photographer.title"
      subtitleKey="lessons.photographer.subtitle"
      heroImage="/images/cours/cand-photographer.jpg"
      steps={steps}
    />
  )
}
