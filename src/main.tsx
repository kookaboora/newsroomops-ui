import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const shouldEnableMocking = import.meta.env.VITE_ENABLE_MSW !== "false";

async function prepare() {
  if (!shouldEnableMocking) return;

  const { worker } = await import("./mocks/browser");
  await worker.start({
    onUnhandledRequest: "bypass",
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });
}

prepare().then(() => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
