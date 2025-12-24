interface Lesson {
    id: string;
    title: string;
    description: string;
}

interface LessonDetailHeaderProps {
    lesson: Lesson;
}

export function LessonDetailHeader({ lesson }: LessonDetailHeaderProps) {
    return (
        <div>
            <h1 className="text-2xl font-bold">{lesson.title}</h1>
            <p className="text-sm text-muted-foreground">
                {lesson.description}
            </p>
        </div>
    );
}
