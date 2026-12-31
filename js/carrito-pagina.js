import { catalogoRapido, guardarCatalogo } from "./catalogo.js?v=147";
import { setProductos, initCart } from "./cart.js?v=147";
catalogoRapido(list => setProductos(list));
initCart();
