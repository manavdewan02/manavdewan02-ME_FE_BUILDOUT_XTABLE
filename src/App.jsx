import { useMemo, useState } from "react";

export default function App() {
  // Mandatory data in state
  const [rows, setRows] = useState([
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" },
  ]);

  // Optional: keep track of current sort (not required but neat)
  const [sortMode, setSortMode] = useState("none"); // "date" | "views" | "none"

  const sortedRows = useMemo(() => {
    const copy = [...rows];

    const dateValue = (d) => new Date(d).getTime();

    if (sortMode === "date") {
      // Sort by Date (latest first), tie -> Views (high first)
      copy.sort((a, b) => {
        const dDiff = dateValue(b.date) - dateValue(a.date);
        if (dDiff !== 0) return dDiff;
        return b.views - a.views;
      });
    } else if (sortMode === "views") {
      // Sort by Views (high first), tie -> Date (latest first)
      copy.sort((a, b) => {
        const vDiff = b.views - a.views;
        if (vDiff !== 0) return vDiff;
        return dateValue(b.date) - dateValue(a.date);
      });
    }

    return copy;
  }, [rows, sortMode]);

  const handleSortByDate = () => setSortMode("date");
  const handleSortByViews = () => setSortMode("views");

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      {/* MUST be h1 exactly */}
      <h1>Date and Views Table</h1>

      {/* MUST be button elements with exact text */}
      <div style={{ marginBottom: 12 }}>
        <button onClick={handleSortByDate}>Sort by Date</button>
        <button onClick={handleSortByViews} style={{ marginLeft: 8 }}>
          Sort by Views
        </button>
      </div>

      {/* MUST use table element */}
      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row, idx) => (
            <tr key={`${row.date}-${row.views}-${row.article}-${idx}`}>
              <td>{row.date}</td>
              <td>{row.views}</td>
              <td>{row.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}