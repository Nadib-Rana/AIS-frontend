import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

export interface CreateGrammarData {
    title: string;
    examples: number;
    content: string;
    status: "Published" | "Draft";
}

interface CreateGrammarModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (data: CreateGrammarData) => void;
}

export function CreateGrammarModal({ isOpen, onClose, onCreate }: CreateGrammarModalProps) {
    const [form, setForm] = useState<CreateGrammarData>({
        title: "",
        examples: 0,
        content: "",
        status: "Draft",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: name === "examples" ? Number(value) : value }));
    };

    const handleStatus = (value: "Published" | "Draft") => {
        setForm((prev) => ({ ...prev, status: value }));
    };

    const handleCreate = () => {
        if (!form.title.trim()) return;
        onCreate(form);
        setForm({ title: "", examples: 0, content: "", status: "Draft" });
        onClose();
    };

    const handleClose = () => {
        setForm({ title: "", examples: 0, content: "", status: "Draft" });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-muted-foreground/10 p-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">Create New Grammar Explanation</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            Fill in the details below to create a new grammar explanation
                        </p>
                    </div>
                    <button onClick={handleClose} className="text-muted-foreground hover:text-foreground">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Title</label>
                        <Input name="title" value={form.title} onChange={handleChange} placeholder="e.g., Passive Voice in Different Tenses" className="bg-muted/50" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Examples</label>
                            <Input name="examples" type="number" value={form.examples === 0 ? "" : String(form.examples)} onChange={handleChange} placeholder="Number of examples" className="bg-muted/50" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2">Content</label>
                        <Textarea name="content" value={form.content} onChange={handleChange} placeholder="Write notes, examples and explanation here..." className="bg-muted/50 min-h-32" />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-2">Publication Status</label>
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <input type="radio" id="publish" name="status" checked={form.status === "Published"} onChange={() => handleStatus("Published")} className="w-4 h-4 accent-yellow-300" />
                                <label htmlFor="publish" className="text-sm cursor-pointer">Publish Now</label>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="radio" id="draft" name="status" checked={form.status === "Draft"} onChange={() => handleStatus("Draft")} className="w-4 h-4 accent-yellow-300" />
                                <label htmlFor="draft" className="text-sm cursor-pointer">Save as Draft</label>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="sticky bottom-0 bg-white border-t border-muted-foreground/10 p-6 flex gap-3 justify-end">
                    <Button variant="outline" onClick={handleClose}>Cancel</Button>
                    <Button onClick={handleCreate} className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400">Save</Button>
                </div>
            </div>
        </div>
    );
}
