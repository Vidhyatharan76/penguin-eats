import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getDatabase, ref, set, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-database.js";

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const foodsitems = ref(database, "items");

const addToCart = (name, price) => {
  const textcontent = document.getElementById("user-name").textContent;
  const usersCartRef = ref(database, `${textcontent}/cart`);
  set(push(usersCartRef), {
    productName: name,
    productPrice: price
  });
  showToast("Added to cart!");
};
window.addToCart = addToCart;

onChildAdded(foodsitems, (snapshot) => {
  const { producturl, productname, price, des } = snapshot.val();

  const maindiv = document.getElementById("menu");

  const div = document.createElement("div");
  div.innerHTML = `
 <div class="food-card" data-aos="slide-up">
   <img src="${producturl}" class="food-img" alt="Food-img">
    <div class="food-content">
      <h2 class="food-title">${productname}</h2>
      <p class="food-description">${des}</p>
      <div class="food-bottom">
        <span class="price">${price}₹</span>
        <button class="add-btn" onclick="addToCart('${productname}',${price})">Add to Cart</button>
      </div>
    </div>
  </div>
  `;

  maindiv.appendChild(div);
});
