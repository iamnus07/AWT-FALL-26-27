import { FEE_PER_MONTH } from "../validate";

type PassCardProps = {
  fullName: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: number;
  onReset: () => void;
};

export default function PassCard({
  fullName,
  studentId,
  route,
  pickupSlot,
  months,
  onReset,
}: PassCardProps) {
  const totalFee = FEE_PER_MONTH * months;

  return (
    <div className="mx-auto w-full max-w-lg rounded-xl border border-green-200 bg-white p-6 shadow-md">
      <div className="mb-4 rounded-lg bg-green-50 p-4 text-center">
        <h2 className="text-xl font-bold text-green-700">
          Application Confirmed!
        </h2>
        <p className="mt-1 text-sm text-green-600">
          Your AIUB Transport Pass details are below.
        </p>
      </div>

      <div className="space-y-3 text-sm text-gray-800">
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-500">Full Name</span>
          <span className="font-semibold">{fullName}</span>
        </div>
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-500">Student ID</span>
          <span className="font-semibold">{studentId}</span>
        </div>
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-500">Route</span>
          <span className="font-semibold">{route}</span>
        </div>
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-500">Pickup Slot</span>
          <span className="font-semibold">{pickupSlot}</span>
        </div>
        <div className="flex justify-between border-b border-gray-100 pb-2">
          <span className="font-medium text-gray-500">Months</span>
          <span className="font-semibold">
            {months} {months === 1 ? "month" : "months"}
          </span>
        </div>
        <div className="flex justify-between rounded-lg bg-blue-50 p-3 text-base">
          <span className="font-semibold text-blue-800">Total Fee</span>
          <span className="font-bold text-blue-900">{totalFee} Tk</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
