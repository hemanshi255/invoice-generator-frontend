import React, { useContext } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from "react-router-dom";
import { AppContext } from "./context/AppContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Inventory from "./pages/Inventory";
import Customers from "./pages/Customers";
import CreateInvoice from "./pages/CreateInvoice";
import Invoices from "./pages/Invoices";
import Company from "./pages/Company";
import InvoiceDetail from "./pages/InvoiceDetail";
import Cash from "./pages/Cash";
import Bank from "./pages/Bank";
import History from "./pages/History";
import Selling from "./pages/Selling";

function AppRoutes() {
  const { isLoggedIn } = useContext(AppContext);

  return (
    <Switch>
      <Route path="/login">
        {isLoggedIn ? <Redirect to="/dashboard" /> : <Login />}
      </Route>

      <Route path="/dashboard">
        {isLoggedIn ? <Dashboard /> : <Redirect to="/login" />}
      </Route>

      <Route path="/products">
        {isLoggedIn ? <Products /> : <Redirect to="/login" />}
      </Route>

      <Route path="/inventory">
        {isLoggedIn ? <Inventory /> : <Redirect to="/login" />}
      </Route>

      <Route path="/customers">
        {isLoggedIn ? <Customers /> : <Redirect to="/login" />}
      </Route>

      <Route path="/create-invoice">
        {isLoggedIn ? <CreateInvoice /> : <Redirect to="/login" />}
      </Route>

      <Route exact path="/invoices">
        {isLoggedIn ? <Invoices /> : <Redirect to="/login" />}
      </Route>

      <Route path="/account">
        {isLoggedIn ? <Company /> : <Redirect to="/login" />}
      </Route>

      <Route path="/invoices/:id">
        {isLoggedIn ? <InvoiceDetail /> : <Redirect to="/login" />}
      </Route>

      <Route path="/selling">
        {isLoggedIn ? <Selling /> : <Redirect to="/login" />}
      </Route>

      <Route path="/cash">
        {isLoggedIn ? <Cash /> : <Redirect to="/login" />}
      </Route>

      <Route path="/bank">
        {isLoggedIn ? <Bank /> : <Redirect to="/login" />}
      </Route>

      <Route path="/history">
        {isLoggedIn ? <History /> : <Redirect to="/login" />}
      </Route>

      <Route exact path="/">
        <Redirect to="/login" />
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
