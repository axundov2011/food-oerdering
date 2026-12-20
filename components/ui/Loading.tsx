// Shown by loading.jsx files while a page reads from the database.
const Loading = ({ text = "Loading..." }: { text?: string }) => (
  <div className="container mx-auto flex flex-col items-center justify-center gap-4 py-32" role="status">
    <span className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    <span className="font-dancing text-2xl">{text}</span>
  </div>
);

export default Loading;
