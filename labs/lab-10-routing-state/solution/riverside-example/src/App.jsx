// REFERENCE ONLY — do not copy for your own submission.
// Riverside FC SPA routes: public pages, a detail route by id and a protected tickets page.

import { Route, Routes } from "react-router";
import Protected from "./Protected.jsx";
import SiteFooter from "./SiteFooter.jsx";
import SiteHeader from "./SiteHeader.jsx";
import Fixtures from "./pages/Fixtures.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import PlayerDetail from "./pages/PlayerDetail.jsx";
import Squad from "./pages/Squad.jsx";
import Tickets from "./pages/Tickets.jsx";

export default function App() {
  return (
    <>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fixtures" element={<Fixtures />} />
        <Route path="/squad" element={<Squad />} />
        <Route path="/squad/:id" element={<PlayerDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/tickets" element={<Protected><Tickets /></Protected>} />
      </Routes>
      <SiteFooter />
    </>
  );
}
