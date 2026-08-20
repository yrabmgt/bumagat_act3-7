import { useState } from "react";

import Login from "./pages/Login";
import GradeEvaluation from "./pages/GradeEvaluation";
import PasswordChecker from "./pages/PasswordChecker";
import ElectricityBill from "./pages/ElectricityBill";
import AttendanceChecker from "./pages/AttendanceChecker";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-[#faf9f8] text-[#2f2d35]">
      <nav className="sticky top-0 z-50 border-b border-[#ebe7e5] bg-white/95 px-6 py-4 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <button
            onClick={() => setPage("home")}
            className="text-xl font-bold tracking-tight text-[#2f2d35]"
          >
            <span className="text-[#b5838d]">React</span> Activity Portal
          </button>

          <div className="hidden items-center gap-1 md:flex">
            <button
              onClick={() => setPage("home")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "home"
                  ? "bg-[#6d6875] text-white"
                  : "text-[#6d6875] hover:bg-[#f1eef0]"
              }`}
            >
              Home
            </button>

            <button
              onClick={() => setPage("activity1")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "activity1"
                  ? "bg-[#ffcdb2] text-[#5f463d]"
                  : "text-[#6d6875] hover:bg-[#fff1eb]"
              }`}
            >
              Activity 1
            </button>

            <button
              onClick={() => setPage("activity2")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "activity2"
                  ? "bg-[#ffb4a2] text-[#633f39]"
                  : "text-[#6d6875] hover:bg-[#fff0ec]"
              }`}
            >
              Activity 2
            </button>

            <button
              onClick={() => setPage("activity3")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "activity3"
                  ? "bg-[#e5989b] text-white"
                  : "text-[#6d6875] hover:bg-[#fdf0f1]"
              }`}
            >
              Activity 3
            </button>

            <button
              onClick={() => setPage("activity4")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "activity4"
                  ? "bg-[#b5838d] text-white"
                  : "text-[#6d6875] hover:bg-[#f7eff1]"
              }`}
            >
              Activity 4
            </button>

            <button
              onClick={() => setPage("activity5")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                page === "activity5"
                  ? "bg-[#6d6875] text-white"
                  : "text-[#6d6875] hover:bg-[#f1eef0]"
              }`}
            >
              Activity 5
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-10">
        {page === "home" && (
          <div>
            <section className="relative overflow-hidden rounded-[2rem] border border-[#ebe7e5] bg-white px-6 py-16 text-center shadow-sm md:px-12">
              <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#ffcdb2]/30 blur-3xl" />

              <div className="absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-[#b5838d]/20 blur-3xl" />

              <div className="relative">
                <span className="inline-block rounded-full bg-[#f7eff1] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#b5838d]">
                  Welcome
                </span>

                <h2 className="mt-6 text-4xl font-bold tracking-tight text-[#2f2d35] md:text-6xl">
                  React <span className="text-[#b5838d]">Activity</span> Portal
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#77727a] md:text-lg">
                  Explore interactive activities built with React and modern web
                  technologies.
                </p>

                <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#b5838d]" />
              </div>
            </section>

            <section className="mt-12">
              <div className="mb-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b5838d]">
                  Activities
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#2f2d35]">
                  Choose an activity
                </h3>

                <p className="mt-1 text-sm text-[#77727a]">
                  Select one of the activities below to get started.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                <button
                  onClick={() => setPage("activity1")}
                  className="group rounded-2xl border border-[#ffcdb2] bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#ffcdb2]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff3ed] text-[#a86f5b]">
                    <span className="text-xl">01</span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#a86f5b]">
                    Activity 1
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#2f2d35]">
                    Login Authentication
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#77727a]">
                    User login system with validation and authentication.
                  </p>

                  <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#ffcdb2] text-[#a86f5b] transition group-hover:bg-[#ffcdb2] group-hover:text-[#5f463d]">
                    →
                  </div>
                </button>

                <button
                  onClick={() => setPage("activity2")}
                  className="group rounded-2xl border border-[#ffb4a2] bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#ffb4a2]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff0ec] text-[#c06f60]">
                    <span className="text-xl">02</span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#c06f60]">
                    Activity 2
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#2f2d35]">
                    Grade Evaluation
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#77727a]">
                    Evaluate student scores and display corresponding remarks.
                  </p>

                  <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#ffb4a2] text-[#c06f60] transition group-hover:bg-[#ffb4a2] group-hover:text-[#633f39]">
                    →
                  </div>
                </button>

                <button
                  onClick={() => setPage("activity3")}
                  className="group rounded-2xl border border-[#e5989b] bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#e5989b]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fdf0f1] text-[#a9565d]">
                    <span className="text-xl">03</span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#a9565d]">
                    Activity 3
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#2f2d35]">
                    Password Checker
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#77727a]">
                    Check password strength with a visual strength indicator.
                  </p>

                  <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#e5989b] text-[#a9565d] transition group-hover:bg-[#e5989b] group-hover:text-white">
                    →
                  </div>
                </button>

                <button
                  onClick={() => setPage("activity4")}
                  className="group rounded-2xl border border-[#b5838d] bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#b5838d]/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f7eff1] text-[#79535c]">
                    <span className="text-xl">04</span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#79535c]">
                    Activity 4
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#2f2d35]">
                    Electricity Bill
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#77727a]">
                    Calculate electricity bill based on consumption and rates.
                  </p>

                  <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#b5838d] text-[#79535c] transition group-hover:bg-[#b5838d] group-hover:text-white">
                    →
                  </div>
                </button>

                <button
                  onClick={() => setPage("activity5")}
                  className="group rounded-2xl border border-[#6d6875] bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#6d6875]/20"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0eef2] text-[#6d6875]">
                    <span className="text-xl">05</span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#6d6875]">
                    Activity 5
                  </p>

                  <h4 className="mt-2 text-xl font-bold text-[#2f2d35]">
                    Attendance Checker
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-[#77727a]">
                    Check employee attendance status based on time in.
                  </p>

                  <div className="mt-6 flex h-9 w-9 items-center justify-center rounded-full border border-[#6d6875] text-[#6d6875] transition group-hover:bg-[#6d6875] group-hover:text-white">
                    →
                  </div>
                </button>
              </div>
            </section>
          </div>
        )}

        {page === "activity1" && <Login />}
        {page === "activity2" && <GradeEvaluation />}
        {page === "activity3" && <PasswordChecker />}
        {page === "activity4" && <ElectricityBill />}
        {page === "activity5" && <AttendanceChecker />}
      </main>
    </div>
  );
}

export default App;
