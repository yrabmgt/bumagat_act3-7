import { useState } from "react";

function ElectricityBill() {
  const [customerName, setCustomerName] = useState("");
  const [consumption, setConsumption] = useState("");
  const [result, setResult] = useState(null);

  const calculateBill = () => {
    if (customerName === "" || consumption === "") {
      setResult({
        error: "Please enter the customer name and consumption.",
      });
      return;
    }

    const kwh = Number(consumption);

    if (kwh < 0) {
      setResult({
        error: "Invalid consumption.",
      });
    } else {
      let rate;

      if (kwh <= 100) {
        rate = 10;
      } else if (kwh <= 200) {
        rate = 12;
      } else if (kwh <= 300) {
        rate = 15;
      } else {
        rate = 18;
      }

      const totalBill = kwh * rate;

      let usageStatus;

      if (totalBill >= 5000) {
        usageStatus = "High Electricity Usage";
      } else {
        usageStatus = "Normal Electricity Usage";
      }

      setResult({
        name: customerName,
        consumption: kwh,
        rate: rate,
        bill: totalBill,
        status: usageStatus,
      });
    }
  };

  const clearForm = () => {
    setCustomerName("");
    setConsumption("");
    setResult(null);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#79535c]">
          Activity 04
        </p>

        <h2 className="mt-2 text-3xl font-bold text-[#2f2d35]">
          Electricity Bill Calculator
        </h2>

        <p className="mt-2 text-sm text-[#77727a]">
          Calculate the electricity bill based on consumption.
        </p>
      </div>

      <div className="rounded-3xl border border-[#b5838d] bg-white p-8 shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f7eff1] text-[#79535c]">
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
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        </div>

        <h3 className="mt-6 text-xl font-semibold text-[#2f2d35]">
          Calculate Your Bill
        </h3>

        <p className="mt-1 text-sm text-[#77727a]">
          Enter the customer's information below.
        </p>

        <div className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Customer Name
            </label>

            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Enter customer name"
              className="w-full rounded-xl border border-[#ddd3d5] bg-[#fbf9fa] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#b5838d] focus:ring-4 focus:ring-[#b5838d]/20"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#4f4b52]">
              Consumption (kWh)
            </label>

            <input
              type="number"
              min="0"
              value={consumption}
              onChange={(e) => setConsumption(e.target.value)}
              placeholder="Enter consumption"
              className="w-full rounded-xl border border-[#ddd3d5] bg-[#fbf9fa] px-4 py-3 text-sm text-[#2f2d35] outline-none transition placeholder:text-[#aaa1a0] focus:border-[#b5838d] focus:ring-4 focus:ring-[#b5838d]/20"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={calculateBill}
              className="flex-1 rounded-xl bg-[#b5838d] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#a3727d] hover:shadow-md"
            >
              Calculate Bill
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
              <div className="rounded-xl bg-[#f7eff1] px-4 py-3 text-sm font-medium text-[#79535c]">
                {result.error}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#b5838d] bg-[#fbf9fa] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#79535c]">
                  Bill Summary
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex justify-between border-b border-[#e5dddf] pb-3">
                    <span className="text-sm text-[#77727a]">
                      Customer Name
                    </span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.name}
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-[#e5dddf] pb-3">
                    <span className="text-sm text-[#77727a]">Consumption</span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      {result.consumption} kWh
                    </span>
                  </div>

                  <div className="flex justify-between border-b border-[#e5dddf] pb-3">
                    <span className="text-sm text-[#77727a]">Rate Applied</span>

                    <span className="text-sm font-semibold text-[#2f2d35]">
                      ₱{result.rate} / kWh
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-[#e5dddf] pb-3">
                    <span className="text-sm text-[#77727a]">Total Bill</span>

                    <span className="text-xl font-bold text-[#79535c]">
                      ₱{result.bill.toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#77727a]">Usage Status</span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        result.status === "High Electricity Usage"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {result.status}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 rounded-xl border border-dashed border-[#b5838d] bg-[#fbf9fa] p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#79535c]">
            Rate Guide
          </p>

          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-[#77727a]">
            <p>
              <span className="font-semibold text-[#4f4b52]">0–100 kWh</span> —
              ₱10/kWh
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">101–200 kWh</span>{" "}
              — ₱12/kWh
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">201–300 kWh</span>{" "}
              — ₱15/kWh
            </p>

            <p>
              <span className="font-semibold text-[#4f4b52]">Above 300</span> —
              ₱18/kWh
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ElectricityBill;
