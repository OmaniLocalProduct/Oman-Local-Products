import { Navbar, Nav, NavItem, NavLink } from "reactstrap";
//import { Link } from "react-router-dom";
import logo from "../Images/logo.png";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../Features/UserSlice";


const Header = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const handlelogout = async () => {
  dispatch(logout());
  await new Promise((resolve) => setTimeout(resolve, 100));
  navigate("/Login"); };

  return (
    <>
      <Navbar className="header">
        <Nav className="nav" >
          <NavItem>
            <img src={logo}  className='logo' alt="Oman Local Products"/>
          </NavItem>
          <NavItem>
          <Link onClick={handlelogout}>Logout</Link>
          </NavItem> 
        <NavItem>
          <Link to="/Login"> Login </Link>
        </NavItem>
        <NavItem>
              <Link to="/home">Home</Link>
          </NavItem>
            <NavItem>
          <Link to="/Cart">Cart</Link>
        </NavItem>
        </Nav>
      </Navbar>
    </>
  );
};

export default Header;
