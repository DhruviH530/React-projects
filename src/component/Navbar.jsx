import brandLogo from '../assets/images/brand_logo.png'; 


const Navbar = () => {
  return (
    <nav>
      <div className="logo">
        <img src={brandLogo} alt="logo" />
      </div>

      <ul>
        <li>Menu</li>
        <li>Location</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button>Log in</button>
    </nav>
  );
};

export default Navbar;
