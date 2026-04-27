import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="rounded-lg bg-white px-8 py-6 text-center shadow-sm">
        <h1 className="text-xl font-semibold text-slate-700">
          Certificate Verification
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Open a verification URL like:
        </p>
        <Link
          href="/v/d5452bd7-bc70-4b8e-9c5e-7cf74ab9b06b"
          className="mt-2 inline-block text-sm font-medium text-sky-600 hover:underline"
        >
          /v/d5452bd7-bc70-4b8e-9c5e-7cf74ab9b06b
        </Link>
      </div>
    </main>
  );
}
