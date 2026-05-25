import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-auth.js";
import { getDatabase, ref, onChildAdded, onChildRemoved, remove, set } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-database.js";
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);
function encodeEmail(email) {
    return email.replace(/\./g, "_dot_");
}
document.getElementById("signin").addEventListener("click", () => {
    var email = document.getElementById("email").value;
    var pass = document.getElementById("password").value;
    var loader = document.getElementById("loading-div");
    var loadertext = document.getElementById("loader-text");
    var popupdiv = document.getElementById("popup-div");
    popupdiv.style.display = "none";
    loader.style.display = "block";
    loadertext.innerHTML = "Trying to sign you in...";
    signInWithEmailAndPassword(auth, email, pass)
        .then((userCredential) => {
            const user = userCredential.user;
            const userEmail = encodeEmail(user.email);
            const usersCartRef = ref(database, `${userEmail}/cart`);
            const orderRef = ref(database, `${userEmail}/orders`);
            var tbody = document.getElementById("cart-body");
            var ordersTbody = document.getElementById("orderstbody");
            function updateCartTotal() {
                let total = 0;
                var tr = tbody.querySelectorAll("tr");

                tr.forEach(element => {
                    var price = parseFloat(element.children[1].textContent);
                    total += price;
                });

                document.getElementById("total").innerHTML = `Total:${total}`;
            }
            onChildAdded(usersCartRef, (snapshot) => {

                const { productName, productPrice } = snapshot.val();
                var productKey = snapshot.key;
                var tr = document.createElement("tr");
                tr.id = `row-${productKey}`;
                tr.innerHTML = `
                                <td>${productName}</td>
                                <td>${productPrice}</td>
                                <td><button class ="close">X</button></td>
                        `;
                tr.querySelector("button").addEventListener("click", () => {
                    remove(ref(database, `${userEmail}/cart/${productKey}`))
                })
                tbody.appendChild(tr);
                updateCartTotal();
            });
            onChildRemoved(usersCartRef, (snapshot) => {
                var key = snapshot.key;
                var row = document.getElementById(`row-${key}`)
                if (row) row.remove()
                updateCartTotal();
            })
            let hasClearedOrders = false;

            onChildAdded(orderRef, (snapshot) => {
                if (!hasClearedOrders) {
                    ordersTbody.innerHTML = "";
                    hasClearedOrders = true;
                }

                const order = snapshot.val();
                var div = document.createElement("div");
                div.classList.add("order");
                div.innerHTML = `
        <div class="order-icon">
           <span class="fas fa-box"></span>
        </div>
        <div class="order-text">
           <h3>${order.Id}</h3>
           <p>${order.orderStatus}</p>
           <p>₹${order.totalPrice}</p>
        </div>
    `;
                ordersTbody.appendChild(div);
            });

            document.getElementById("user-name").textContent = userEmail;
            document.getElementById("main").style.display = "block";
            loader.style.display = "none";
            showToast(`Successfully logined`)
            AOS.init({
                duration: 250,
                easing: "ease-in-out",
                once: false
            });
        })
        .catch((error) => {
            const errorMessage = error.message;
            alert(errorMessage);
            loader.style.display = "none";
            popupdiv.style.display = "flex";
        });
})
document.getElementById("signup").addEventListener("click", () => {
    var email = document.getElementById("email1").value;
    var pass = document.getElementById("password1").value;
    var loader = document.getElementById("loading-div");
    var loadertext = document.getElementById("loader-text");
    var popupdiv = document.getElementById("popup-div");
    popupdiv.style.display = "none";
    loader.style.display = "block";
    loadertext.innerHTML = "Trying to sign up...";
    createUserWithEmailAndPassword(auth, email, pass)
        .then((userCredential) => {
            const user = userCredential.user;
            const userEmail = encodeEmail(user.email);
            const usersCartRef = ref(database, `${userEmail}/cart`);
            const orderRef = ref(database, `${userEmail}/orders`);
            var ordersTbody = document.getElementById("orderstbody");
            var tbody = document.getElementById("cart-body");
            function updateCartTotal() {
                let total = 0;
                var tr = tbody.querySelectorAll("tr");

                tr.forEach(element => {
                    var price = parseFloat(element.children[1].textContent);
                    total += price;
                });

                document.getElementById("total").innerHTML = `Total:${total}`;
            }
            onChildAdded(usersCartRef, (snapshot) => {

                const { productName, productPrice } = snapshot.val();
                var productKey = snapshot.key;
                var tr = document.createElement("tr");
                tr.id = `row-${productKey}`;
                tr.innerHTML = `
                                <td>${productName}</td>
                                <td>${productPrice}</td>
                                <td><button class ="close">X</button></td>
                        `;
                tr.querySelector("button").addEventListener("click", () => {
                    remove(ref(database, `${userEmail}/cart/${productKey}`))
                })
                tbody.appendChild(tr);
                updateCartTotal();
            });
            onChildRemoved(usersCartRef, (snapshot) => {
                var key = snapshot.key;
                var row = document.getElementById(`row-${key}`)
                if (row) row.remove()
                updateCartTotal();
            })
            let hasClearedOrders = false;

            onChildAdded(orderRef, (snapshot) => {
                if (!hasClearedOrders) {
                    ordersTbody.innerHTML = "";
                    hasClearedOrders = true;
                }

                const order = snapshot.val();
                var div = document.createElement("div");
                div.classList.add("order");
                div.innerHTML = `
        <div class="order-icon">
           <span class="fas fa-box"></span>
        </div>
        <div class="order-text">
           <h3>${order.Id}</h3>
           <p>${order.orderStatus}</p>
           <p>₹${order.totalPrice}</p>
        </div>
    `;
                ordersTbody.appendChild(div);
            });

            document.getElementById("user-name").textContent = userEmail;
            document.getElementById("main").style.display = "block";
            loader.style.display = "none";
            showToast(`Successfully created!`)
            AOS.init({
                duration: 250,
                easing: "ease-in-out",
                once: false
            });
        })
        .catch((error) => {
            const errorMessage = error.message;
            alert(errorMessage);
            loader.style.display = "none";
            popupdiv.style.display = "flex";
        });
})