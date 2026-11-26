import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import RutaProtegida from './components/RutaProtegida';
import PlanList from './components/PlanList';
import PlanForm from './components/PlanForm';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import Producto from './pages/Producto';
import Login from './pages/Login';
import Registro from './pages/Registro';
import VistaPaciente from './pages/VistaPaciente';
import VistaNutricionista from './pages/VistaNutricionista';

function App() {
  return (
    <Router>
      <Header />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/producto" element={<Producto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/paciente" element={<RutaProtegida rol="paciente"><VistaPaciente /></RutaProtegida>} />
          <Route path="/nutricionista" element={<RutaProtegida rol="nutricionista"><VistaNutricionista /></RutaProtegida>} />

          {/* CRUD de planes conectado al backend (guía 3.2.2) */}
          <Route path="/planes" element={<RutaProtegida rol="nutricionista"><PlanList /></RutaProtegida>} />
          <Route path="/planes/add" element={<RutaProtegida rol="nutricionista"><PlanForm /></RutaProtegida>} />
          <Route path="/planes/edit/:id" element={<RutaProtegida rol="nutricionista"><PlanForm /></RutaProtegida>} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
