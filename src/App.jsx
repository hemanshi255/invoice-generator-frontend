import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import CreateInvoice from "./pages/CreateInvoice";

function App() {
  return (
    <>
      <div className="App">
        <Router>
          <Switch>
            <Route path="/create">
              <CreateInvoice />
            </Route>
            <Route path="/about">
              <About />
            </Route>
            <Route path="/">
              <Home />
            </Route>
          </Switch>
        </Router>
      </div>
    </>
  );
}

export default App;

//  uNssOYvK2Q3Ko2KG
