import React from "react";

function Footer(props) {
  return (
    <footer className="footer text-center text-muted mt-4 pt-3 border-top">
      <p className="mb-0">© {props.year} Student Dashboard. Made with React.</p>
    </footer>
  );
}

export default Footer;
