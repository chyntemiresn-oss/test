export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-6 py-10">
      <div className="skeleton h-6 w-40" />
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="skeleton h-64 w-full" />
        ))}
      </div>
    </div>
  );
}
