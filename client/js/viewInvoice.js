var invoiceStatus = document.querySelector(".invoiceStatus #invoiceStatus");

if (invoiceStatus.innerHTML == "Paid") {
    invoiceStatus.classList.add("Paid");
} else if (invoiceStatus.innerHTML == "Owing") {
    invoiceStatus.classList.add("Owing");
} else if (invoiceStatus.innerHTML == "Upcoming") {
    invoiceStatus.classList.add("Upcoming");
} else if (invoiceStatus.innerHTML == "Canceled") {
    invoiceStatus.classList.add("Canceled");
} else {
    invoiceStatus.innerHTML = `Unknown`;
}