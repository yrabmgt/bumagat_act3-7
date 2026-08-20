import { useState } from "react";

function GradeEvaluation() {
  const [studentName, setStudentName] = useState("");
  const [score, setScore] = useState("");
  const [result, setResult] = useState(null);

  const evaluateGrade = () => {
    if (studentName === "" || score === "") {
      setResult({
        error: "Please enter the student name and score.",
      });
      return;
    }

    const grade = Number(score);

    if (grade < 0 || grade > 100) {
      setResult({
        error: "Invalid score",
      });
    } else if (grade >= 90) {
      setResult({
        name: studentName,
        score: grade,
        remarks: "Excellent",
      });
    } else if (grade >= 85) {
      setResult({
        name: studentName,
        score: grade,
        remarks: "Very Good",
      });
    } else if (grade >= 80) {
      setResult({
        name: studentName,
        score: grade,
        remarks: "Good",
      });
    } else if (grade >= 75) {
      setResult({
        name: studentName,
        score: grade,
        remarks: "Passed",
      });
    } else {
      setResult({
        name: studentName,
        score: grade,
        remarks: "Failed",
      });
    }
  };

  const clearForm = () => {
    setStudentName("");
    setScore("");
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c06f60]">
          Activity 02
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#2f2d35]">
          Student Grade Evaluation
        </h2>

        <p className="mt-2 text-sm text-[#77727a]">
          Enter a student's score to evaluate their grade.
        </p>
      </div>

      <div className="rounded-3xl border border-[#ffb4a2] bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff0ec] text-[#c06f60]">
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
              d="M12 14l9-5-9-5-9 5 9 5z"
            />

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              d="M5 12.5V16c4 2.5 10 2.5 14 0v-3.5"
            />
          </svg>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-[#2f2d35]">
          Evaluate Student
        </h3>

        <p className="mt-1 text-sm text-[#77727a]">
          Fill in the student's information below.
        </p>

        <div className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Student Name
            </label>

            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
              className="w-full rounded-xl border border-[#e5d8d3] bg-[#fffaf8] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#ffb4a2] focus:ring-4 focus:ring-[#ffb4a2]/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Score
            </label>

            <input
              type="number"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Enter score (0–100)"
              className="w-full rounded-xl border border-[#e5d8d3] bg-[#fffaf8] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#ffb4a2] focus:ring-4 focus:ring-[#ffb4a2]/20"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={evaluateGrade}
              className="flex-1 rounded-xl bg-[#ffb4a2] px-4 py-3 font-semibold text-[#633f39] shadow-sm transition hover:bg-[#ffa995] hover:shadow-md"
            >
              Evaluate
            </button>

            <button
              onClick={clearForm}
              className="flex-1 rounded-xl bg-[#6d6875] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#5b5762] hover:shadow-md"
            >
              Clear
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-7">
            {result.error ? (
              <div className="rounded-xl bg-[#fff0ec] px-4 py-3 text-sm font-medium text-[#b45f51]">
                {result.error}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#ffb4a2] bg-[#fffaf8] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c06f60]">
                  Evaluation Result
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex justify-between border-b border-[#eee3df] pb-3">
                    <span className="text-sm text-[#77727a]">Student Name</span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.name}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-[#eee3df] pb-3">
                    <span className="text-sm text-[#77727a]">Score</span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.score}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-[#77727a]">Remarks</span>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-bold ${
                        result.remarks === "Excellent"
                          ? "bg-green-100 text-green-700"
                          : result.remarks === "Very Good"
                            ? "bg-emerald-100 text-emerald-700"
                            : result.remarks === "Good"
                              ? "bg-blue-100 text-blue-700"
                              : result.remarks === "Passed"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                      }`}
                    >
                      {result.remarks}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 rounded-xl border border-dashed border-[#ffb4a2] bg-[#fffaf8] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#c06f60]">
            Grade Guide
          </p>

          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#77727a]">
            <p>
              <span className="font-semibold text-[#4f4b52]">90–100</span>{" "}
              Excellent
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">85–89</span> Very
              Good
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">80–84</span> Good
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">75–79</span> Passed
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">Below 75</span>{" "}
              Failed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GradeEvaluation;
