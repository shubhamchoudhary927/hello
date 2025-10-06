import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "parentapp",
      remotes: {
        childapp1: "http://localhost:3001/assets/remoteEntry.js",  // must match child port & filename
        childapp2: "http://localhost:3002/assets/remoteEntry.js"
      },
      shared: ["react", "react-dom"]
    })
  ],
  server: {
  port: 3001,
  strictPort: true  // ये सुनिश्चित करेगा कि अगर पोर्ट busy है तो Vite fail हो जाए, auto-change नहीं करेगा
}

    
});