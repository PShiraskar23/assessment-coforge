import { Route, Routes } from "react-router-dom";

import Home from "../home";
import CharaterList from "../character/charaterList";
import CharacterInfo from "../character/characterDetails";

const ApRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/*" element={<Home />} />
      <Route path="/chracters" element={<CharaterList />} />
      <Route path="/characters/:id" element={<CharacterInfo />} />
    </Routes>
  );
};

export default ApRouter;
