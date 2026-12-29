import { Route, Routes } from "react-router";

function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full rounded-xl bg-white p-6 shadow-sm border border-slate-200 text-center">
        <h1 className="text-2xl font-bold text-slate-900">SchoolReso</h1>
        <p className="mt-2 text-sm text-slate-600">
          Project setup complete. Ready to build features.
        </p>
      </div>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;
