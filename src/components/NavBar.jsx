// src/components/NavBar.jsx

import CartWidget from './CartWidget';

const NavBar = () => {
  return (
    <nav>
      <h1>Mi Tienda</h1>
      <div>
        <a href="#">Inicio</a>
        <a href="#">Productos</a>
        <a href="#">Contacto</a>
      </div>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
