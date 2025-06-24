import RootLayout from "@layout/RootLayout";
import { Route, Routes } from "react-router";
import Home from "./pages/home";

function App() {
  return (
    <>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
