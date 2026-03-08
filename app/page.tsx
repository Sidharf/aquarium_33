export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F9FB] px-6">
      <div className="w-full max-w-xl rounded-2xl border border-[#E6EAF0] bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-[#1F2933]">Aquarium Benchmark</h1>
        <p className="mt-3 text-[#6B7280]">
          Open the implemented scene route below:
        </p>
        <a
          href="/s1"
          className="mt-6 inline-flex rounded-full bg-[#3EC6B6] px-5 py-2.5 font-medium text-[#0D1C2E] transition hover:bg-[#2fb5a6]"
        >
          Go to S1 Aquarium
        </a>
      </div>
    </main>
  );
}
