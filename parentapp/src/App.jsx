import React, { Suspense } from "react";

const ChildApp1 = React.lazy(() => import("childapp1/App"));
const ChildApp2 = React.lazy(() => import("childapp2/App"));

function App() {
  return (
    <div>
      <h1>Parent App</h1>
      <Suspense fallback={<div>Loading Child 1...</div>}>
        <ChildApp1 />
      </Suspense>
      <Suspense fallback={<div>Loading Child 2...</div>}>
        <ChildApp2 />
      </Suspense>
    </div>
  );
}

export default App;
