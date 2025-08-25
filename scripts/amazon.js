import { cart, addtocart, updatecartquantity, calculateCartQuantity} from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";

let productsHTML = "";
products.forEach((product) => {
  productsHTML += `
  <div class="product-container">
          <div class="product-image-container">
              <img class="product-image"
                        src="${product.image}">
          </div>
          <div class="product-name limit-text-to-2-lines">
                  ${product.name}
          </div> 

          <div class="product-rating-container">
              <img class="product-rating-stars"
                  src="images/ratings/rating-${product.rating.stars * 10}.png">
              <div class="product-rating-count link-primary">
                  ${product.rating.count}
              </div>
          </div>

      <div class="product-price">             
        ${formatCurrency(product.priceCents)}$        
      </div>

      <div class="product-quantity-container">
          <select class="js-quantity-selector-${product.id}">
         <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
          </select>
      </div>

      <div class="product-spacer"></div>

      <div class="added-to-cart js-addedto-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart"
          data-product-id ="${product.id}">
              Add to cart
      </button>
          </div>
  `;
});

document.querySelector(".js-products-grid").innerHTML = productsHTML;

 function updateCartQuantity(){
   const cartquantity = calculateCartQuantity();
   document.querySelector(
     ".js-cart-quantity").innerHTML = cartquantity;

 }
 updateCartQuantity();
 

const addedMessageTimepouts = {};

const Addbutton = document.querySelectorAll(".js-add-to-cart")   
Addbutton.forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
     addedMessage(productId);
     addtocart(productId);
     updatecartquantity();
  });
});

function addedMessage(productId) {
  const addedMessageDiv = document.querySelector(`.js-addedto-cart-${productId}`);

  // console.log(addedMessageDiv);
  
  addedMessageDiv.classList.add("added-to-cart-visible");
  const previousTimeoutId = addedMessageTimepouts[productId];

  if (previousTimeoutId) {
    clearTimeout(previousTimeoutId);
  }
  const timeoutId = setTimeout(() => {
    addedMessageDiv.classList.remove("added-to-cart-visible");
  }, 1000);

  addedMessageTimepouts[productId] = timeoutId;
}

// const searchBar = document.querySelector('.search-bar');

// searchBar.addEventListener("input", (event) => {
//   const value = event.target.value.toLowerCase();

//   // Filter products based on search value
//   const filteredProducts = products.filter((product) => {
//     return product.name.toLowerCase().includes(value);
//   });
   
//   console.log(filteredProducts);
//   filteredProducts.forEach((pro)=>{
  

//   })
  

//   // console.log(filteredProducts); 
//   // ✅ This will show matching products
// });



