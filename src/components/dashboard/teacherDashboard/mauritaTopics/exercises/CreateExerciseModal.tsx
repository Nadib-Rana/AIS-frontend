import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X } from "lucide-react";

interface CreateExerciseModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (data: CreateExerciseData) => void;
}

export interface CreateExerciseData {
    title: string;
    topicCategory: string;
    difficultyLevel: string;
    exerciseType: string;
    selectedTypes: string[];
}

export function CreateExerciseModal({
    isOpen,
    onClose,
    onCreate,
}: CreateExerciseModalProps) {
    const [formData, setFormData] = useState<CreateExerciseData>({
        title: "",
        topicCategory: "",
        difficultyLevel: "",
        exerciseType: "",
        selectedTypes: [],
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleAddType = () => {
        if (formData.exerciseType && !formData.selectedTypes.includes(formData.exerciseType)) {
            setFormData((prev) => ({
                ...prev,
                selectedTypes: [...prev.selectedTypes, prev.exerciseType],
                exerciseType: "",
            }));
        }
    };

    const handleRemoveType = (type: string) => {
        setFormData((prev) => ({
            ...prev,
            selectedTypes: prev.selectedTypes.filter((t) => t !== type),
        }));
    };

    const handleCreate = () => {
        if (formData.title && formData.topicCategory && formData.difficultyLevel) {
            onCreate(formData);
            setFormData({
                title: "",
                topicCategory: "",
                difficultyLevel: "",
                exerciseType: "",
                selectedTypes: [],
            });
            onClose();
        }
    };

    const handleClose = () => {
        setFormData({
            title: "",
            topicCategory: "",
            difficultyLevel: "",
            exerciseType: "",
            selectedTypes: [],
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-muted-foreground/10 p-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">Create New Exercise</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            Fill in the details below to create a new Maturita exercise for your students
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="text-muted-foreground hover:text-foreground"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Exercise Title */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Exercise Title</label>
                        <Input
                            name="title"
                            placeholder="e.g., The Future of Education"
                            value={formData.title}
                            onChange={handleInputChange}
                            className="bg-muted/50"
                        />
                    </div>

                    {/* Topic Category and Difficulty Level */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Topic Category</label>
                            <select
                                value={formData.topicCategory}
                                onChange={(e) => handleSelectChange("topicCategory", e.target.value)}
                                className="w-full px-3 py-2 bg-muted/50 border border-muted-foreground/20 rounded-md text-sm"
                            >
                                <option value="">Select type</option>
                                <option value="reading">Reading Comprehension</option>
                                <option value="writing">Writing</option>
                                <option value="vocabulary">Vocabulary</option>
                                <option value="grammar">Grammar</option>
                                <option value="listening">Listening</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2">Difficulty Level</label>
                            <select
                                value={formData.difficultyLevel}
                                onChange={(e) => handleSelectChange("difficultyLevel", e.target.value)}
                                className="w-full px-3 py-2 bg-muted/50 border border-muted-foreground/20 rounded-md text-sm"
                            >
                                <option value="">Select difficulty</option>
                                <option value="easy">Easy</option>
                                <option value="medium">Medium</option>
                                <option value="hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    {/* Exercise Type */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Exercise Type</label>
                        <div className="flex gap-2">
                            <select
                                value={formData.exerciseType}
                                onChange={(e) => handleSelectChange("exerciseType", e.target.value)}
                                className="flex-1 px-3 py-2 bg-muted/50 border border-muted-foreground/20 rounded-md text-sm"
                            >
                                <option value="">Select type</option>
                                <option value="true-false">True or False</option>
                                <option value="multiple-choice">Multiple Choice</option>
                                <option value="gap-fill">Gap Fill</option>
                                <option value="matching">Matching</option>
                                <option value="ordering">Sentence Ordering</option>
                            </select>
                            <Button
                                onClick={handleAddType}
                                disabled={!formData.exerciseType}
                                className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400"
                                size="sm"
                            >
                                Add
                            </Button>
                        </div>

                        {/* Selected Types */}
                        {formData.selectedTypes.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-3">
                                {formData.selectedTypes.map((type) => (
                                    <div
                                        key={type}
                                        className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full text-sm"
                                    >
                                        <span>{type}</span>
                                        <button
                                            onClick={() => handleRemoveType(type)}
                                            className="text-muted-foreground hover:text-foreground"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t border-muted-foreground/10 p-6 flex gap-3 justify-end">
                    <Button variant="outline" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleCreate}
                        className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400"
                    >
                        Save Question
                    </Button>
                </div>
            </div>
        </div>
    );
}
