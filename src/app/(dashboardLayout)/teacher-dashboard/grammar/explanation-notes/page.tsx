"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { GrammarCard } from "@/components/dashboard/teacherDashboard/grammar/GrammarCard";
import { mockGrammarExplanations, type GrammarExplanation } from "@/components/dashboard/teacherDashboard/grammar/grammarData";
import { CreateGrammarModal, type CreateGrammarData } from "@/components/dashboard/teacherDashboard/grammar/CreateGrammarModal";

export default function GrammarExplanationsPage() {
    const [grammarExplanations, setGrammarExplanations] = useState<GrammarExplanation[]>(mockGrammarExplanations);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePreview = (id: string) => {
        console.log("Preview grammar:", id);
        // TODO: Implement preview functionality
    };

    const handleEdit = (id: string) => {
        console.log("Edit grammar:", id);
        // TODO: Implement edit functionality
    };

    const handleDelete = (id: string) => {
        setGrammarExplanations(grammarExplanations.filter((item) => item.id !== id));
    };

    const handleCreateNew = () => {
        setIsModalOpen(true);
    };

    const handleCreateGrammar = (data: CreateGrammarData) => {
        const newItem: GrammarExplanation = {
            id: String(grammarExplanations.length + 1),
            title: data.title,
            examples: data.examples || 0,
            status: data.status,
        };
        setGrammarExplanations([newItem, ...grammarExplanations]);
    };

    return (
        <div className="w-full p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Grammar Explanations</h1>
                    <p className="text-muted-foreground mt-1">
                        Create and manage grammar lessons, notes, and examples
                    </p>
                </div>
                <Button
                    onClick={handleCreateNew}
                    className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400 flex items-center gap-2"
                >
                    <span className="text-xl">+</span>
                    Create New Grammar Explanations
                </Button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {grammarExplanations.map((item) => (
                    <GrammarCard
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        examples={item.examples}
                        status={item.status}
                        onPreview={handlePreview}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
            {/* Create Modal */}
            <CreateGrammarModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onCreate={handleCreateGrammar} />
        </div>
    );
}
