"use client";

interface Student {
  name: string;
  email: string;
  progress: number;
  score: number;
  performance: string;
}

export function StudentProgressItem({ student }: { student: Student }) {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between w-full border-b py-6 gap-4">
      {/* Left Section */}
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xl">
          {student.name.charAt(0)}
        </div>

        {/* Name + Email + Progress */}
        <div>
          <h3 className="font-semibold text-lg">{student.name}</h3>
          <p className="text-sm text-muted-foreground">{student.email}</p>

          <div className="mt-3">
            <span className="text-sm font-medium">Overall Progress</span>

            <div className="w-full bg-gray-200 h-2 rounded mt-1">
              <div
                className="h-full rounded bg-yellow-400"
                style={{ width: `${student.progress}%` }}
              />
            </div>

            <span className="text-xs text-muted-foreground">
              {student.progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-12 md:gap-16">
        {/* Average Score */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Average Score</p>
          <p className="font-semibold text-lg">{student.score}%</p>
        </div>

        {/* Performance */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Performance</p>
          <p className="font-semibold text-lg">{student.performance}</p>
        </div>

        {/* Feedback Button */}
        <button className="px-4 py-2 border rounded-lg hover:bg-gray-100 transition text-sm">
          Feedback
        </button>
      </div>
    </div>
  );
}
