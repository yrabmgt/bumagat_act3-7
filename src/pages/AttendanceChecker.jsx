import { useState } from "react";

function AttendanceChecker() {
  const [employeeName, setEmployeeName] = useState("");
  const [timeIn, setTimeIn] = useState("");
  const [result, setResult] = useState(null);

  const checkAttendance = () => {
    if (employeeName === "" || timeIn === "") {
      setResult({
        error: "Please enter the employee name and time in.",
      });
      return;
    }

    const time = Number(timeIn);

    if (time < 0 || time > 24) {
      setResult({
        error: "Invalid time.",
      });
    } else if (time <= 7) {
      setResult({
        name: employeeName,
        time: time,
        status: "On Time",
        message: "Status: On Time – Good job!",
      });
    } else if (time <= 8) {
      setResult({
        name: employeeName,
        time: time,
        status: "Late",
        message: "Status: Late – Please be on time tomorrow.",
      });
    } else {
      setResult({
        name: employeeName,
        time: time,
        status: "Very Late",
        message: "Status: Very Late – Report to your supervisor.",
      });
    }
  };

  const resetForm = () => {
    setEmployeeName("");
    setTimeIn("");
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6d6875]">
          Activity 05
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#2f2d35]">
          Employee Attendance Checker
        </h2>

        <p className="mt-2 text-sm text-[#77727a]">
          Check an employee's attendance based on their time in.
        </p>
      </div>

      <div className="rounded-3xl border border-[#6d6875] bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f0eef2] text-[#6d6875]">
          <svg
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0z"
            />

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M4 21a8 8 0 0116 0"
            />
          </svg>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-[#2f2d35]">
          Check Attendance
        </h3>

        <p className="mt-1 text-sm text-[#77727a]">
          Enter the employee's information below.
        </p>

        <div className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Employee Name
            </label>

            <input
              type="text"
              value={employeeName}
              onChange={(e) => setEmployeeName(e.target.value)}
              placeholder="Enter employee name"
              className="w-full rounded-xl border border-[#ddd9df] bg-[#faf9fb] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa5ad] focus:border-[#6d6875] focus:ring-4 focus:ring-[#6d6875]/15"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Time In
            </label>

            <input
              type="number"
              step="0.1"
              min="0"
              max="24"
              value={timeIn}
              onChange={(e) => setTimeIn(e.target.value)}
              placeholder="Example: 8.5 = 8:30 AM"
              className="w-full rounded-xl border border-[#ddd9df] bg-[#faf9fb] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa5ad] focus:border-[#6d6875] focus:ring-4 focus:ring-[#6d6875]/15"
            />

            <p className="mt-2 text-xs text-[#99949d]">
              Use decimal format. Example: 8.5 = 8:30 AM.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={checkAttendance}
              className="flex-1 rounded-xl bg-[#6d6875] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#5b5762] hover:shadow-md"
            >
              Check Attendance
            </button>

            <button
              onClick={resetForm}
              className="flex-1 rounded-xl bg-[#f0eef2] px-4 py-3 font-semibold text-[#6d6875] shadow-sm transition hover:bg-[#e5e2e8]"
            >
              Reset
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-7">
            {result.error ? (
              <div className="rounded-xl bg-[#f0eef2] px-4 py-3 text-sm font-medium text-[#6d6875]">
                {result.error}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#6d6875] bg-[#faf9fb] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#6d6875]">
                  Attendance Result
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex justify-between border-b border-[#e5e2e7] pb-3">
                    <span className="text-sm text-[#77727a]">
                      Employee Name
                    </span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.name}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-[#e5e2e7] pb-3">
                    <span className="text-sm text-[#77727a]">Time In</span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.time}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#e5e2e7] pb-3">
                    <span className="text-sm text-[#77727a]">
                      Attendance Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        result.status === "On Time"
                          ? "bg-green-100 text-green-700"
                          : result.status === "Late"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {result.status}
                    </span>
                  </div>

                  <div className="pt-1">
                    <p className="text-sm font-medium text-[#4f4b52]">
                      {result.message}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 rounded-xl border border-dashed border-[#6d6875] bg-[#faf9fb] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6d6875]">
            Attendance Guide
          </p>

          <div className="mt-3 space-y-2 text-xs text-[#77727a]">
            <p>
              <span className="font-semibold text-[#4f4b52]">7 or earlier</span>{" "}
              — On Time
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">Above 7 to 8</span>{" "}
              — Late
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">Above 8</span> —
              Very Late
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AttendanceChecker;
