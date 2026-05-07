import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];

console.log("🛒 Welcome to your Shopee Cart!\n");

// criando itens
const item1 = await createItem("Hotwheels Ferrari", 20.99, 1);
const item2 = await createItem("Hotwheels Lamborghini", 39.99, 3);

// adicionando itens
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// removendo unidades
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

// exibindo carrinho
await cartService.displaycart(myCart);

// total
await cartService.calculateTotal(myCart);
