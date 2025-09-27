import React from "react";
import ReactDOM from "react-dom/client";

function Popup() {
  return (
    <div style={{ padding: 20, width: 200 }}>
      <h3>Extensão</h3>
      <button onClick={() => alert("Clicou!")}>Clique aqui</button>
    </div>
  );
}

// Export the component for Fast Refresh
export default Popup;

ReactDOM.createRoot(document.getElementById("root")!).render(<Popup />);
