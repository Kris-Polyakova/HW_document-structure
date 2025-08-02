const productsControls = document.querySelectorAll('.product__quantity-controls');
const addButtons = document.querySelectorAll('.product__add');
const cartProducts = document.querySelector('.cart__products');

  productsControls.forEach(control => {
    control.addEventListener('click', (event) => {
        const quantity = control.children[1];
        if (event.target.classList.contains('product__quantity-control_inc')){
            quantity.textContent = +(quantity.textContent) + 1;
        }
        if (event.target.classList.contains('product__quantity-control_dec') && quantity.textContent != '1') {
            quantity.textContent = +(quantity.textContent) - 1;
        }
      });
  });

  addButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        const product = document.createElement('div');
        const count = document.createElement('div');
        const img = btn.closest('.product__controls').previousElementSibling.cloneNode(false);
        
        product.classList.add('cart__product');
        product.dataset.id = btn.closest('.product').dataset.id;

        img.classList.replace('product__image', 'cart__product-image');
        count.classList.add('cart__product-count');
        count.textContent = btn.previousElementSibling.children[1].textContent;

        product.appendChild(img);
        product.appendChild(count);

        const existingItem = cartProducts.querySelector(`[data-id='${product.dataset.id}']`);

        if (!existingItem)  {
          cartProducts.appendChild(product);
        }else {
          existingItem.lastChild.textContent = +(existingItem.lastChild.textContent) + +(btn.previousElementSibling.children[1].textContent);
        }
    });
  });