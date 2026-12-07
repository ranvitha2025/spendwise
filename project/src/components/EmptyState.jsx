export default function EmptyState({ title, message }) {
  return (
    <div className="flex min-h-64 w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border-2 border-dashed border-gray-300 bg-white px-8 py-12 text-center">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        {message && (
          <p className="mt-2 text-sm leading-relaxed text-gray-500">{message}</p>
        )}
      </div>
    </div>
  );
}