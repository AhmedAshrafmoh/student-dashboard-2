import React from "react";

// controlled input, value/onChange come from props (parent holds the state)
function SearchBar(props) {
  return (
    <div className="mb-3">
      <input
        type="text"
        className="form-control"
        placeholder="Search student by name..."
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
