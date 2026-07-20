import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import PerformancePage from "./pages/PerformancePage";

function App() {
  return (
    <ErrorBoundary>
      <PerformancePage />
    </ErrorBoundary>
  );
}

export default App;
