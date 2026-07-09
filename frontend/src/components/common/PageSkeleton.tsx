export default function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-8">

      {/* Header */}

      <div className="space-y-3">

        <div className="h-5 w-40 rounded-full bg-white/10" />

        <div className="h-10 w-80 rounded-xl bg-white/10" />

        <div className="h-4 w-[520px] rounded-full bg-white/10" />

      </div>

      {/* Stat Cards */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {[1, 2, 3, 4].map((item) => (

          <div
            key={item}
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#111827]
              p-6
            "
          >

            <div className="h-4 w-28 rounded bg-white/10" />

            <div className="mt-6 h-10 w-24 rounded bg-white/10" />

            <div className="mt-4 h-3 w-36 rounded bg-white/10" />

          </div>

        ))}

      </div>

      {/* Large Card */}

      <div
        className="
          h-80
          rounded-3xl
          border
          border-white/10
          bg-[#111827]
        "
      />

    </div>
  );
}