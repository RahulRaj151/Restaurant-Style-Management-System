import { NavLink } from 'react-router-dom';

const Navbar = () => (
  <nav className="navbar">
    <h1>RestoManage</h1>
    <div className="nav-links">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/menu">Menu</NavLink>
      <NavLink to="/consumers">Register</NavLink>
      <NavLink to="/dashboard">Dashboard</NavLink>
    </div>
  </nav>
);

export default Navbar;
