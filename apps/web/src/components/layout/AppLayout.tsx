import { Outlet } from "react-router-dom";

import ServerSidebar from "./ServerSidebar";
import DirectMessageSidebar from "./DirectMessageSidebar";

export default function AppLayout() {
  return (
    <div className="app-layout">
      <ServerSidebar />

      <DirectMessageSidebar />

      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}
