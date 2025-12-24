import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react";
import DashboardModal from "./modal/DashboardModal";

type Props = {
    title: string;
    description: string;
    btnText?: string;
}

export default function TabHeader({title , description , btnText  }: Props) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div className=""> 
            <h2 className=' font-semibold text-[32px] leading-[42px] text-foreground    '>{title}</h2>
            <p className=" font-medium text-base text-[24px] text-accent-foreground mt-3 opacity-75   ">{description}</p> 
        </div>

        <DashboardModal btnText={btnText}   />
    </div>
  )
}