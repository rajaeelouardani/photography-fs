"use client"

import CourseLesson from "@/components/course-lesson"

const steps = [
  {
    image: "/images/cours/edit-place.jpg",
    titleKey: "lessons.editing.s1title",
    textKey: "lessons.editing.s1text",
  },
  {
    image: "/images/cours/edit-angle.jpg",
    titleKey: "lessons.editing.s2title",
    textKey: "lessons.editing.s2text",
  },
  {
    image: "/images/cours/cand-portrait.jpg",
    titleKey: "lessons.editing.s3title",
    textKey: "lessons.editing.s3text",
  },
  {
    image: "/images/cours/video-edit.jpg",
    titleKey: "lessons.editing.s4title",
    textKey: "lessons.editing.s4text",
  },
  {
    image: "/images/cours/photo-camera.jpg",
    titleKey: "lessons.editing.s5title",
    textKey: "lessons.editing.s5text",
  },
  {
    image: "/images/cours/video-shots.jpg",
    titleKey: "lessons.editing.s6title",
    textKey: "lessons.editing.s6text",
  },
]

export default function EditingLessonPage() {
  return (
    <CourseLesson
      titleKey="lessons.editing.title"
      subtitleKey="lessons.editing.subtitle"
      heroImage="/images/cours/photo-thirds.jpg"
      steps={steps}
    />
  )
}
