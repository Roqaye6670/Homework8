
window.addEventListener("DOMContentLoaded", () => {


  // PRODUCTS DATA
 
  const products = [
    {
      id: 1,
      name: "Shoes",
      category: "Fashion",
      price: 20,
      image: "images/shoes.jpg"
    },

    {
      id: 2,
      name: "Bag",
      category: "Fashion",
      price: 15,
      image: "images/bag.jpg"
    },

    {
      id: 3,
      name: "Watch",
      category: "Accessories",
      price: 35,
      image: "images/watch.jpg"
    },

    {
      id: 4,
      name: "Headphones",
      category: "Electronics",
      price: 50,
      image: "images/headphones.jpg"
    }
  ];

  
  // SHOPPING CART
 

  let cart = [];

  // DISPLAY PRODUCTS


  const productContainer = document.getElementById("productContainer");

  function displayProducts(productArray) {

    if (!productContainer) return;

    productContainer.innerHTML = "";

    productArray.forEach(product => {

      const card = document.createElement("div");

      card.classList.add("col-md-3", "mb-4");

      card.innerHTML = `
        <div class="card h-100 shadow">

          <img 
            src="${product.image}" 
            class="card-img-top"
            alt="${product.name}"
          >

          <div class="card-body text-center">

            <h5>${product.name}</h5>

            <p>${product.category}</p>

            <p class="fw-bold">$${product.price}</p>

            <button 
              class="btn btn-primary add-to-cart"
              data-id="${product.id}"
            >
              Add To Cart
            </button>

          </div>

        </div>
      `;

      productContainer.appendChild(card);
    });

    // Add To Cart Buttons
    const addButtons = document.querySelectorAll(".add-to-cart");

    addButtons.forEach(button => {

      button.addEventListener("click", () => {

        const id = parseInt(button.dataset.id);

        addToCart(id);
      });
    });
  }

  // Initial Product Load
  if (productContainer) {
    displayProducts(products);
  }

 
  // ADD TO CART
 

  function addToCart(id) {

    const selectedProduct = products.find(product => product.id === id);

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {

      existingProduct.quantity++;

    } else {

      cart.push({
        ...selectedProduct,
        quantity: 1
      });
    }

    updateCart();
  }


  // UPDATE CART
  

  function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");

    if (!cartItems || !totalPrice) return;

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

      total += item.price * item.quantity;

      const cartDiv = document.createElement("div");

      cartDiv.classList.add(
        "border",
        "rounded",
        "p-3",
        "mb-3",
        "d-flex",
        "justify-content-between",
        "align-items-center"
      );

      cartDiv.innerHTML = `
        <div>
          <h5>${item.name}</h5>
          <p>Price: $${item.price}</p>
          <p>Quantity: ${item.quantity}</p>
        </div>

        <div>

          <button 
            class="btn btn-success increase-btn"
            data-id="${item.id}"
          >
            +
          </button>

          <button 
            class="btn btn-warning decrease-btn"
            data-id="${item.id}"
          >
            -
          </button>

          <button 
            class="btn btn-danger remove-btn"
            data-id="${item.id}"
          >
            Remove
          </button>

        </div>
      `;

      cartItems.appendChild(cartDiv);
    });

    totalPrice.innerText = total;

    // Increase Quantity
    const increaseButtons = document.querySelectorAll(".increase-btn");

    increaseButtons.forEach(button => {

      button.addEventListener("click", () => {

        const id = parseInt(button.dataset.id);

        increaseQuantity(id);
      });
    });

    // Decrease Quantity
    const decreaseButtons = document.querySelectorAll(".decrease-btn");

    decreaseButtons.forEach(button => {

      button.addEventListener("click", () => {

        const id = parseInt(button.dataset.id);

        decreaseQuantity(id);
      });
    });

    // Remove Item
    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach(button => {

      button.addEventListener("click", () => {

        const id = parseInt(button.dataset.id);

        removeItem(id);
      });
    });
  }

 
  // INCREASE QUANTITY
 

  function increaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (item) {
      item.quantity++;
    }

    updateCart();
  }

  
  // DECREASE QUANTITY
  

  function decreaseQuantity(id) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (item.quantity > 1) {

      item.quantity--;

    } else {

      removeItem(id);
    }

    updateCart();
  }

  // REMOVE ITEM
 

  function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
  }

 
  // SEARCH FEATURE


  const searchInput = document.getElementById("searchInput");

  if (searchInput) {

    searchInput.addEventListener("keyup", () => {

      const value = searchInput.value.toLowerCase();

      const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(value)
      );

      displayProducts(filteredProducts);
    });
  }

 
  // DARK MODE
 

  const darkModeBtn = document.getElementById("darkModeBtn");

  if (darkModeBtn) {

    darkModeBtn.addEventListener("click", () => {

      document.body.classList.toggle("dark-mode");
    });
  }

 
  // FORM VALIDATION
  

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");

    // Real-Time Validation
    nameInput.addEventListener("keyup", validateName);
    emailInput.addEventListener("keyup", validateEmail);
    passwordInput.addEventListener("keyup", validatePassword);

    // Submit Form
    contactForm.addEventListener("submit", (e) => {

      e.preventDefault();

      const validName = validateName();
      const validEmail = validateEmail();
      const validPassword = validatePassword();

      if (validName && validEmail && validPassword) {

        alert("Form Submitted Successfully!");

        contactForm.reset();
      }
    });
  }




  function validateName() {

    const name = document.getElementById("name");
    const nameError = document.getElementById("nameError");

    if (!name || !nameError) return false;

    if (name.value.trim() === "") {

      nameError.innerText = "Name is required";

      return false;
    }

    nameError.innerText = "";

    return true;
  }

  // VALIDATE EMAIL
 

  function validateEmail() {

    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");

    if (!email || !emailError) return false;

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.value.match(emailPattern)) {

      emailError.innerText = "Enter a valid email";

      return false;
    }

    emailError.innerText = "";

    return true;
  }
  // VALIDATE PASSWORD
 

  function validatePassword() {

    const password = document.getElementById("password");
    const passwordError = document.getElementById("passwordError");

    if (!password || !passwordError) return false;

    if (password.value.length < 6) {

      passwordError.innerText =
        "Password must be at least 6 characters";

      return false;
    }

    passwordError.innerText = "";

    return true;
  }

});