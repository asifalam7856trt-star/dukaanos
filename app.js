let total = 0;
let products = [];

function addProduct() {
  const name = document.getElementById("name").value.trim();
  const qty = Number(document.getElementById("qty").value);
  const price = Number(document.getElementById("price").value);

  if (!name || qty <= 0 || price < 0 || !Number.isFinite(qty) || !Number.isFinite(price)) {
    alert("Product name, quantity aur price sahi bharo.");
    return;
  }

  const amount = qty * price;

  products.push({
    name: name,
    qty: qty,
    price: price,
    amount: amount
  });

  total += amount;

  showProducts();

  document.getElementById("name").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("price").value = "";
}

function showProducts() {
  const list = document.getElementById("items");
  list.innerHTML = "";

  products.forEach(product => {
    const li = document.createElement("li");
    li.textContent =
      product.name + " × " +
      product.qty + " = ₹" +
      product.amount.toFixed(2);

    list.appendChild(li);
  });

  document.getElementById("total").textContent =
    total.toFixed(2);
}

function saveBill() {
  if (products.length === 0) {
    alert("Pehle product add karo.");
    return;
  }

  const bills = JSON.parse(
    localStorage.getItem("dukaanos_bills") || "[]"
  );

  bills.push({
    date: new Date().toLocaleString(),
    products: products,
    total: total
  });

  localStorage.setItem(
    "dukaanos_bills",
    JSON.stringify(bills)
  );

  alert("Bill save ho gaya!");

  products = [];
  total = 0;
  showProducts();
}

function showSavedBills() {
  const bills = JSON.parse(
    localStorage.getItem("dukaanos_bills") || "[]"
  );

  alert("Total saved bills: " + bills.length);
}
