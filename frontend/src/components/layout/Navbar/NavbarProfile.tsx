export default function NavbarProfile() {
  return (
    <div
      className="
        flex
        items-center
        gap-3
        rounded-2xl
        border
        border-white/10
        bg-white/5
        px-4
        py-2
      "
    >
      <div
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-indigo-500
          to-cyan-500
          font-semibold
        "
      >
        IA
      </div>

      <div>

        <p className="text-sm font-medium">

          Cloud Admin

        </p>

        <p className="text-xs text-slate-400">

          Administrator

        </p>

      </div>

    </div>
  );
}