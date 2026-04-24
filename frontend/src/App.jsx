import { useState, useEffect } from 'react'

function App() {
  const [data, setData] = useState({ risk_score: 45.2, default_prediction: 0 });

  return (
    <div className="w-full bg-brand-surface min-h-screen p-8 font-sans">
      <header className="mb-8 flex justify-between items-center border-b border-brand-surfaceContainerHigh pb-4">
        <h1 className="text-3xl font-bold text-brand-primary">Executive Risk Dashboard</h1>
        <div className="flex gap-4">
          <a href="http://localhost:8000/" className="px-4 py-2 bg-brand-surfaceContainerHigh text-brand-onSurface rounded hover:bg-brand-surfaceBright transition">
            Manual Assessment
          </a>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="p-6 bg-brand-surfaceContainer/80 backdrop-blur-md rounded-xl border border-white/5 shadow-xl">
          <h2 className="text-lg font-semibold text-brand-onSurfaceVariant mb-2">Portfolio Risk Score</h2>
          <p className="text-5xl font-bold text-brand-secondary tabular-nums">
            {data.risk_score.toFixed(1)}
          </p>
          <div className="mt-4 text-sm text-brand-onPrimaryContainer">
            Based on average across 12,450 accounts in Tier 1 cities.
          </div>
        </section>

        <section className="p-6 bg-brand-surfaceContainer/80 backdrop-blur-md rounded-xl border border-white/5 shadow-xl">
          <h2 className="text-lg font-semibold text-brand-onSurfaceVariant mb-2">High Default Probability</h2>
          <p className="text-5xl font-bold text-brand-error tabular-nums">
            18.2%
          </p>
          <div className="mt-4 text-sm text-brand-onPrimaryContainer">
            Concentrated in Salaried segment with DTI > 0.4
          </div>
        </section>

        <section className="p-6 bg-brand-surfaceContainer/80 backdrop-blur-md rounded-xl border border-white/5 shadow-xl">
          <h2 className="text-lg font-semibold text-brand-onSurfaceVariant mb-2">Avg Transaction Amt</h2>
          <p className="text-5xl font-bold text-brand-primary tabular-nums">
            $24,500
          </p>
          <div className="mt-4 text-sm text-brand-onPrimaryContainer">
            +5% from last month
          </div>
        </section>
        
        {/* Table taking full width */}
        <div className="lg:col-span-3 p-6 bg-brand-surfaceContainer/80 backdrop-blur-md rounded-xl border border-white/5 shadow-xl">
          <h2 className="text-xl font-bold mb-4">Recent Evaluations</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-surfaceContainerHigh text-brand-onSurfaceVariant font-tabular text-sm">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Age</th>
                  <th className="py-3 px-4">CIBIL Score</th>
                  <th className="py-3 px-4">Final Risk Score</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm font-tabular">
                <tr className="border-b border-white/5 hover:bg-brand-surfaceContainerHigh transition">
                  <td className="py-3 px-4">Vihaan Sharma</td>
                  <td className="py-3 px-4">40</td>
                  <td className="py-3 px-4">730</td>
                  <td className="py-3 px-4 text-brand-error">68.02</td>
                  <td className="py-3 px-4"><span className="px-2 py-1 bg-brand-error/20 text-brand-error rounded-full text-xs font-bold font-sans">Default Risk</span></td>
                </tr>
                <tr className="border-b border-white/5 hover:bg-brand-surfaceContainerHigh transition">
                  <td className="py-3 px-4">Ishaan Singh</td>
                  <td className="py-3 px-4">34</td>
                  <td className="py-3 px-4">717</td>
                  <td className="py-3 px-4 text-brand-secondary">37.92</td>
                  <td className="py-3 px-4"><span className="px-2 py-1 bg-brand-secondary/20 text-brand-secondary rounded-full text-xs font-bold font-sans">Safe</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
