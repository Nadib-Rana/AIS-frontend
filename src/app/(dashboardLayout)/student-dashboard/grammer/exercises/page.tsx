// app/student-dashboard/my-exercises/page.tsx  (or wherever it is)

import GrammarCard from "@/components/dashboard/studentDashboard/overview/grammer/GrammarCard";
import GrammarTabs from "@/components/dashboard/studentDashboard/overview/grammer/GrammarTabs";
import { getGrammerData } from "@/data/grammerJsonData";
import { SearchParams } from "@/type";


export default async function MyGrammarDashboard({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const tab = params.tab || "all";
  const data = getGrammerData ; // => call the function to get data 
  // Filter data based on tab
  const filteredData = data.filter((item) => {
    if (tab === "all") return true;
    if (tab === "in-progress") return item.status === "In Progress";
    if (tab === "completed") return item.status === "Complete";
    return true;
  });

  return (
    <div>
      <div className="mb-3">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Grammar Exercises
        </h1>
        <p className="text-muted-foreground">
          Access your enrolled courses and materials
        </p>
      </div>

      <GrammarTabs />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredData.length === 0 ? (
          <p className="col-span-full text-center text-muted-foreground py-10">
            No exercises found in this category.
          </p>
        ) : (
          filteredData.map((exerciseDataIteam) => (
            <GrammarCard
              key={exerciseDataIteam.id}
              exerciseDataIteam={exerciseDataIteam}
            />
          ))
        )}
      </div>
    </div>
  );
}