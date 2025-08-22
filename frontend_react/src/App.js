
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Table from "./components/table";
import Index from "./components";
function App() {
  return (
      <>
          <Index />
          <Routes>
              <Route path="/table" element={<Table />} />
          </Routes>
      </>

  );
}

export default App;
