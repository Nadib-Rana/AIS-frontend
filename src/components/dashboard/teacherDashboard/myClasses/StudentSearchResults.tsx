import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface Student {
    id: string;
    name: string;
    email: string;
    studentId: string;
    avatar: string;
}

interface StudentSearchResultsProps {
    searchTerm: string;
    filteredStudents: Student[];
    onAddStudent: (student: Student) => void;
}

export function StudentSearchResults({ searchTerm, filteredStudents, onAddStudent }: StudentSearchResultsProps) {
    if (!searchTerm) return null;

    return (
        <div className="bg-white rounded-lg border border-muted-foreground/20">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-muted-foreground/20 bg-muted/30">
                        <th className="text-left py-3 px-4 font-semibold text-sm">Name</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm">Email</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm">Student ID</th>
                        <th className="text-left py-3 px-4 font-semibold text-sm"></th>
                    </tr>
                </thead>
                <tbody>
                    {filteredStudents.map((student) => (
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
                            <td className="py-3 px-4 text-right">
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => onAddStudent(student)}
                                    className="text-xs"
                                >
                                    Add
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
