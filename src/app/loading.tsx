export default function Loading() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-3 motion-reduce:animate-none">
      <div className="h-4 w-1/3 rounded-sm bg-lilac" />
      <div className="h-4 w-full rounded-sm bg-lilac" />
      <div className="h-4 w-5/6 rounded-sm bg-lilac" />
    </div>
  );
}
