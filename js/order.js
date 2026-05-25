import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getDatabase, get, ref, set, remove, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-database.js";

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

document.getElementById("pay").addEventListener("click", () => {
    const username = document.getElementById("user-name").textContent;
    const cartRef = ref(db, `${username}/cart`)
    const ordersRef = ref(db, `${username}/orders`)
    const total = document.getElementById("total").textContent;
    const totalMatch = total.match(/[\d.]+/);
    const numtotal = totalMatch ? parseFloat(totalMatch[0]) : NaN;
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const ph = document.getElementById("phone").value;

    if (name && address && ph != "") {
        get(cartRef)
            .then((snapshot) => {
                if (snapshot.exists()) {
                    const data = snapshot.val()
                    const newOrderRef = push(ordersRef);
                    const orderId = newOrderRef.key;

                    const order = {
                        Id: orderId,
                        totalPrice: numtotal,
                        orderStatus: "Not delivered",
                        orderData: data
                    }

                    set(newOrderRef, order)
                        .then(() => {
                            remove(cartRef)
                            showToast(`Order placed! - ${orderId}`)
                        })
                        .catch((err) => console.log(err))
                }
            })
            .catch((err) => {
                console.log(err)
            })
    }
    else {
        showToast("Please fill out those values!")
    }
})