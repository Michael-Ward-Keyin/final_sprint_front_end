import React, { lazy, Suspense } from "react";
import PanelBoundary from "../components/PanelBoundary";

const AdminPanel = lazy(() => import("../components/AdminPanel"));

export default function Admin() {
  return (
    <div className="layout" style={{ padding: 16 }}>
      <PanelBoundary>
        <Suspense fallback={<div className="panel">Loading admin…</div>}>
          <AdminPanel />
        </Suspense>
      </PanelBoundary>
    </div>
  );
}
