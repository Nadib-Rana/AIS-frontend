export interface Exercise {
    id: string;
    title: string;
    difficulty: "Easy" | "Medium" | "Hard";
    category?: string;
    questions: number;
    attempts: number;
    avgScore: number;
    duration: number;
}

export const mockExercises: Exercise[] = [
    {
        id: "1",
        title: "True or False Quiz",
        difficulty: "Medium",
        questions: 15,
        attempts: 87,
        avgScore: 82,
        duration: 20,
    },
    {
        id: "2",
        title: "Vocabulary Gap Fill",
        difficulty: "Hard",
        questions: 15,
        attempts: 87,
        avgScore: 82,
        duration: 20,
    },
    {
        id: "3",
        title: "Sentence Ordering Challenge",
        difficulty: "Easy",
        questions: 15,
        attempts: 87,
        avgScore: 82,
        duration: 20,
    },
    {
        id: "4",
        title: "True or False Quiz",
        difficulty: "Medium",
        category: "Education",
        questions: 15,
        attempts: 87,
        avgScore: 82,
        duration: 20,
    },
];
