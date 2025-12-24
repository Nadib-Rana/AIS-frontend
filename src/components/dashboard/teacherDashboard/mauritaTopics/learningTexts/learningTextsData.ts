export interface LearningText {
    id: string;
    title: string;
    difficulty: "Easy" | "Hard";
    relatedExercises: number;
    status: "Published" | "Draft";
    lastEdited: string;
}

export const mockLearningTexts: LearningText[] = [
    {
        id: "1",
        title: "Environmental Protection",
        difficulty: "Easy",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
    {
        id: "2",
        title: "Environmental Protection",
        difficulty: "Hard",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
    {
        id: "3",
        title: "Environmental Protection",
        difficulty: "Easy",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
    {
        id: "4",
        title: "Environmental Protection",
        difficulty: "Easy",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
    {
        id: "5",
        title: "Environmental Protection",
        difficulty: "Easy",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
    {
        id: "6",
        title: "Environmental Protection",
        difficulty: "Easy",
        relatedExercises: 10,
        status: "Published",
        lastEdited: "Last edited 3 days ago",
    },
];
