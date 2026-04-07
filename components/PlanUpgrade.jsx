import React from "react";

export default function PlanUpgrade() {
  const loadRazorpay = () => new Promise(resolve => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  const handlePayment = async (plan, amount) => {
    const isLoaded = await loadRazorpay();
    if (!isLoaded) { alert("Razorpay failed to load"); return; }

    const options = {
      key: "rzp_test_SZkmfJIzg8zn5D",
      amount: amount,
      currency: "INR",
      name: "My Video Platform",
      description: plan + " Plan",
      handler: function(response) {
        alert("Payment Success: " + response.razorpay_payment_id);
        localStorage.setItem("plan", plan);
        window.location.reload();
      },
      theme: { color: "#3399cc" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Upgrade Plan</h3>
      <button onClick={()=>handlePayment("Bronze",1000)}>Bronze ₹10</button>
      <button onClick={()=>handlePayment("Silver",5000)}>Silver ₹50</button>
      <button onClick={()=>handlePayment("Gold",10000)}>Gold ₹100</button>
    </div>
  );
}