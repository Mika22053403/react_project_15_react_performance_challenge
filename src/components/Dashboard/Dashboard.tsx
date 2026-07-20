import { useCallback, useState } from "react";
import "./Dashboard.css";

import Counter from "../Counter/Counter";
import SearchBar from "../SearchBar/SearchBar";
import ExpensiveCalculation from "../ExpensiveCalculation/ExpensiveCalculation";
import LargeList from "../LargeList/LargeList";

export default function Dashboard() {
  console.log("Dashboard Render");

  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const handleSearch = useCallback((value: string) => {
    setSearch(value);
  }, []);

  return (
    <section className="dashboard">
      <SearchBar search={search} onChange={handleSearch} />

      <Counter count={count} increment={increment} />

      <ExpensiveCalculation value={count} />

      <LargeList search={search} />
    </section>
  );
}
