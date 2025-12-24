"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExerciseItem } from "@/components/dashboard/teacherDashboard/mauritaTopics/exercises/ExerciseItem";
import { mockExercises, type Exercise } from "@/components/dashboard/teacherDashboard/mauritaTopics/exercises/exercisesData";
import { CreateExerciseModal, type CreateExerciseData } from "@/components/dashboard/teacherDashboard/mauritaTopics/exercises/CreateExerciseModal";

export default function MaturitaExercisesPage() {
    const [exercises, setExercises] = useState<Exercise[]>(mockExercises);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleEdit = (id: string) => {
        console.log("Edit exercise:", id);
        // TODO: Implement edit functionality
    };

    const handleStats = (id: string) => {
        console.log("View stats for exercise:", id);
        // TODO: Implement stats view functionality
    };

    const handleDelete = (id: string) => {
        setExercises(exercises.filter((exercise) => exercise.id !== id));
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleCreateExercise = (data: CreateExerciseData) => {
        const newExercise: Exercise = {
            id: String(exercises.length + 1),
            title: data.title,
            difficulty: (data.difficultyLevel.charAt(0).toUpperCase() + data.difficultyLevel.slice(1)) as "Easy" | "Medium" | "Hard",
            questions: 15,
            attempts: 0,
            avgScore: 0,
            duration: 20,
        };
        setExercises([newExercise, ...exercises]);
    };

    return (
        <div className="w-full p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Maturita Exercises</h1>
                    <p className="text-muted-foreground mt-1">
                        Create and manage practice exercises for exam topics
                    </p>
                </div>
                <Button
                    onClick={handleCreateNew}
                    className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400 flex items-center gap-2 rounded-lg px-4 py-2"
                >
                    <span className="text-xl">+</span>
                    Create Exercise
                </Button>
            </div>

            {/* Exercises List */}
            <div className="space-y-4">
                {exercises.map((exercise) => (
                    <ExerciseItem
                        key={exercise.id}
                        id={exercise.id}
                        title={exercise.title}
                        difficulty={exercise.difficulty}
                        category={exercise.category}
                        questions={exercise.questions}
                        attempts={exercise.attempts}
                        avgScore={exercise.avgScore}
                        duration={exercise.duration}
                        onEdit={handleEdit}
                        onStats={handleStats}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            {/* Create Exercise Modal */}
            <CreateExerciseModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={handleCreateExercise}
            />
        </div>
    );
}
