import { AquariumScene } from "@/components/features/AquariumScene";

export default function S1Page() {
  return (
    <main className="min-h-screen bg-[#F7F9FB] px-6 py-8 md:px-12">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-[#1F2933] md:text-3xl">Aquarium 3D Scene</h1>
          <span className="rounded-full bg-[#3EC6B6]/15 px-3 py-1 text-sm font-medium text-[#1F2933]">
            Route: S1
          </span>
        </div>
        <p className="max-w-3xl text-sm text-[#6B7280] md:text-base">
          Interactive fish tank with dynamic waterline, clickable filter, animated fish behavior,
          drag-reactive plant physics, and realistic seabed composition.
        </p>
        <AquariumScene />
      </section>
    </main>
  );
}
