
const $ = id => document.getElementById(id);

let billItems = [];
let savedBills = JSON.parse(localStorage.getItem("dukaanos_bills") || "[]");

function addProduct() {
  const name = $("name").value.trim();
  const qty = Number($("qty").value);
  const price = Number($("price").value);

  if (!name || qty <= 0 || price <= 0) {
    alert("Product name, quantity aur price sahi bharo.");
    return;
  }

  billItems.push({
    name,
    qty,
    price,
    total: qty * price
  });

  $("name").value = "";
  $("qty").value = "";
  $("price").value = "";

  renderBill();
}

function renderBill() {
  const list = $("items");
  list.innerHTML = "";

  billItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent =
      `${item.name} × ${item.qty} = ₹${item.total.toFixed(2)} `;

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.onclick = () => {
      billItems.splice(index, 1);
      renderBill();
    };

    li.appendChild(remove);
    list.appendChild(li);
  });

  const total = billItems.reduce((sum, item) => sum + item.total, 0);
  $("total").textContent = total.toFixed(2);
}

function saveBill() {
  if (billItems.length === 0) {
    alert("Pehle product add karo.");
    return;
  }

  const total = billItems.reduce((sum, item) => sum + item.total, 0);

  const bill = {
    id: Date.now(),
    date: new Date().toLocaleString("en-IN"),
    items: [...billItems],
    total
  };

  savedBills.push(bill);
  localStorage.setItem("dukaanos_bills", JSON.stringify(savedBills));

  alert("Bill successfully saved!");

  billItems = [];
  renderBill();
}

function showSavedBills() {
  if (savedBills.length === 0) {
    alert("Abhi koi saved bill nahi hai.");
    return;
  }

  const details = savedBills.map((bill, index) =>
    `${index + 1}. ${bill.date}\nTotal: ₹${bill.total.toFixed(2)}`
  ).join("\n\n");

  alert("SAVED BILLS\n\n" + details);
}

// Voice input button
const voiceButton = document.createElement("button");
voiceButton.textContent = "🎤 Voice se product add karo";
voiceButton.type = "button";
voiceButton.style.margin = "10px 0";

$("items").parentNode.insertBefore(voiceButton, $("items"));

voiceButton.onclick = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Is browser mein voice input supported nahi hai.");
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "hi-IN";
  recognition.interimResults = false;

  recognition.onresult = event => {
    const spoken = event.results[0][0].transcript;
    const confirmText = prompt(
      "Suni hui baat check karo. Product, quantity aur price likho:",
      spoken
    );

    if (confirmText) {
      alert("Ab product details manually fill karke Add Product dabao.");
    }
  };

  recognition.onerror = () => {
    alert("Voice input nahi chala. Dobara try karo.");
  };

  recognition.start();
};

renderBill();
