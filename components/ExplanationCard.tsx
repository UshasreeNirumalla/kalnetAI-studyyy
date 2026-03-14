export default function ExplanationCard({ explanation }: any) {
  if (!explanation) return null;

  return (
    <div className="mt-6 p-5 border rounded bg-gray-100">
      <h2 className="text-lg font-bold mb-2">Explanation</h2>
      <p>{explanation}</p>
    </div>
  );
}