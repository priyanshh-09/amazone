export let cart;

loadfromstorage();

export function loadfromstorage() {
  cart = JSON.parse(localStorage.getItem("cart"));
  if (!cart) {
    cart = [
      {
        productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryoptionid: "1",
      },
      {
        productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryoptionid: "3",
      },
    ];
  }
}

export function saveTostorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function addtocart(productId) {
  let matchingitem;
  cart.forEach((cartitem) => {
    if (productId === cartitem.productId) {
      matchingitem = cartitem;
    }
  });
  const quantitySelector = document.querySelector(
    `.js-quantity-selector-${productId}`
  );

  const quantity = Number(quantitySelector.value);

  if (matchingitem) {
    // matchingitem.quantity += 1;
    matchingitem.quantity += quantity;
  } else {
    cart.push({
      productId: productId,
      // quantity: 1,
      quantity: quantity,
      deliveryoptionid: "1",
    });
  }
  //  console.log(cart);
  saveTostorage();
}

export function updatecartquantity() {
  let cartquantity = 0;
  cart.forEach((cartitem) => {
    cartquantity += cartitem.quantity;
    // console.log(cartquantity);
  });
   document.querySelector(".js-cart-quantity").innerHTML = cartquantity;
}

export function removeFromcart(productId) {
  const newCart = [];

  cart.forEach((cartitem) => {
    if (cartitem.productId !== productId) {
      newCart.push(cartitem);
    }
  });

  cart = newCart;
  saveTostorage();
}

export function updatedeliveryoption(productId, deliveryoptionid) {
  let matchingitem;

  cart.forEach((cartitem) => {
    if (productId === cartitem.productId) {
      matchingitem = cartitem;
    }
  });

  matchingitem.deliveryoptionid = deliveryoptionid;

  saveTostorage();
}

export function calculateCartQuantity(){
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });

  return cartQuantity;
}

export function updateQuantity(productid, newQuantity){
   let matchingitem;
  cart.forEach((cartitem)=>{
    if(cartitem.productId === productid){
      matchingitem = cartitem;
      matchingitem.quantity = newQuantity; 
    }
    saveTostorage();
  }) 
}
