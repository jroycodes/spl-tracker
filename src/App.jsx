import { useState } from "react";

function App() {
  const powerOptions = [3.75, 7.5, 15, 30, 60, 120];
  const [distance, setDistance] = useState("");
  const [power, setPower] = useState("");
  const [errorDistance, setErrorDistance] = useState(false);

  function calculatesplNear() {
    if (!power || !distance) return 0;
    const splPower = 10 * Math.log10(power);
    const spl1Meter = splPower + 94;
    return spl1Meter.toFixed(2);
  }

  function calculatesplFar() {
    const spl1 = calculatesplNear();
    if (!spl1 || !distance) return 0;
    const distanceLost = 20 * Math.log10(distance);
    const spl = spl1 - distanceLost;
    return spl.toFixed(2);
  }

  function handleDistanceChange(e) {
    const val = e.target.value;
    if (val <= 0) setErrorDistance(true);
    else setErrorDistance(false);
    setDistance(val);
  }

  function resetAll() {
    setDistance("");
    setPower("");
    setErrorDistance(false);
  }

  return (
    <div className="min-h-screen bg-[hsl(185,41%,84%)] flex flex-col items-center justify-center p-6 overflow-y-scroll font-space-mono font-bold">
      <header className="flex flex-col items-center justify-evenly p-8 tracking-widest text-[hsl(183,100%,15%)] opacity-80">
        <h2 className="text-3xl">SPLI</h2>
        <h2 className="text-3xl">TTER</h2>
      </header>

      <div className="calculator w-full max-w-4xl bg-[hsl(0,0%,100%)] rounded-2xl shadow-lg p-6 flex flex-col md:flex-row gap-6">
        <div className="Inputs flex flex-col gap-4 md:w-1/2">
          <div className="flex flex-col gap-2 relative">
            <p className="text-[hsl(186,14%,43%)]">Power</p>
            <label className="text-[hsl(186,14%,43%)] text-sm mb-1">Power in Watts</label>
            <div className="flex flex-wrap gap-2">
              {powerOptions.map((value) => (
                <button
                  key={value}
                  onClick={() => setPower(value)}
                  className={`px-4 py-2 rounded text-[hsl(189,41%,97%)] ${
                    power === value
                      ? "bg-[hsl(172,67%,45%)]"
                      : "bg-[hsl(183,100%,15%)] hover:bg-[hsl(172,67%,45%)] hover:text-[hsl(183,100%,15%)]"
                  } transition`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 relative">
            <div className="flex items-center justify-between">
              <p className="text-[hsl(186,14%,43%)]">Distance</p>
              {errorDistance && (
                <div className="text-red-500 text-sm">Distance can't be zero</div>
              )}
            </div>
            <label className="text-[hsl(186,14%,43%)] text-sm mb-1">Distance in Meters</label>
            <input
              type="number"
              value={distance}
              onChange={handleDistanceChange}
              placeholder="Enter distance"
              className={`p-2 border rounded text-right text-[hsl(183,100%,15%)] bg-[hsl(189,41%,97%)] ${
                errorDistance ? "border-red-500" : "border-transparent"
              } focus:outline-none focus:shadow-[0_0_1rem_hsl(172,67%,45%)]`}
            />
          </div>
        </div>

        <div className="results flex flex-col gap-4 md:w-1/2 bg-[hsl(183,100%,15%)] p-6 rounded">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[hsl(0,0%,100%)]">dB SPL at One meter</p>
              <p className="text-[hsl(184,14%,56%)] text-sm">per calculation</p>
            </div>
            <div className="text-[hsl(172,67%,45%)] text-2xl">{calculatesplNear()}</div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[hsl(0,0%,100%)]">dB SPL at {distance || 0} meters</p>
              <p className="text-[hsl(184,14%,56%)] text-sm">per calculation</p>
            </div>
            <div className="text-[hsl(172,67%,45%)] text-2xl">{calculatesplFar()}</div>
          </div>

          <button
            onClick={resetAll}
            className="mt-4 px-16 py-2 bg-[hsl(172,67%,45%)] text-[hsl(183,100%,15%)] rounded hover:bg-[hsl(189,41%,97%)] transition self-start"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
