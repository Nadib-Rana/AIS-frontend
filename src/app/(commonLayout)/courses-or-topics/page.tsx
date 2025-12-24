import CoursesBanner from '@/components/commonLayout/coursesAndTopics/CoursesBanner'
import ExploreByCategory from '@/components/commonLayout/coursesAndTopics/ExploreByCategory'
import Faq from '@/components/commonLayout/coursesAndTopics/Faq'
import ImproveEnglish from '@/components/commonLayout/coursesAndTopics/ImproveEnglish'
import WhatOurStudentsSay from '@/components/commonLayout/home/WhatOurStudentsSay/WhatOurStudentsSay'
import React from 'react'

export default function CoursesOrTopics() {
  return (
    <div>
        <CoursesBanner />
        <ExploreByCategory />
        <ImproveEnglish />
        <Faq />
        <WhatOurStudentsSay />
    </div>
  )
}
