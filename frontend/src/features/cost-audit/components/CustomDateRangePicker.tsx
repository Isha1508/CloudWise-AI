import { CalendarDays } from "lucide-react";

interface Props {
  visible: boolean;
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onApply: () => void;
}

export default function CustomDateRangePicker({
  visible,
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onApply,
}: Props) {
  if (!visible) {
    return null;
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      "
    >
      <div className="mb-6 flex items-center gap-3">
        <CalendarDays
          size={22}
          className="text-indigo-400"
        />

        <h2 className="text-xl font-semibold text-white">
          Custom Audit Range
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            Start Date
          </label>

          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              onStartDateChange(e.target.value)
            }
            className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-black/20
              px-4
              py-3
              text-white
              outline-none
              transition
              focus:border-indigo-500
            "
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-gray-400">
            End Date
          </label>

          <input
            type="date"
            value={endDate}
            onChange={(e) =>
              onEndDateChange(e.target.value)
            }
            className="
              w-full
              rounded-xl
              border
              border-white/10
              bg-black/20
              px-4
              py-3
              text-white
              outline-none
              transition
              focus:border-indigo-500
            "
          />
        </div>

      </div>

      <button
        onClick={onApply}
        disabled={!startDate || !endDate}
        className="
          mt-6
          rounded-xl
          bg-indigo-600
          px-6
          py-3
          font-semibold
          text-white
          transition
          hover:bg-indigo-500
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Run Audit
      </button>
    </section>
  );
}