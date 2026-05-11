// react-router-dom
import { Route, Routes } from "react-router-dom";
// Components
import ProductsList from "./components/template/ProductsList";
import AuthPage from "./components/template/AuthPage";
import SignUp from "./components/template/SignUp";
import SignIn from "./components/template/SignIn";
import NotFound from "./components/template/NotFound";
// Toaster
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Routes>
        <Route index element={<ProductsList />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </>
  );
}

export default App;
