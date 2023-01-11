var unpaidInvoices = document.querySelector(".portalOption .info .unpaidInvoices");
var invoiceMessage = document.querySelector(".invoice.sentence");

function upDateInvoiceBox() {
    if (unpaidInvoices.innerHTML == 0) {
        invoiceMessage.classList.remove("unpaid");
        invoiceMessage.classList.add("paid");
    } else if (unpaidInvoices.innerHTML > 0) {
        invoiceMessage.classList.remove("paid");
        invoiceMessage.classList.add("unpaid");
    } else {
        invoiceMessage.classList.remove("paid");
        invoiceMessage.classList.remove("unpaid");
    }
}

upDateInvoiceBox();

console.log(unpaidInvoices.innerHTML);