import "./App.css";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row} from "reactstrap"; 
import Cart from "./Components/Cart";
import "bootstrap-icons/font/bootstrap-icons.css";
import Handicrafts from "./Components/Handicrafts";
import Palm from "./Components/Palm";
import Pottery from "./Components/Pottery";
import Crops from "./Components/Crops";
import Care from "./Components/Care";
import Login from "./Components/Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import UpdateUser from "./Components/UpdateUser";




const App = () => {
  return (
    <Container fluid>
      <Router>
        <Row>
          <Header />
        </Row>
        <Row className="main">
          <Routes>
            <Route path="/Home" element={<Home/>}></Route>
            <Route path="/Login" element={<Login/>}></Route>
            <Route path="/Register" element={<Register />} />
            <Route path="/Cart" element={<Cart/>}></Route>
           <Route path="/handicrafts" element={<Handicrafts />} />
           <Route path="/palm" element={<Palm />} />
           <Route path="/pottery" element={<Pottery />} />
           <Route path="/crops" element={<Crops />} />
            <Route path="/Care" element={<Care  />} />
            <Route
                path="/update/:user_email/:user_name/:user_password"
                element={<UpdateUser />}
              ></Route>




          </Routes>
        </Row>

        <Row>
          <Footer />
        </Row>

      </Router>
    </Container>
  );
};

export default App;

