import {BrowserRouter as Router, Route, Routes} from "react-router-dom";

import Main from "./pages/Main";
import Verification from "./pages/Verification";
import GlobalStyles, {Box, Container, StyledApp} from "./styles/GlobalStyles";
import NewVerification from "./pages/NewVerification";
import {Toaster} from "react-hot-toast";

export const csrfToken = document
  .querySelector('meta[name="csrf-token"]')
  .getAttribute("content");

function App() {
  return (
    <>
      <GlobalStyles />
      <StyledApp>
        <Container>
          <Router>
            <Routes>
              <Route path="/" element={<Main />} />
              <Route path="/verify" element={<Verification />} />
              <Route
                path="/new-verification-code"
                element={<NewVerification />}
              />
            </Routes>
          </Router>
        </Container>
      </StyledApp>
      <Toaster position="bottom-right" />
    </>
  );
}

export default App;
