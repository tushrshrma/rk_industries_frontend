import React from "react";
import Login from "./pages/login";
import { Routes , Route } from "react-router-dom";
import Home from "./pages/home";
import ProtectedRoute from "./components/protectedRoute";
import Machines from "./pages/machines";
import Dashboard from './pages/dashboard'
import Items from "./pages/Items"
import Operators from "./pages/operators";
import Orders from "./pages/orders";
import Companies from "./pages/companies";

const App = () => {

  return (
    <>
    <Routes>
    <Route path="/" element={<Login/>} />
    <Route element={<ProtectedRoute><Home/></ProtectedRoute>}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/machines" element={<Machines />} />
    <Route path="/items" element={<Items />} />
    <Route path="/operators" element={<Operators />} />
    <Route path="/orders" element={<Orders />} />
    <Route path="/companies" element={<Companies />} />
    </Route>
    </Routes>
    </>
  )

}

export default App