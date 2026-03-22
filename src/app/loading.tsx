export default function Loading() {
  return (
    <div className="min-h-screen bg-deep-black flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-urban-orange border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="font-display text-2xl tracking-wider animate-pulse">
          LOADING...
        </p>
      </div>
    </div>
  );
}
