import { Button } from '@/components/ui/button'
import { Edit, TimerIcon, Trash2 } from 'lucide-react'
import React from 'react'

type Props = {
    title: string;
    tags: string[];
    description: string;
    totalStudents: number;
}

export default function AssignmentCard({title , tags , description , totalStudents }: Props) {
  return (
        <div className=' rounded-[12px] overflow-hidden  bg-muted    '  >
  
        {/* text */}
        <div className="p-4  ">
            <h3 className="font-medium text-base leading-24px   ">{title}</h3>
            
            <div className="flex">
                {tags.map((tag , index) => (
                    <p key={index} className="py-1 px-3 text-[12px] leading-[16px] bg-primary text-foreground w-fit rounded-full mt-2 mr-2   ">{tag}</p>
                ))}
            </div> 

            <p className=" font-medium text-[12px ] leading-[18px] mt-3   ">{description}</p>
 
            {/* buttons */}
            <div className="flex justify-between items-center mt-5 gap-2 pt-5 border-t border-border   ">

                <div className="">
                    <TimerIcon className=' inline-block mr-2  '  size={16}  />
                    <span className=" font-medium text-[14px]   ">{totalStudents} Students</span>
                </div>

                <div className=""> 
                    <Button   className=' bg-transparent cursor-pointer text-foreground hover:text-white     '  >
                        <Edit className='   '  size={16}  /> 
                    </Button>
                    <Button  className=' bg-transparent cursor-pointer text-foreground hover:text-red-500   '  >
                        <Trash2 className='  '  size={16}  /> 
                    </Button>
                </div>
            </div>
        </div>
    </div>
  )
}