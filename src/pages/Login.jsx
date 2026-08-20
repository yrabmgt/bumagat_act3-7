import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "" || password === "") {
      setMessage("Please enter username and password.");
    } else if (username === "admin" && password === "1234") {
      setMessage("Login successful!");
      setLoggedIn(true);
    } else {
      setMessage("Invalid username or password.");
    }
  };

  const handleLogout = () => {
    setUsername("");
    setPassword("");
    setMessage("");
    setLoggedIn(false);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a86f5b]">
          Activity 01
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#2f2d35]">
          Login Authentication
        </h2>

        <p className="mt-2 text-sm text-[#77727a]">
          Enter your credentials to access your account.
        </p>
      </div>

      {!loggedIn ? (
        <div className="rounded-3xl border border-[#ffcdb2] bg-white p-8 shadow-sm">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff3ed] text-[#a86f5b]">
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
            Welcome back
          </h3>

          <p className="mt-1 text-sm text-[#77727a]">
            Please enter your login details below.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full rounded-xl border border-[#e5d8d3] bg-[#fffaf8] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#ffcdb2] focus:ring-4 focus:ring-[#ffcdb2]/20"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#e5d8d3] bg-[#fffaf8] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#ffcdb2] focus:ring-4 focus:ring-[#ffcdb2]/20"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#ffcdb2] px-4 py-3 font-semibold text-[#5f463d] shadow-sm transition hover:bg-[#ffbfa0] hover:shadow-md"
            >
              Login
            </button>
          </form>

          {message && (
            <div className="mt-5 rounded-xl bg-[#fff3ed] px-4 py-3 text-sm font-medium text-[#a86f5b]">
              {message}
            </div>
          )}

          <div className="mt-6 rounded-xl border border-dashed border-[#ffcdb2] bg-[#fffaf8] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#a86f5b]">
              Demo Account
            </p>

            <div className="mt-2 text-sm text-[#77727a]">
              <p>
                Username:{" "}
                <span className="font-semibold text-[#4f4b52]">admin</span>
              </p>

              <p>
                Password:{" "}
                <span className="font-semibold text-[#4f4b52]">1234</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl border border-[#ffcdb2] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fff3ed] text-[#a86f5b]">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#a86f5b]">
            Login Successful
          </p>

          <h3 className="mt-2 text-2xl font-bold text-[#2f2d35]">
            Welcome, {username}!
          </h3>

          <p className="mt-2 text-sm text-[#77727a]">
            You have successfully logged in.
          </p>

          <button
            onClick={handleLogout}
            className="mt-7 rounded-xl bg-[#6d6875] px-7 py-3 font-semibold text-white transition hover:bg-[#5b5762]"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Login;
