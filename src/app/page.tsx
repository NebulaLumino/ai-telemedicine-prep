"use client";
import { useState } from "react";

export default function TelemedicinePrepPage() {
  const [form, setForm] = useState({
    chiefComplaint: "", symptomDuration: "", severity: "5", temperature: "", heartRate: "",
    bloodPressure: "", respiratoryRate: "", spo2: "", photoDescription: "",
    additionalSymptoms: "", patientAge: "", patientGender: "Not specified",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.chiefComplaint.trim()) return;
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const severityColors: Record<string, string> = {
    "1": "text-green-400", "2": "text-green-400", "3": "text-green-400",
    "4": "text-yellow-400", "5": "text-yellow-400", "6": "text-orange-400",
    "7": "text-orange-500", "8": "text-red-500", "9": "text-red-600", "10": "text-red-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center text-xl">🩺</div>
            <h1 className="text-3xl font-bold text-white">AI Telemedicine Visit Prep & Symptom Checker</h1>
          </div>
          <p className="text-gray-400 text-sm">
            Prepare for your telemedicine visit with symptom triage, vital signs analysis, and a personalized preparation checklist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Patient Age</label>
                <input name="patientAge" value={form.patientAge} onChange={handleChange} placeholder="e.g., 45" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Gender</label>
                <select name="patientGender" value={form.patientGender} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-500">
                  {["Male", "Female", "Not specified"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Severity (1-10)</label>
                <input name="severity" type="number" min="1" max="10" value={form.severity} onChange={handleChange} className={`w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 ${severityColors[form.severity] || "text-white"}`} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Chief Complaint *</label>
              <textarea name="chiefComplaint" value={form.chiefComplaint} onChange={handleChange} placeholder="e.g., Persistent cough for 5 days, Fever and sore throat, Headache for 3 weeks..." rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Symptom Duration</label>
              <input name="symptomDuration" value={form.symptomDuration} onChange={handleChange} placeholder="e.g., 5 days, 3 weeks, Since Monday" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Temperature (°F)</label>
                <input name="temperature" value={form.temperature} onChange={handleChange} placeholder="e.g., 101.5" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Heart Rate (bpm)</label>
                <input name="heartRate" value={form.heartRate} onChange={handleChange} placeholder="e.g., 88" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Blood Pressure</label>
                <input name="bloodPressure" value={form.bloodPressure} onChange={handleChange} placeholder="e.g., 130/85" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">SpO2 (%)</label>
                <input name="spo2" value={form.spo2} onChange={handleChange} placeholder="e.g., 97" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-3 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Respiratory Rate (breaths/min)</label>
              <input name="respiratoryRate" value={form.respiratoryRate} onChange={handleChange} placeholder="e.g., 18" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Photo / Visual Description</label>
              <textarea name="photoDescription" value={form.photoDescription} onChange={handleChange} placeholder="Describe any visible symptoms: rash, swelling, discoloration, wound appearance..." rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" />
            </div>

            <div>
              <label className="block text-xs font-semibold text-violet-300 uppercase tracking-wider mb-1.5">Additional Symptoms</label>
              <textarea name="additionalSymptoms" value={form.additionalSymptoms} onChange={handleChange} placeholder="Any other symptoms: fatigue, nausea, dizziness, loss of appetite..." rows={2} className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none" />
            </div>

            <button type="submit" disabled={loading || !form.chiefComplaint.trim()} className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-violet-900/40 text-sm">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                  Preparing Visit Summary...
                </span>
              ) : "Generate Visit Prep Report"}
            </button>
            {error && <div className="bg-red-900/30 border border-red-700 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
          </form>

          <div>
            {result ? (
              <div className="bg-gray-900 border border-violet-700/50 rounded-2xl overflow-hidden shadow-xl shadow-violet-900/10">
                <div className="bg-violet-900/40 px-5 py-3 border-b border-violet-700/30 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-violet-400"></div>
                  <span className="text-violet-200 text-xs font-semibold uppercase tracking-wider">Visit Prep Report</span>
                </div>
                <div className="p-5 text-sm text-gray-200 whitespace-pre-wrap leading-relaxed font-mono overflow-y-auto max-h-[600px]">
                  {result}
                </div>
              </div>
            ) : (
              <div className="bg-gray-900/60 border-2 border-dashed border-gray-700 rounded-2xl h-96 flex flex-col items-center justify-center gap-3 text-gray-500">
                <div className="text-4xl">🩺</div>
                <p className="text-sm">Your visit prep report will appear here</p>
                <p className="text-xs">Enter symptoms and vitals to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
