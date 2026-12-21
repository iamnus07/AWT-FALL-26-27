import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-xl rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-gray-900">Hello, Next.js!</h1>
        <p className="mt-2 text-sm text-gray-600">
          AIUB Web Technologies - Lab Task 03
        </p>
        <Link
          href="/transport"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Go to Transport Pass Form
        </Link>
      </div>
    </main>
  );
}
