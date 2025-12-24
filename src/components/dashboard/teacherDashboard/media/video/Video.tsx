import TabHeader from '../../TabHeader'
import { mediaData } from '../mediaData'
import MediaCard from '../MediaCard'

type Props = {}

export default function Video({}: Props) {
  return (
    <div className='mt-5'>
        <TabHeader title='Video Lessons'  description='Upload and manage educational videos' btnText='Create New Lesson'   />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5  ">
            {mediaData.map((video , index) => (<MediaCard key={index} image={video.image} title={video.title}  views={video.views} tag={video.tag} date={video.date}     />) )}
        </div>
    </div>
  )
}