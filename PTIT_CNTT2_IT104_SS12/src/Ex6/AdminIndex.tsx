import React from "react";

function AdminIndex() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div
        style={{
          backgroundColor: "#ccc",
          padding: "20px",
          textAlign: "center",
        }}
      >
        Header
      </div>

      <div style={{ display: "flex", flex: 1 }}>
        <div
          style={{
            width: "200px",
            backgroundColor: "#1e3a8a",
            color: "white",
            padding: "20px",
          }}
        >
          Menu
        </div>

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: "20px",
              textAlign: "center",
            }}
          >
            Main
          </div>

          <div
            style={{
              backgroundColor: "#ccc",
              padding: "20px",
              textAlign: "center",
            }}
          >
            Footer
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminIndex;
