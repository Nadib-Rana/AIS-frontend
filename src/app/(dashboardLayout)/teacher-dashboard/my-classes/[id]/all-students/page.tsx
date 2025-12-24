"use client";

import { useState, use } from "react";
import { Button } from "@/components/ui/button";
import { LessonDetailHeader } from "@/components/dashboard/teacherDashboard/myClasses/LessonDetailHeader";
import { SearchStudentSection } from "@/components/dashboard/teacherDashboard/myClasses/SearchStudentSection";
import { StudentSearchResults } from "@/components/dashboard/teacherDashboard/myClasses/StudentSearchResults";
import { EnrolledStudentsTable } from "@/components/dashboard/teacherDashboard/myClasses/EnrolledStudentsTable";
import { AddStudentModal } from "@/components/dashboard/teacherDashboard/myClasses/AddStudentModal";
import { lessonsList, mockStudents, type Student, type Lesson } from "@/components/dashboard/teacherDashboard/myClasses/lessonData";

export default function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Pre-populate with first 6 students
    const [classStudents, setClassStudents] = useState<Student[]>(mockStudents.slice(0, 6));

    // Get lesson data from ID
    const lesson = lessonsList.find((l) => l.id === id) || lessonsList[0];

    const filteredStudents = mockStudents.filter(
        (s) =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const addStudent = (student: Student) => {
        if (!classStudents.find((s) => s.id === student.id)) {
            setClassStudents([...classStudents, student]);
        }
    };

    const removeStudent = (studentId: string) => {
        setClassStudents(classStudents.filter((s) => s.id !== studentId));
    };

    const handleAddStudents = (students: Student[]) => {
        const newStudents = students.filter(
            (student) => !classStudents.find((s) => s.id === student.id)
        );
        setClassStudents([...classStudents, ...newStudents]);
    };

    return (
        <section className="w-full p-6 space-y-6">
            {/* Header Component */}
            <LessonDetailHeader lesson={lesson} />

            {/* Search Student Section Component */}
            <SearchStudentSection 
                searchTerm={searchTerm} 
                onSearchChange={setSearchTerm}
                onOpenModal={() => setIsModalOpen(true)}
            />

            {/* Student Search Results Component */}
            <StudentSearchResults
                searchTerm={searchTerm}
                filteredStudents={filteredStudents}
                onAddStudent={addStudent}
            />

            {/* Enrolled Students Table Component */}
            <EnrolledStudentsTable classStudents={classStudents} onRemoveStudent={removeStudent} />

            {/* Add Student Modal */}
            <AddStudentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                allStudents={mockStudents}
                enrolledStudents={classStudents}
                onAddStudents={handleAddStudents}
            />

            {/* Floating Add Student Button */}
            <div className="fixed bottom-6 right-6">
                <Button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-yellow-300 text-yellow-900 hover:bg-yellow-400 shadow-lg rounded-full w-14 h-14 flex items-center justify-center"
                    size="lg"
                >
                    +
                </Button>
            </div>
        </section>
    );
}
