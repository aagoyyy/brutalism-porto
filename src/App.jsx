import { Routes, Route } from "react-router-dom";
import PageLinks from "./components/PageLinks";
import Category from "./pages/Category";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:slug" element={<Category />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <PageLinks />
    </>
  );
}

export default App;
