import { Button } from "@/components/ui/button";
import { GrammarSection } from "@/type";

interface GrammarSectionProps {
  section: GrammarSection;
}

export default function GrammarSectionComponent({ section }: GrammarSectionProps) {
  return (
    <div className="bg rounded-lg border  p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-medium text-foreground mb-2">
          {section.title}
        </h2>
        <p className="text-foreground">
          {section.description}
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-medium text-foreground mb-4">
            {section.content.title}
          </h3>
          <p className="text-foreground mb-4">
            {section.content.description}
          </p>
        </div>

        <div className="space-y-3">
          {section.content.exercises.items.map((item, index) => (
            <div
              key={index}
              className="text-foreground font-medium p-3 bg rounded-lg border "
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
}