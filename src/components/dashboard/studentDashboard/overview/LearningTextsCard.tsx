import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, User, Video, ListTodo } from "lucide-react";
import Link from "next/link";
type learningDataItem = {
    id: number;
    title: string;
    instructor: string;
    description: string;
    videosDuration: number;
    type: string;
    status: string;
    icon: string;
};

export default function LearningTextsCard({ learningDataItem }: { learningDataItem: learningDataItem }) {
    return (
        <Card>
            <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-foreground" />
                    </div>

                    {learningDataItem.status == "complete" && (
                        <Badge variant="secondary" className="bg-primary/40">
                            {learningDataItem.status}
                        </Badge>
                    )}
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2">
                    {learningDataItem.title}
                </h3>

                <div className="flex items-center gap-2 mb-3">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                        {learningDataItem.instructor}
                    </span>
                </div>

                <p className="text-sm text-foreground mb-4 line-clamp-2">
                    {learningDataItem.description}
                </p>

                <div className="flex items-center justify-between mb-4 text-sm text-foreground">
                    <div className="flex items-center gap-1.5">
                        <Video className="w-4 h-4" />
                        <span>{learningDataItem.videosDuration} min</span>
                    </div>

                    <Badge variant="secondary" className="bg-primary">
                        {learningDataItem.type}
                    </Badge>
                </div>

                {/* Push button to bottom */}
                <div className="mt-auto">
                    <Link href={`/student-dashboard/maurita/learning-texts/${learningDataItem.id}`}>
                        {learningDataItem.status === "Uncomplete" ? (
                            <Button className="w-full bg text-foreground font-medium">
                                Read Now
                            </Button>
                        ) : (
                            <Button className="w-full font-medium bg-neutral-gray text-foreground hover:bg-accent">
                                Read Again
                            </Button>
                        )}
                    </Link>
                </div>
            </CardContent>
        </Card>

    );
}
