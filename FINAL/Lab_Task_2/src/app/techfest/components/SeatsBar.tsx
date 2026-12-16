type SeatsBarProps = {
  booked: number;
  seats: number;
};

export default function SeatsBar({ booked, seats }: SeatsBarProps) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;
  const barColor = isFull ? "bg-red-500" : "bg-blue-600";

  return (
    <div className="mt-4">
      <div className="mb-1 flex justify-between text-xs text-gray-600">
        <span>
          {booked} / {seats} seats booked
        </span>
        <span className={isFull ? "font-semibold text-red-600" : "text-gray-500"}>
          {isFull ? "Full" : `${seats - booked} left`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-2.5 rounded-full ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
