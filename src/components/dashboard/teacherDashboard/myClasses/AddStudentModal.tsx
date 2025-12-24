import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import { X, Search } from "lucide-react";
import Image from "next/image";

interface Student {
    id: string;
    name: string;
    email: string;
    studentId: string;
    avatar: string;
}

interface AddStudentModalProps {
    isOpen: boolean;
    onClose: () => void;
    allStudents: Student[];
    enrolledStudents: Student[];
    onAddStudents: (students: Student[]) => void;
}

export function AddStudentModal({
    isOpen,
    onClose,
    allStudents,
    enrolledStudents,
    onAddStudents,
}: AddStudentModalProps) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedStudents, setSelectedStudents] = useState<Student[]>([]);

    const filteredStudents = allStudents.filter(
        (student) =>
            !enrolledStudents.find((enrolled) => enrolled.id === student.id) &&
            (student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.studentId.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const handleSelectStudent = (student: Student) => {
        const isSelected = selectedStudents.some((s) => s.id === student.id);
        setSelectedStudents(
            isSelected
                ? selectedStudents.filter((s) => s.id !== student.id)
                : [...selectedStudents, student]
        );
    };

    const handleAddToClass = () => {
        onAddStudents(selectedStudents);
        setSelectedStudents([]);
        setSearchTerm("");
        onClose();
    };

    const handleClose = () => {
        setSelectedStudents([]);
        setSearchTerm("");
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="max-w-[540px] max-h-[90vh] overflow-y-auto rounded-xl">
                <DialogHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <DialogTitle className="text-2xl">Add Students to Class</DialogTitle>
                            <DialogDescription className="text-base mt-1">
                                Search and select students to add to your class.
                            </DialogDescription>
                        </div>
                        <button
                            onClick={handleClose}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>
                </DialogHeader>

                <div className="space-y-6 mt-6">
                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                        <Input
                            type="text"
                            placeholder="Search students by ID, name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 h-11 bg-muted/50"
                        />
                    </div>

                    {/* Students List */}
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => {
                                const isSelected = selectedStudents.some((s) => s.id === student.id);
                                return (
                                    <div
                                        key={student.id}
                                        onClick={() => handleSelectStudent(student)}
                                        className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                            isSelected
                                                ? "border-yellow-300 bg-yellow-50"
                                                : "border-muted-foreground/20 bg-white hover:border-muted-foreground/40"
                                        }`}
                                    >
                                        <div
                                            className={`shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center ${
                                                isSelected
                                                    ? "bg-yellow-300 border-yellow-300"
                                                    : "border-muted-foreground/40"
                                            }`}
                                        >
                                            {isSelected && (
                                                <svg
                                                    className="w-4 h-4 text-yellow-900"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            )}
                                        </div>

                                        <Image
                                            src={student.avatar}
                                            alt={student.name}
                                            width={40}
                                            height={40}
                                            className="w-10 h-10 rounded-full"
                                        />

                                        <div className="flex-1 min-w-0">
                                            <p className="font-semibold text-sm">{student.name}</p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {student.email}
                                            </p>
                                        </div>

                                        <Badge className="bg-yellow-300 text-yellow-900 text-xs shrink-0">
                                            {student.studentId}
                                        </Badge>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="text-center py-8 text-muted-foreground">
                                {searchTerm ? "No students found" : "All students already enrolled"}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-muted-foreground/20">
                        <p className="text-sm text-muted-foreground">
                            {selectedStudents.length} student(s) selected
                        </p>

                        <div className="flex gap-3">
                            <Button variant="outline" onClick={handleClose} className="px-6">
                                Cancel
                            </Button>

                            <Button
                                onClick={handleAddToClass}
                                disabled={selectedStudents.length === 0}
                                className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400 px-6"
                            >
                                Add to Class
                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
