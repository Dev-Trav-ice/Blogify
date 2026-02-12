import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./layout/layout";
import Home from "./pages/homepage";
import SignIn from "./pages/signinPage";
import Signup from "./pages/signupPage";
import VerificationPage from "./pages/verificationPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
        </Route>

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-otp" element={<VerificationPage />} />
      </Routes>
    </BrowserRouter>
  );
}
