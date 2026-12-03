import { useContext } from "react";
import Loading from "./components/Loading.jsx";
// Pages
import Home from "./pages/Home.jsx";
import MainContact from "./context/MainContact.jsx";
import { Route, Routes } from "react-router-dom";
import Portfolio from "./pages/Portfolio.jsx";
import Freelance from "./pages/Freelance.jsx";

const App = () => {
  const { isLoading } = useContext(MainContact);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/freelance" element={<Freelance />} />
        </Routes>
      )}
      {/* <Home /> */}
    </>
  );
};

export default App;
