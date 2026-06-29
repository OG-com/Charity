function showForm(){
    let method= 
    document.getElementById("payMethod").value;

    document.getElementById("cardForm").style.display="none";

    document.getElementById("mobileForm").style.display="none";

    if(method ==="card"){
        document.getElementById("cardForm").style.display="block";
    }

      if(
        method==="M-Pesa"|| method === "Airtel Money" || method === "Tigo Pesa" || 
    method === "HaloPesa" || methon ==="card"){
      document.getElementById("mobileForm").style.display="block";
    }

}

function payNow(){
    let popup = 
    document.getElementById("successPopup");

    popup.style.display="block";

    setTimeout(()=> {
        popup.style.display="none";
    },6000)
}