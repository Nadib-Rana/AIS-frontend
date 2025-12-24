import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog" 
import { Plus } from "lucide-react" 
import ModalForm from "./ModalForm";

type Props = {
    btnText?: string;
}

export default function DashboardModal({btnText }: Props) {
    return (
        <Dialog>
            <DialogTrigger>
                <div   className="flex py-4 px-5 rounded-[12px] hover:bg-primary bg-primary cursor-pointer leading-[18px] font-medium     "   >
                    <Plus className=" mr-2.5  " size={16} />
                    <span>{btnText}</span>
                </div>
            </DialogTrigger>
            <DialogContent style={{ width: "720px", maxWidth: "720px" }} className="    ">
                <DialogHeader>
                    <DialogTitle>Create New Reading Text</DialogTitle>
                    <DialogDescription>
                        Fill in the details below to create a new learning text for your students
                    </DialogDescription>
                </DialogHeader>

                {/* form */}
                <ModalForm/>
            </DialogContent>
        </Dialog>
    )
}