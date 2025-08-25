 import {cart, removeFromcart, updatecartquantity, updatedeliveryoption, calculateCartQuantity, updateQuantity, saveTostorage} from "../../data/cart.js";
import {products,getproduct} from '../../data/products.js';
import { formatCurrency } from "../utils/money.js";
import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';
import {
  deliveryoptions,
  getdeliveryoption,
} from "../../data/deliveryoptions.js";
import { renderpaymentsummary } from "./paymentsummary.js";


//  function update() {
//    document.querySelector(
//      ".js-return-to-home-link"
//    ).innerHTML = `${cartquantity} items`;
//    renderpaymentsummary();
//  }

export function renderOrdersummary(){

    let cartsummaryhtml = '';
    //  let quantity=0;
    cart.forEach((cartitem)=>{

    const productId = cartitem.productId;
    const matchingproduct = getproduct(productId);
    const deliveryoptionid = cartitem.deliveryoptionid;
    const deliveryoption = getdeliveryoption(deliveryoptionid);
    // quantity += cartitem.quantity;
    
      const today = dayjs(); 
      const deliveryDate = today.add(deliveryoption.deliveryDays, "days");
      const dateString = deliveryDate.format(
        'dddd, MMMM D'
      );

     
      
cartsummaryhtml += `
    <div class="cart-item-container js-cart-item-container-${
      matchingproduct.id
    }">
        <div class="delivery-date">
        Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
        <img class="product-image"
            src="${matchingproduct?.image || "defaullt-image-url.jpg"}">

        <div class="cart-item-details">
            <div class="product-name">
            ${matchingproduct.name}
            </div>
            <div class="product-price">
            ${formatCurrency(matchingproduct.priceCents)}$
            </div>
            <div class="product-quantity">
            <span>
        Quantity: <span class="quantity-label js-quantity-label-${matchingproduct.id}">${cartitem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-link" 
            data-product-id ="${matchingproduct.id}">
                Update
            </span>
            <input class="quantity-input js-quantity-input-${matchingproduct.id}">
            <span class="save-quantity-link link-primary js-save-link"
              data-product-id = "${matchingproduct.id}">
                Save
              </span>
            <span class="delete-quantity-link link-primary js-delete-link" data-product-id = "${
              matchingproduct.id
            }">
                Delete
            </span>
            </div>
        </div>

        <div class="delivery-options">
            <div class="delivery-options-title">
            Choose a delivery option:
            </div>
            ${deliveryoptionsHtml(matchingproduct, cartitem)} 
          
        </div>
        </div>
    </div>

    `;
    });


function deliveryoptionsHtml(matchingproduct, cartitem){
      let html = ''; 
      
      deliveryoptions
      .forEach((deliveryoption)=>{

        const today = dayjs();
        const deliveryDate = today.add(deliveryoption.deliveryDays,'days');
        const dateString = deliveryDate.format('dddd, MMMM D');

        const priceString = deliveryoption.Price === 0 ?  
          'FREE'
        : `$${formatCurrency(deliveryoption.Price)} -`;



      const isChecked = deliveryoption.id === cartitem.deliveryoptionid;


      html +=`
      <div class="delivery-option js-delivery-option"
      data-product-id = "${matchingproduct.id}"
      data-delivery-option-id = "${deliveryoption.id}">
        <input type="radio"
        ${isChecked ? 'checked' : ''}
            class="delivery-option-input"
            name="delivery-option-${matchingproduct.id}">
        <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
            ${priceString} Shipping
            </div>
          </div>
        </div> 
    `;
       });
 
    return html;
}
document.querySelector('.js-order-summary').innerHTML = cartsummaryhtml;
  


  //**************for deleting product from cart********************

     document.querySelectorAll('.js-delete-link')
      .forEach((link)=>{
        link.addEventListener('click',()=>{
            // console.log('delete'); 
          const productId = link.dataset.productId;
          // console.log(productId);
          
          removeFromcart(productId);

      //  const container = document.querySelector(
      //   `.js-cart-item-container-${productId}`
      //   );
      //   container.remove();
        renderOrdersummary();
        updateCartQuantity();
        renderpaymentsummary(); 
    });
    }); 
    
    //**********************for update the quantity of product in cart***************

    document.querySelectorAll(".js-update-link")
    .forEach((link)=>{
     link.addEventListener('click',()=>{
    const productid = link.dataset.productId;
    const container = document.querySelector(`.js-cart-item-container-${productid}`);
    container.classList.add('is-editing-quantity');       
    
     })
    })

    //**********************for saving the update********************************

     document.querySelectorAll(".js-save-link")
     .forEach((link)=>{
        link.addEventListener('click',()=>{
        const productid = link.dataset.productId;
     const quantityinput = document.querySelector(`.js-quantity-input-${productid}`);
    //  console.log(quantityinput);
     const newquantity = Number(quantityinput.value)
      console.log(newquantity);
      
     if(newquantity < 0 || newquantity >= 1000){
      alert('Quantity must be at least 0 and less than 1000');
      return;
     }
          updateQuantity(productid,newquantity);
  const Updatequantity = calculateCartQuantity();
          renderpaymentsummary();
      const container  = document.querySelector(`.js-cart-item-container-${productid}`);
      container.classList.remove('is-editing-quantity')


    const quantityLabel = document.querySelector(`.js-quantity-label-${productid}`);
    //  console.log(quantityLabel);
    quantityLabel.innerHTML = newquantity;
   
       updateCartQuantity();
      // updatecartquantity();
      // saveTostorage();
        })
     })

    // function updateCartQuantity(){
    //   let cartQuantity = 0;
    //   cart.forEach((cartitem)=>{
    //     cartQuantity += cartitem.quantity;
    //   });
      
    //   updateCartQuantity();
    // }
    
  function updateCartQuantity() {
   let cartquantity = calculateCartQuantity();
   document.querySelector(
     ".js-return-to-home-link"
   ).innerHTML = `${cartquantity} items`;
  }
   updateCartQuantity();

   const update = document.querySelectorAll(".js-update-link").forEach((link) => {
     link.addEventListener("click", () => {
       const productId = link.dataset.productId;
      //  console.log(productId);
     });
   });
    
    document.querySelectorAll(".js-delivery-option").forEach((element) => {
      element.addEventListener("click", () => {
        const { productId, deliveryOptionId } = element.dataset;
        updatedeliveryoption(productId, deliveryOptionId);
        renderOrdersummary();
        renderpaymentsummary();
      });
    });



}





