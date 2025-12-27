let orders = JSON.parse(localStorage.getItem("orders")) || [];
let tbody = document.querySelector("#orderstable tbody");

if (orders.lenght === 0) {
  tbody.innerHTML = `<tr><td colspan="5">No Order Yet</td></tr>`;
} else {
  orders.forEach((o) => {
    let row = `<tr>
        <td>${o.id}</td>
        <td>${o.fuelType}</td>
        <td>${o.quantity}</td>
        <td>${o.total}</td>
        <td>${o.address}</td>
        <td>${o.date}</td>
        </tr>`;
    tbody.innerHTML += row;
  });
}
