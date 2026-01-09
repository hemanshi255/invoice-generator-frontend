// App.jsx
import React, { useContext, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from "react-router-dom";
import { AppProvider, AppContext } from "./context/AppContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Invoices from "./pages/Invoices";
import InvoiceDetail from "./pages/InvoiceDetail";
import Company from "./pages/Company";
import Products from "./pages/Products";
import Inventory from "./pages/Inventory";
import Customers from "./pages/Customers";
import CreateInvoice from "./pages/CreateInvoice";

function AppRoutes() {
  const { isLoggedIn } = useContext(AppContext);

  return (
    <Switch>
      {/* Login */}
      <Route path="/login">
        {isLoggedIn ? <Redirect to="/dashboard" /> : <Login />}
      </Route>

      {/* Dashboard */}
      <Route path="/dashboard">
        {isLoggedIn ? <Dashboard /> : <Redirect to="/login" />}
      </Route>

      {/* Products / Inventory / Customers / Company / CreateInvoice */}
      <Route path="/products">
        {isLoggedIn ? <Products /> : <Redirect to="/login" />}
      </Route>
      <Route path="/inventory">
        {isLoggedIn ? <Inventory /> : <Redirect to="/login" />}
      </Route>
      <Route path="/customers">
        {isLoggedIn ? <Customers /> : <Redirect to="/login" />}
      </Route>
      <Route path="/account">
        {isLoggedIn ? <Company /> : <Redirect to="/login" />}
      </Route>
      <Route path="/create-invoice">
        {isLoggedIn ? <CreateInvoice /> : <Redirect to="/login" />}
      </Route>

      {/* Invoices list */}
      <Route exact path="/invoices">
        {isLoggedIn ? <Invoices /> : <Redirect to="/login" />}
      </Route>

      {/* Invoice Detail */}
      <Route path="/invoices/:id">
        {isLoggedIn ? <InvoiceDetail /> : <Redirect to="/login" />}
      </Route>

      {/* Root redirect */}
      <Route exact path="/">
        {isLoggedIn ? <Redirect to="/dashboard" /> : <Redirect to="/login" />}
      </Route>

      {/* Fallback */}
      <Route path="*">
        <Redirect to="/" />
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
}

export default App;

// 0xboU7GLQsRBYLkq
