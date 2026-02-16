import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import RemoteLayout from "./RemoteLayout";

 function AppRoutes() {
  return (
    <Routes>
      <Route element={<RemoteLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}
export default AppRoutes