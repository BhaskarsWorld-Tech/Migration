import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Connections from "./pages/Connections";
import PipelineBuilder from "./pages/PipelineBuilder";
import Transformations from "./pages/Transformations";
import Quality from "./pages/Quality";
import Scheduler from "./pages/Scheduler";
import Monitoring from "./pages/Monitoring";
import Catalog from "./pages/Catalog";
import Lineage from "./pages/Lineage";
import Cost from "./pages/Cost";
import Governance from "./pages/Governance";
import AdminSettings from "./pages/AdminSettings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/connections" element={<Connections />} />
        <Route path="/pipelines" element={<PipelineBuilder />} />
        <Route path="/transformations" element={<Transformations />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/scheduler" element={<Scheduler />} />
        <Route path="/monitoring" element={<Monitoring />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/lineage" element={<Lineage />} />
        <Route path="/cost" element={<Cost />} />
        <Route path="/governance" element={<Governance />} />
        <Route path="/settings" element={<AdminSettings />} />
      </Route>
    </Routes>
  );
}
