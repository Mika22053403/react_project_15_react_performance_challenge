import React, { useMemo, useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import "./LargeList.css";
import { generateData } from "../../utils/generateData";

interface Props {
  search: string;
}

function LargeList({ search }: Props) {
  console.log("LargeList Render");

  // Generate data only once
  const items = useMemo(() => generateData(20000), []);

  // Filter only when search changes
  const filtered = useMemo(() => {
    console.log("Filtering products...");
    return items.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [items, search]);

  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 5,
  });

  return (
    <div className="card">
      <h2>Large List ({filtered.length})</h2>

      {filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div
          ref={parentRef}
          style={{
            height: "500px",
            overflow: "auto",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <div
            style={{
              height: `${rowVirtualizer.getTotalSize()}px`,
              position: "relative",
            }}
          >
            {rowVirtualizer.getVirtualItems().map((virtualRow) => {
              const item = filtered[virtualRow.index];

              return (
                <div
                  key={item.id}
                  className="list-item"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: `${virtualRow.size}px`,
                    transform: `translateY(${virtualRow.start}px)`,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 12px",
                    borderBottom: "1px solid #eee",
                    background: "#fff",
                  }}
                >
                  {item.name}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default React.memo(LargeList);
