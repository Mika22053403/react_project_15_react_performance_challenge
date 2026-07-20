import { lazy, Suspense } from "react";
import "./PerformancePage.css";

const Dashboard = lazy(() => import("../components/Dashboard/Dashboard"));

export default function PerformancePage() {
  return (
    <main className="page">
      <h1>React Performance Challenge</h1>

      <Suspense fallback={<h2>Loading Dashboard...</h2>}>
        <Dashboard />
      </Suspense>
    </main>
  );
}
