const fuelTypeEl=document.querySelector("#fuel-type");
const quantityEl=document.querySelector("#quantity");
const totalPriceEl=document.querySelector("#totalPrice");

const prices={
  petrol:268,
  diesel:276
};
const updatePrice=()=>{
  const type=fuelTypeEl.value;
  const qnty=parseFloat(quantityEl.value)||0;
  if (type &&qnty>0){
     totalPriceEl.textContent=prices[type]*qnty;
  }else{
    totalPriceEl.textContent="0";
  }
}
fuelTypeEl.addEventListener("change",updatePrice);
quantityEl.addEventListener("input",updatePrice);

document.querySelector("#fuel-form").addEventListener("submit",(e)=>{
    e.preventDefault();
     let fuelType=fuelTypeEl.value;
     let quantity=quantityEl.value;
     let address=document.querySelector("#address").value;
     let total=parseInt(totalPriceEl.textContent);
       
     if(!fuelType || !quantity || !address){
        alert("Please Fill All The Field");
        return;
     }
      let order={
        id:Date.now(),
        fuelType,
        quantity,
        total,
        address,
        date:new Date().toLocaleString(),
      }

      let orders=JSON.parse(localStorage.getItem("orders")) ||[];
      orders.push(order);
      localStorage.setItem("orders",JSON.stringify(orders));
      alert(`order Placed Sucessfully!\nTotal Bill:${total} PKR`);
      e.target.reset();
      totalPriceEl.textContent="0";
})