import GrammarSectionComponent from "@/components/dashboard/studentDashboard/overview/notes/GrammarSection";
import NotesHeader from "@/components/dashboard/studentDashboard/overview/notes/NotesHeader";
import TopicCard from "@/components/dashboard/studentDashboard/overview/notes/TopicCard";
import { Button } from "@/components/ui/button";
import { notesData } from "@/data/notesJsonData";

export default function Notes() {
     return (
          <div className="min-h-screen  py-8">
               <div className="container mx-auto px-4 ">
                    <NotesHeader
                         title={notesData.title}
                         subtitle={notesData.subtitle}
                    />

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                         {/* Topics Sidebar */}
                         <div className="lg:col-span-1 space-y-6">
                              <div className=" rounded-lg border bg-foreground-white  p-4">
                                   <h2 className="text-xl font-semibold text-foreground mb-4">
                                        Topics
                                   </h2>
                                   <div className="space-y-4">
                                        {notesData.topics.map((topic) => (
                                             <TopicCard
                                                  key={topic.id}
                                                  topic={topic}
                                             />
                                        ))}
                                   </div>
                              </div>
                         </div>

                         {/* Main Content */}
                         <div className="lg:col-span-3">
                              <GrammarSectionComponent section={notesData.grammarSection} />
                              {/* Practice Section */}
                         <div className="mt-8 p-4 bg rounded-lg border ">
                              <div className="mb-4">
                                   <h4 className="text-lg font-semibold text-foreground mb-2">
                                        Ready to Practice?
                                   </h4>
                                   <p className="text-sm text-foreground">
                                        Test your comprehension with related exercises
                                   </p>
                              </div>
                              <Button className="w-full text-foreground">
                                   Go to Exercises
                              </Button>
                         </div>
                         </div>
                         
                    </div>
               </div>
          </div>
     );
}