// Documents locaux : présentation du modèle Invoice Generator fourni.
// Depuis la racine : node billing/render-october.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { jsPDF } from "jspdf";

const data = JSON.parse(readFileSync(resolve("billing/devis/2026-10.json"), "utf8"));
const logo = readFileSync(resolve("billing/template-logo.png"));
const outputDir = resolve("billing/output");
mkdirSync(outputDir, { recursive: true });
const subtotal = data.lineItems.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
const totalHours = data.lineItems.reduce((sum, item) => sum + item.quantity, 0);
if (subtotal !== 250 || totalHours !== 10 || data.lineItems.some(item => item.unitPrice !== 25) || data.taxRate !== 0) {
  throw new Error("Le périmètre demandé est de 10 heures à 25 €/h, total 250 €.");
}
const money = value => `${value.toFixed(2).replace(".", ",")} €`;
const date = value => value.split("-").reverse().join("/");

function render(type) {
  const quote = type === "quote";
  const title = quote ? "DEVIS" : "FACTURE";
  const number = quote ? data.quoteNumber : data.invoiceNumber;
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "letter", compress: true });
  pdf.setProperties({ title: `${title} ${number} — DANEMO — Octobre 2026`, author: data.issuer.name, subject: "10 heures à 25 €/h — 250 €" });
  const W = pdf.internal.pageSize.getWidth();
  const R = W - 17;
  function text(value, x, y, size = 9, { bold = false, muted = false, align = "left" } = {}) {
    pdf.setFont("helvetica", bold ? "bold" : "normal");
    pdf.setFontSize(size);
    pdf.setTextColor(...(muted ? [118, 118, 118] : [53, 53, 53]));
    pdf.text(value, x, y, { align, lineHeightFactor: 1.25 });
  }
  function paragraph(value, x, y, width, size = 8) {
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(size);
    const lines = pdf.splitTextToSize(value, width);
    text(lines, x, y, size);
    return y + lines.length * size * 0.352778 * 1.25;
  }
  // Image extraite du PDF, avec ses dimensions et son placement d'origine.
  pdf.addImage(logo, "PNG", 36.75 / 72 * 25.4, 14.25 / 72 * 25.4, 150 / 72 * 25.4, 99.75 / 72 * 25.4);
  text(title, R, 17, 25, { align: "right" });
  text(number, R, 24, 10, { muted: true, align: "right" });
  text(data.issuer.name, 17, 46, 10, { bold: true });
  text(data.issuer.subtitle, 17, 50, 10);
  text("À :", 17, 60, 9, { muted: true });
  text("Adresse de livraison :", 64, 60, 9, { muted: true });
  text(data.recipient.name, 17, 66, 10, { bold: true });
  text(["Rue de la Croix de", "Pierre 55"], 64, 66, 9, { bold: true });
  text(data.recipient.deliveryAddress.slice(1), 64, 74, 8.5);
  const headerRows = [
    ["Date :", date(data.issueDate)],
    ["Modalités de paiement :", data.payment.method],
    [quote ? "Valable jusqu’au :" : "À payer avant le :", date(data.dueDate)],
  ];
  headerRows.forEach(([label, value], i) => {
    text(label, 158, 40 + i * 8, 8.4, { muted: true, align: "right" });
    text(value, R, 40 + i * 8, 8.4, { align: "right" });
  });
  pdf.setFillColor(246, 246, 246);
  pdf.roundedRect(112, 59.5, R - 112 + 3, 9, 1.4, 1.4, "F");
  text(quote ? "Montant du devis :" : "Solde à payer :", 162, 65.5, 10.5, { bold: true, align: "right" });
  text(money(subtotal), R, 65.5, 10.5, { bold: true, align: "right" });

  const cols = { left: 10, desc: 15, qty: 139, rate: 178, amount: W - 15 };
  pdf.setFillColor(61, 61, 61);
  pdf.roundedRect(10, 90, W - 20, 7.5, 1.4, 1.4, "F");
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8.5);
  pdf.setTextColor(255, 255, 255);
  pdf.text("Objet", cols.desc, 94.8);
  pdf.text("Durée (h)", cols.qty, 94.8, { align: "center" });
  pdf.text("Prix unitaire / h", cols.rate, 94.8, { align: "right" });
  pdf.text("Montant", cols.amount, 94.8, { align: "right" });
  let y = 104;
  for (const item of data.lineItems) {
    text(item.title, cols.desc, y, 8.3, { bold: true });
    const end = paragraph(item.detail, cols.desc, y + 4.3, 110, 7.5);
    text(String(item.quantity), cols.qty, y + 4, 8.5, { align: "center" });
    text(money(item.unitPrice), cols.rate, y + 4, 8.5, { align: "right" });
    text(money(item.quantity * item.unitPrice), cols.amount, y + 4, 8.5, { align: "right" });
    y = Math.max(y + 18, end + 5);
  }
  y += 3;
  [["Sous-total :", money(subtotal)], ["Impôt (0%) :", money(0)], ["Total :", money(subtotal)]].forEach(([label, value], i) => {
    text(label, 163, y + i * 7, 9, { muted: true, align: "right" });
    text(value, R, y + i * 7, 9, { align: "right", bold: i === 2 });
  });
  y += 26;
  text("Remarques :", 17, y, 9, { muted: true });
  y = paragraph(data.notes, 17, y + 5, R - 17, 8) + 5;
  text("Paiement par virement bancaire :", 17, y, 8.2, { muted: true });
  text(`Titulaire du compte : ${data.payment.accountHolder}   |   Banque : ${data.payment.bank}`, 17, y + 5, 8);
  text(`IBAN : ${data.payment.iban}   |   BIC : ${data.payment.bic}`, 17, y + 9.5, 8);
  text(`Communication : ${number}`, 17, y + 14, 8);
  y += 23;
  text("Termes :", 17, y, 9, { muted: true });
  y = paragraph(data.terms[type], 17, y + 5, R - 17, 8);
  if (quote) {
    text("Bon pour accord — Date et signature :", 17, y + 8, 8, { muted: true });
    y += 13;
  }
  if (y > pdf.internal.pageSize.getHeight() - 8) throw new Error(`Contenu hors page : ${y}`);
  const path = resolve(outputDir, `${quote ? "Devis" : "Facture"}-DANEMO-Octobre-2026.pdf`);
  writeFileSync(path, Buffer.from(pdf.output("arraybuffer")));
  console.log(`${path} — 1 page, ${totalHours} h, ${money(subtotal)}`);
}
render("quote");
render("invoice");
