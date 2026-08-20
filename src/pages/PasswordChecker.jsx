import { useState } from "react";

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);

  const checkPassword = () => {
    if (password === "") {
      setResult({
        error: "Please enter a password.",
      });
    } else if (password.length < 6) {
      setResult({
        strength: "Weak Password",
        message: "Status: Weak – Create a stronger password.",
        width: "w-1/3",
        color: "bg-red-500",
      });
    } else if (password.length <= 9) {
      setResult({
        strength: "Medium Password",
        message: "Status: Weak – Create a stronger password.",
        width: "w-2/3",
        color: "bg-yellow-500",
      });
    } else {
      setResult({
        strength: "Strong Password",
        message: "Status: Strong – You can use this password.",
        width: "w-full",
        color: "bg-green-500",
      });
    }
  };

  const clearPassword = () => {
    setPassword("");
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a9565d]">
          Activity 03
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#2f2d35]">
          Password Strength Checker
        </h2>

        <p className="mt-2 text-sm text-[#77727a]">
          Check the strength of your password based on its length.
        </p>
      </div>

      <div className="rounded-3xl border border-[#e5989b] bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fdf0f1] text-[#a9565d]">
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
              d="M15 11V7a3 3 0 00-6 0v4m-2 0h10a2 2 0 012 2v6a2 2 0 01-2 2H7a2 2 0 01-2-2v-6a2 2 0 012-2z"
            />
          </svg>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-[#2f2d35]">
          Check Your Password
        </h3>

        <p className="mt-1 text-sm text-[#77727a]">
          Enter a password to see its strength.
        </p>

        <div className="mt-7">
          <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-xl border border-[#e5d8d3] bg-[#fffafa] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#e5989b] focus:ring-4 focus:ring-[#e5989b]/20"
          />
        </div>

        <div className="mt-5 flex gap-3">
          <button
            onClick={checkPassword}
            className="flex-1 rounded-xl bg-[#e5989b] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#d78388] hover:shadow-md"
          >
            Check Password
          </button>

          <button
            onClick={clearPassword}
            className="flex-1 rounded-xl bg-[#6d6875] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#5b5762] hover:shadow-md"
          >
            Clear
          </button>
        </div>

        {result && (
          <div className="mt-7">
            {result.error ? (
              <div className="rounded-xl bg-[#fdf0f1] px-4 py-3 text-sm font-medium text-[#a9565d]">
                {result.error}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#e5989b] bg-[#fffafa] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#a9565d]">
                  Password Status
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#2f2d35]">
                    {result.strength}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      result.strength === "Strong Password"
                        ? "bg-green-100 text-green-700"
                        : result.strength === "Medium Password"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {result.strength === "Strong Password"
                      ? "Strong"
                      : result.strength === "Medium Password"
                        ? "Medium"
                        : "Weak"}
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#77727a]">{result.message}</p>

                <div className="mt-5">
                  <div className="h-3 w-full overflow-hidden rounded-full bg-[#f1e5e6]">
                    <div
                      className={`h-full ${result.width} ${result.color} transition-all duration-500`}
                    ></div>
                  </div>

                  <div className="mt-2 flex justify-between text-xs text-[#999194]">
                    <span>Weak</span>
                    <span>Medium</span>
                    <span>Strong</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 rounded-xl border border-dashed border-[#e5989b] bg-[#fffafa] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#a9565d]">
            Password Guide
          </p>

          <div className="mt-3 space-y-2 text-xs text-[#77727a]">
            <p>
              <span className="font-semibold text-[#4f4b52]">
                Less than 6 characters
              </span>{" "}
              — Weak
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">
                6–9 characters
              </span>{" "}
              — Medium
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">
                10 or more characters
              </span>{" "}
              — Strong
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PasswordChecker;
