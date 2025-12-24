import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Edit2, Trash2 } from "lucide-react";

interface LearningTextCardProps {
    id: string;
    title: string;
    difficulty: "Easy" | "Hard";
    relatedExercises: number;
    status: "Published" | "Draft";
    lastEdited: string;
    onPreview: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
}

export function LearningTextCard({
    id,
    title,
    difficulty,
    relatedExercises,
    status,
    lastEdited,
    onPreview,
    onEdit,
    onDelete,
}: LearningTextCardProps) {
    const difficultyColors = {
        Easy: "bg-yellow-100 text-yellow-800",
        Hard: "bg-red-100 text-red-800",
    };

    const statusColors = {
        Published: "bg-yellow-200 text-yellow-900",
        Draft: "bg-gray-200 text-gray-900",
    };

    return (
        <div className="bg-white rounded-lg border border-muted-foreground/10 p-6 space-y-4 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold">{title}</h3>
                </div>
                <Badge className={`${difficultyColors[difficulty]} text-xs`}>
                    {difficulty}
                </Badge>
            </div>

            {/* Content Info */}
            <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Related Exercises</span>
                    <span className="font-medium">{relatedExercises}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Status</span>
                    <Badge className={`${statusColors[status]} text-xs`}>
                        {status}
                    </Badge>
                </div>
                <div className="text-xs text-muted-foreground">
                    {lastEdited}
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-2 border-t border-muted-foreground/10">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPreview(id)}
                    className="flex-1 text-xs"
                >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                </Button>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(id)}
                    className="border-1 hover:text-foreground"
                >
                   <Edit2 className=" " />
                </Button>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(id)}
                    className="border-1 hover:text-destructive/80"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
