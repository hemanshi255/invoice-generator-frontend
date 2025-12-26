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

// token : uNssOYvK2Q3Ko2KG

// sign-up - response-POST
// {
//     "Status": "Success",
//     "Message": "User Register Success",
//     "Data": {
//         "name": "synolab",
//         "email": "synolab@gmail.com",
//         "password": "2554"
//     }
// }

// login - response-POST

// {
//     "Status": "Success",
//     "Message": "User login Success",
//     "data": {
//         "_id": "694e0e9ca954c64175105f45",
//         "name": "synolab",
//         "email": "synolab@gmail.com",
//         "password": "2554",
//         "__v": 0
//     }
// }

// authUser -response-GET

// {
//     "Status": "Success",
//     "Message": "Record Get Successfully",
//     "Data": [
//         {
//             "_id": "694e0e9ca954c64175105f45",
//             "name": "synolab",
//             "email": "synolab@gmail.com",
//             "password": "2554"
//         }
//     ]
// }
