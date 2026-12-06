"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/cours/video-plan.jpg",
    titleKey: "lessons.videographer.s1title",
    textKey: "lessons.videographer.s1text",
  },
  {
    image: "/images/cours/cand-gimbal.jpg",
    titleKey: "lessons.videographer.s2title",
    textKey: "lessons.videographer.s2text",
  },
  {
    image: "/images/cours/video-mic.jpg",
    titleKey: "lessons.videographer.s3title",
    textKey: "lessons.videographer.s3text",
  },
  {
    image: "/images/cours/edit-place.jpg",
    titleKey: "lessons.videographer.s4title",
    textKey: "lessons.videographer.s4text",
  },
  {
    image: "/images/cours/video-shots.jpg",
    titleKey: "lessons.videographer.s5title",
    textKey: "lessons.videographer.s5text",
  },
  {
    image: "/images/cours/video-edit.jpg",
    titleKey: "lessons.videographer.s6title",
    textKey: "lessons.videographer.s6text",
  },
]

export default function VideographerLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.videographer.title"
      subtitleKey="lessons.videographer.subtitle"
      heroImage="/images/cours/video-plan.jpg"
      steps={steps}
    />
  )
}
