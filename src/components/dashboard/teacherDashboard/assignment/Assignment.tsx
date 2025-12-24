import React from 'react'
import TabHeader from '../TabHeader'
import AssignmentCard from './AssignmentCard'
import { assignmentdata } from './assignmentData'

type Props = {}

export default function Assignment({}: Props) {
  return (
    <div className='mt-5 '>
        <TabHeader title='Assignment'  description='Design engaging tasks for learners.' btnText='Create New Lesson'   />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]  ">
            {assignmentdata.map((assignment , index) => (<AssignmentCard key={index} title={assignment.title} tags={assignment.tags} description={assignment.descreption} totalStudents={assignment.students}    />) )}
 
        </div>
    </div>
  )
}