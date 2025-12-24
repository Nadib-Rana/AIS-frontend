import Image from 'next/image' 
import { mediaItem } from './mediaData'
import {   Edit,  Eye,   Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'


 

export default function MediaCard({image , title , tag , views , date }: mediaItem) {
  return (
    <div className=' rounded-[12px] overflow-hidden   '  >

        {/* image */}
        <Image src={image} alt={image} width={100} height={100} className=' w-full max-h-[171px]    '  />

        {/* text */}
        <div className="p-4 bg-muted   ">
            <h3 className="text-lg leading-[28px]  ">{title}</h3>

            <p className="py-1 px-3 text-[12px] leading-[16px] bg-primary text-foreground w-fit rounded-full mt-2   ">{tag}</p>

            {/* view-date */}
            <div className="flex justify-between mt-3 pt-2 border-t border-border   ">
                <div className="flex items-center gap-1 text-[14px] text-foreground opacity-75    ">
                    <Eye className='text-inherit  text-[12px]  '/>
                    {views}
                    <span>views</span>
                </div>

                <p className="text-foreground opacity-75 text-[14px]   ">{date}</p>
            </div>

            {/* buttons */}
            <div className="flex mt-5 gap-2   ">
                <Button variant={'outline'} className=' bg-transparent cursor-pointer flex-1  '  >
                    <Edit className=' mr-2  '  size={16}  />
                    <span>Edit</span>
                </Button>
                <Button variant={'outline'} className=' bg-transparent cursor-pointer  '  >
                    <Trash2 className='  '  size={16}  /> 
                </Button>
            </div>
        </div>
    </div>
  )
}