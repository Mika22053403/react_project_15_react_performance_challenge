import React from "react";
import "./SearchBar.css";

interface Props {
  search: string;
  onChange: (value: string) => void;
}

function SearchBar({ search, onChange }: Props) {
  console.log("SearchBar Render");

  return (
    <input
      className="search"
      placeholder="Search Products..."
      aria-label="Search Products"
      value={search}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default React.memo(SearchBar);
