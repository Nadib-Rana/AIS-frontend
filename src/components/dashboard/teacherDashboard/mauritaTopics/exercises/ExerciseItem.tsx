import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit2, BarChart3, Trash2 } from "lucide-react";

interface ExerciseItemProps {
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    category?: string;
    questions: number;
    attempts: number;
    avgScore: number;
    duration: number;
    onEdit: (id: string) => void;
    onStats: (id: string) => void;
    onDelete: (id: string) => void;
}

export function ExerciseItem({
    id,
    title,
    difficulty,
    questions,
    attempts,
    avgScore,
    duration,
    onEdit,
    onStats,
    onDelete,
}: ExerciseItemProps) {
    const difficultyColors = {
        Easy: "bg-yellow-100 text-yellow-800",
        Medium: "bg-yellow-200 text-yellow-900",
        Hard: "bg-red-100 text-red-800",
    };

    return (
        <div className="bg-white rounded-lg border border-muted-foreground/10 p-4 space-y-4 hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <Badge className={`${difficultyColors[difficulty]} text-xs`}>
                        {difficulty}
                    </Badge>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Questions */}
                <div className="flex items-center gap-3 bg-yellow-50 rounded-lg p-3">
                    <div className="bg-yellow-200 text-yellow-900 rounded-lg p-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 1 1 0 00-1-1H5a3 3 0 000 6h.02a1 1 0 01.82 1.573l-.99 1.42A1 1 0 005 13H4a1 1 0 100 2h1a1 1 0 001-1v-.357a1 1 0 00-.553-.894l-1.005-1.42a1 1 0 01.31-1.294 1 1 0 001.11.17l1.07.536a2 2 0 00.946.121l1.37-.193a6 6 0 012.583.756l1.996 1.331A1 1 0 0016 11v-2a1 1 0 10-2 0v1.06a4 4 0 00-1.792-.282l-1.370.193a4 4 0 01-1.368-.175l-1.070-.536a3 3 0 00-3.333.51l-.993 1.42a1 1 0 01.31 1.294l-.99 1.42A3 3 0 008 17h1a3 3 0 100-6H7a2 2 0 00-2 2v1a2 2 0 01-2-2V5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Questions</p>
                        <p className="text-lg font-semibold">{questions}</p>
                    </div>
                </div>

                {/* Attempts */}
                <div className="flex items-center gap-3 bg-yellow-50 rounded-lg p-3">
                    <div className="bg-yellow-200 text-yellow-900 rounded-lg p-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.5 17a4.5 4.5 0 01-1.44-8.765 4.5 4.5 0 018.302-3.046 3.5 3.5 0 014.504 4.272A4 4 0 1015.5 17H5.5zm3.75-2.75a.75.75 0 001.5 0V9.66l1.95 2.25a.75.75 0 101.14-.988l-3.25-3.75a.75.75 0 00-1.14 0l-3.25 3.75a.75.75 0 101.14.988l1.95-2.25v4.59z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Attempts</p>
                        <p className="text-lg font-semibold">{attempts}</p>
                    </div>
                </div>

                {/* Avg Score */}
                <div className="flex items-center gap-3 bg-yellow-50 rounded-lg p-3">
                    <div className="bg-yellow-200 text-yellow-900 rounded-lg p-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Avg Score</p>
                        <p className="text-lg font-semibold">{avgScore}%</p>
                    </div>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-3 bg-yellow-50 rounded-lg p-3">
                    <div className="bg-yellow-200 text-yellow-900 rounded-lg p-2">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Duration</p>
                        <p className="text-lg font-semibold">{duration} min</p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-muted-foreground/10">
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onEdit(id)}
                    className="text-muted-foreground hover:text-foreground"
                >
                    <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onStats(id)}
                    className="text-muted-foreground hover:text-foreground"
                >
                    <BarChart3 className="w-4 h-4" />
                </Button>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onDelete(id)}
                    className="text-destructive hover:text-destructive/80"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
