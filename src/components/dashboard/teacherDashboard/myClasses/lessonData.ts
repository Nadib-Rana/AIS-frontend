// Mock data - Move this to a separate data file in the future
export interface Student {
    id: string;
    name: string;
    email: string;
    studentId: string;
    avatar: string;
}

export interface Lesson {
    id: string;
    title: string;
    description: string;
}

export const lessonsList: Lesson[] = [
    {
        id: "1",
        title: "Present Perfect vs Past Simple",
        description: "Understanding the key differences and usage patterns",
    },
    {
        id: "2",
        title: "Academic Vocabulary Building",
        description: "Understanding the key differences and usage patterns",
    },
    {
        id: "3",
        title: "Essay Writing Techniques",
        description: "Understanding the key differences and usage patterns",
    },
    {
        id: "4",
        title: "Conditional Sentences",
        description: "Understanding the key differences and usage patterns",
    },
];

export const mockStudents: Student[] = [
    {
        id: "1",
        name: "Nayan DHali",
        email: "rahim.ahmed@example.com",
        studentId: "STU001",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nayan",
    },
    {
        id: "2",
        name: "Rahim Ahmed",
        email: "rahim.ahmed@example.com",
        studentId: "STU002",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim1",
    },
    {
        id: "3",
        name: "Rahim Ahmed",
        email: "rahim.ahmed@example.com",
        studentId: "STU003",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim2",
    },
    {
        id: "4",
        name: "Rahim Ahmed",
        email: "rahim.ahmed@example.com",
        studentId: "STU004",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim3",
    },
    {
        id: "5",
        name: "Rahim Ahmed",
        email: "rahim.ahmed@example.com",
        studentId: "STU005",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim4",
    },
    {
        id: "6",
        name: "Rahim Ahmed",
        email: "rahim.ahmed@example.com",
        studentId: "STU006",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rahim5",
    },
];
