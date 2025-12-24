"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LearningTextCard } from "@/components/dashboard/teacherDashboard/mauritaTopics/learningTexts/LearningTextCard";
import { mockLearningTexts, type LearningText } from "@/components/dashboard/teacherDashboard/mauritaTopics/learningTexts/learningTextsData";
import { CreateLearningTextModal, type CreateLearningTextData } from "@/components/dashboard/teacherDashboard/learningTexts/CreateLearningTextModal";

export default function LearningTextsPage() {
    const [learningTexts, setLearningTexts] = useState<LearningText[]>(mockLearningTexts);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePreview = (id: string) => {
        console.log("Preview text:", id);
        // TODO: Implement preview functionality
    };

    const handleEdit = (id: string) => {
        console.log("Edit text:", id);
        // TODO: Implement edit functionality
    };

    const handleDelete = (id: string) => {
        setLearningTexts(learningTexts.filter((text) => text.id !== id));
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleCreateLearningText = (data: CreateLearningTextData) => {
        const newText: LearningText = {
            id: String(learningTexts.length + 1),
            title: data.title,
            difficulty: "Easy",
            relatedExercises: 0,
            status: data.publicationStatus === "published" ? "Published" : "Draft",
            lastEdited: "Just now",
        };
        setLearningTexts([newText, ...learningTexts]);
    };

    return (
        <div className="w-full p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Learning Texts</h1>
                    <p className="text-muted-foreground mt-1">
                        Create and manage reading materials for Maturita exam preparation
                    </p>
                </div>
                <Button
                    onClick={handleCreateNew}
                    className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400 flex items-center gap-2"
                >
                    <span className="text-xl">+</span>
                    Create New learning Text
                </Button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {learningTexts.map((text) => (
                    <LearningTextCard
                        key={text.id}
                        id={text.id}
                        title={text.title}
                        difficulty={text.difficulty}
                        relatedExercises={text.relatedExercises}
                        status={text.status}
                        lastEdited={text.lastEdited}
                        onPreview={handlePreview}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            {/* Create Learning Text Modal */}
            <CreateLearningTextModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={handleCreateLearningText}
            />
        </div>
    );
}
