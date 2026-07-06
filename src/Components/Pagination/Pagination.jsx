import React from "react";
import "./Pagination.css";

const Pagination = () => {
  return (
    <div className="pagination">

      <button>Previous</button>

      <div className="pages">
        <button className="active-page">1</button>
        <button >2</button>
        <button >3</button>
      </div>

      <button>Next</button>

      <select>
        <option>10 Rows</option>
        <option>20 Rows</option>
        <option>50 Rows</option>
      </select>

    </div>
  );
};

export default Pagination;