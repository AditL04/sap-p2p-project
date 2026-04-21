
let prCreated = false
let poCreated = false
let grDone = false
let invoiceDone = false


function createPR(){

let material = document.getElementById("material").value
let qty = document.getElementById("qty").value

if(material && qty){

document.getElementById("prOutput").innerText =
"Purchase Requisition Created for " + qty + " units of " + material

prCreated = true

}

else{

alert("Enter material and quantity")

}

}



function createPO(){

if(prCreated){

document.getElementById("poOutput").innerText =
"Purchase Order Generated Successfully"

poCreated = true

}

else{

alert("Create PR first")

}

}



function goodsReceipt(){

if(poCreated){

document.getElementById("grOutput").innerText =
"Goods Receipt Posted (Movement Type 101)"

grDone = true

}

else{

alert("Create PO first")

}

}



function invoiceVerify(){

if(grDone){

document.getElementById("invoiceOutput").innerText =
"Invoice Verified Successfully"

invoiceDone = true

}

else{

alert("Post GR first")

}

}



function vendorPayment(){

if(invoiceDone){

document.getElementById("paymentOutput").innerText =
"Vendor Payment Completed (F-53)"

}

else{

alert("Verify invoice first")

}

}