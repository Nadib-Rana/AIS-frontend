import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus } from "lucide-react";

interface SearchStudentSectionProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onOpenModal: () => void;
}

export function SearchStudentSection({ searchTerm, onSearchChange, onOpenModal }: SearchStudentSectionProps) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 md:gap-10 lg:gap-20 xl:gap-60">
            {/* Search Bar */}
            <div className="relative w-full md:flex-1">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <Input
                    type="text"
                    placeholder="Search students by name or email..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className=" w-200 pl-4 sm:pl-6 md:pl-10 h-10 sm:h-11 md:h-12 bg-muted/50 sm:w-64 md:w-80 lg:w-96"
                    aria-label="Search students"
                />
            </div>
            <div className="w-full md:w-auto mt-4 md:mt-0">
                <Button
                    onClick={onOpenModal}
                    className="text-foreground flex items-center gap-2 w-full md:w-auto justify-center"
                >
                    <Plus className="w-4 h-4" />
                    Add Student
                </Button>
            </div>
        </div>
    );
}
