import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, X } from "lucide-react";

interface CreateLearningTextModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (data: CreateLearningTextData) => void;
}

export interface CreateLearningTextData {
    title: string;
    topic: string;
    selectedClass: string;
    textContent: string;
    attachedResources: File[];
    publicationStatus: "published" | "draft";
}

export function CreateLearningTextModal({
    isOpen,
    onClose,
    onCreate,
}: CreateLearningTextModalProps) {
    const [formData, setFormData] = useState<CreateLearningTextData>({
        title: "",
        topic: "",
        selectedClass: "",
        textContent: "",
        attachedResources: [],
        publicationStatus: "draft",
    });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSelectChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            selectedClass: value,
        }));
    };

    const handlePublicationChange = (value: "published" | "draft") => {
        setFormData((prev) => ({
            ...prev,
            publicationStatus: value,
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setFormData((prev) => ({
            ...prev,
            attachedResources: [...prev.attachedResources, ...files],
        }));
    };

    const handleRemoveFile = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            attachedResources: prev.attachedResources.filter((_, i) => i !== index),
        }));
    };

    const handleCreate = () => {
        if (formData.title && formData.topic && formData.textContent) {
            onCreate(formData);
            setFormData({
                title: "",
                topic: "",
                selectedClass: "",
                textContent: "",
                attachedResources: [],
                publicationStatus: "draft",
            });
            onClose();
        }
    };

    const handleClose = () => {
        setFormData({
            title: "",
            topic: "",
            selectedClass: "",
            textContent: "",
            attachedResources: [],
            publicationStatus: "draft",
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
                        <h2 className="text-2xl font-bold">Create New Reading Text</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            Fill in the details below to create a new learning text for your students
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
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Title</label>
                        <Input
                            name="title"
                            placeholder="e.g., The Future of Education"
                            value={formData.title}
                            onChange={handleInputChange}
                            className="bg-muted/50"
                        />
                    </div>

                    {/* Topic and Select Class */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Topic</label>
                            <Input
                                name="topic"
                                placeholder="e.g., The Future of Education"
                                value={formData.topic}
                                onChange={handleInputChange}
                                className="bg-muted/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold mb-2">
                                Select class
                            </label>
                            <select
                                value={formData.selectedClass}
                                onChange={(e) => handleSelectChange(e.target.value)}
                                className="w-full px-3 py-2 bg-muted/50 border border-muted-foreground/20 rounded-md text-sm"
                            >
                                <option value="">Select a class</option>
                                <option value="class-1">Class 1</option>
                                <option value="class-2">Class 2</option>
                                <option value="class-3">Class 3</option>
                                <option value="class-4">Class 4</option>
                            </select>
                        </div>
                    </div>

                    {/* Text Content */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Text Content.</label>
                        <Textarea
                            name="textContent"
                            placeholder="Write your reading passage here..."
                            value={formData.textContent}
                            onChange={handleInputChange}
                            className="bg-muted/50 min-h-32"
                        />
                    </div>

                    {/* Attach Resources */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Attach Resources</label>
                        <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg p-8 text-center space-y-4">
                            <Upload className="w-8 h-8 text-muted-foreground mx-auto" />
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Drag and drop files here, or click to browse
                                </p>
                            </div>
                            <input
                                type="file"
                                id="file-upload"
                                multiple
                                onChange={handleFileChange}
                                className="hidden"
                            />
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => document.getElementById("file-upload")?.click()}
                                className="text-xs"
                            >
                                Choose Files
                            </Button>
                        </div>

                        {/* Attached Files */}
                        {formData.attachedResources.length > 0 && (
                            <div className="mt-4 space-y-2">
                                <p className="text-sm font-medium">Attached Files:</p>
                                {formData.attachedResources.map((file, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between bg-muted/30 p-2 rounded text-sm"
                                    >
                                        <span className="truncate">{file.name}</span>
                                        <button
                                            onClick={() => handleRemoveFile(index)}
                                            className="text-destructive hover:text-destructive/80"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Publication Status */}
                    <div>
                        <label className="block text-sm font-semibold mb-3">
                            Publication Status
                        </label>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    id="publish-now"
                                    name="publication"
                                    value="published"
                                    checked={formData.publicationStatus === "published"}
                                    onChange={() => handlePublicationChange("published")}
                                    className="w-4 h-4 accent-yellow-300"
                                />
                                <label htmlFor="publish-now" className="text-sm cursor-pointer">
                                    Publish Now
                                </label>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    type="radio"
                                    id="save-draft"
                                    name="publication"
                                    value="draft"
                                    checked={formData.publicationStatus === "draft"}
                                    onChange={() => handlePublicationChange("draft")}
                                    className="w-4 h-4 accent-yellow-300"
                                />
                                <label htmlFor="save-draft" className="text-sm cursor-pointer">
                                    Save as Draft
                                </label>
                            </div>
                        </div>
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
                        Save Draft
                    </Button>
                </div>
            </div>
        </div>
    );
}
