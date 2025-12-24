import LearningTextsCard from "@/components/dashboard/studentDashboard/overview/LearningTextsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { learningTextData } from "@/data/learningJsonData";



export default function MyLearningTextDashboard() {
    return (
        <div className="">
            <div className="mb-3">
                <h1 className="text-3xl font-bold text-foreground mb-4">Learning Texts</h1>
                <p className="text-muted-foreground">
                    Access your enrolled courses and materials
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {learningTextData.map((learningDataItem) => (
                    <LearningTextsCard
                        key={learningDataItem.id}
                        learningDataItem={learningDataItem}
                    />
                ))}
            </div>
            <Card className="mt-6">
                <CardContent className="  flex  items-center  justify-between">
                    <div >
                        <h2 className="text-lg font-semibold text-foreground ">Need more practice?</h2>
                        <p className="text-muted-foreground mb-6">
                            Explore our exercise library to enhance your skills further.
                        </p>
                    </div>
                    <Button className=" bg-primary text-foreground font-medium">
                        Go to Exercises
                    </Button>
                </CardContent>
            </Card>

        </div>
    );
}
