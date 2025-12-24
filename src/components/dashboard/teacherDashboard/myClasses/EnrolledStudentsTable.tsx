import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, Trash2 } from "lucide-react";
import Image from "next/image";

interface Student {
    id: string;
    name: string;
    email: string;
    studentId: string;
    avatar: string;
}

interface EnrolledStudentsTableProps {
    classStudents: Student[];
    onRemoveStudent: (studentId: string) => void;
}

export function EnrolledStudentsTable({ classStudents, onRemoveStudent }: EnrolledStudentsTableProps) {
    if (classStudents.length === 0) return null;

    return (
        <div className="space-y-4">
            <h2 className="text-xl font-semibold">Students Enrolled ({classStudents.length})</h2>
            <div className="bg-white rounded-lg border border-muted-foreground/20 overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-muted-foreground/20 bg-muted/30">
                            <th className="text-left py-3 px-4 font-semibold text-sm">Name</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Email</th>
                            <th className="text-left py-3 px-4 font-semibold text-sm">Student ID</th>
                            <th className="text-right py-3 px-4 font-semibold text-sm">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classStudents.map((student) => (
                            <tr key={student.id} className="border-b border-muted-foreground/10 hover:bg-muted/20 transition-colors">
                                <td className="py-3 px-4">
                                    <div className="flex items-center gap-3">
                                        <Image
                                            src={student.avatar}
                                            alt={student.name}
                                            width={32}
                                            height={32}
                                            className="w-8 h-8 rounded-full"
                                        />
                                        <span className="text-sm font-medium">{student.name}</span>
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-sm text-muted-foreground">{student.email}</td>
                                <td className="py-3 px-4">
                                    <Badge className="bg-yellow-300 text-yellow-900 text-xs">
                                        {student.studentId}
                                    </Badge>
                                </td>
                                <td className="py-3 px-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <Button size="sm" variant="ghost" className="text-muted-foreground">
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            className="text-destructive hover:text-destructive/80"
                                            onClick={() => onRemoveStudent(student.id)}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
