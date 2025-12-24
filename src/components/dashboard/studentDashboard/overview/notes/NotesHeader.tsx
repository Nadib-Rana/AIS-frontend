interface NotesHeaderProps {
  title: string;
  subtitle: string;
}

export default function NotesHeader({ title, subtitle }: NotesHeaderProps) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">
        {title}
      </h1>
      <p className="text-foreground">
        {subtitle}
      </p>
    </div>
  );
}