import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CharacterPage from "./pages/CharacterPage";
import CreateCharacterPage from "./pages/CreateCharacterPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<CharacterPage />} />
        <Route path="/createCharacter" element={<CreateCharacterPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
