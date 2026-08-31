import React from "react";
import styled from "styled-components";

// styled-components example - the toggle button for dark/light mode
const StyledButton = styled.button`
  background-color: ${(props) => (props.$dark ? "#f1c40f" : "#2c3e50")};
  color: ${(props) => (props.$dark ? "#2c3e50" : "#fff")};
  border: none;
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    opacity: 0.85;
  }
`;

function ThemeButton(props) {
  return (
    <StyledButton $dark={props.darkMode} onClick={props.toggleDarkMode}>
      {props.darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </StyledButton>
  );
}

export default ThemeButton;
