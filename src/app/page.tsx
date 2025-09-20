// app/page.tsx
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600">Next.js 15 Simple Project</h1>
      <p className="mt-4 text-lg text-gray-700">
         ya mara Next.js 15 page hai 🎉
      </p>
      <button className="mt-6 rounded-xl bg-blue-600 px-6 py-2 text-white hover:bg-blue-700 transition">
        Click Me
      </button>
    </main>
  );
}
