let quantity = 1;

function changeQuantity(number) {
  quantity = quantity + number;
  if (quantity < 1) quantity = 1;
  document.getElementById("quantity").textContent = quantity;
  document.getElementById("total").textContent = (quantity * 19900).toLocaleString() + "원";
  document.getElementById("message").textContent = "";
}

function buy() {
  document.getElementById("message").textContent =
    "블루베리 " + quantity + "개를 구매했습니다. 감사합니다!";
}
