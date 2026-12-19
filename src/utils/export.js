import { jsPDF } from 'jspdf';
import { formatMoney } from '../data/i18n.js';

/**
 * Trigger a real downloadable CSV file in the browser.
 */
export function downloadCSV(filename, headers, rows) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map(esc).join(','),
    ...rows.map((r) => r.map(esc).join(',')),
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * Export full local JSON backup snapshot.
 */
export function downloadJSONBackup(filename, dataObj) {
  const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/**
 * Generate a sleek dark-accented PDF Ticket / Hotel Voucher / Invoice using jsPDF.
 */
export function generateBookingPDF(booking, docType = 'ticket', currency = 'USD') {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const labelMap = {
    ticket: 'TRAVEL ITINERARY & TICKET (DEMO)',
    voucher: 'HOTEL / STAY VOUCHER (DEMO)',
    invoice: 'TAX INVOICE SUMMARY (DEMO)',
  };

  // Header band
  doc.setFillColor(7, 10, 18);
  doc.rect(0, 0, 595, 110, 'F');
  doc.setFillColor(66, 230, 213);
  doc.rect(0, 110, 595, 4, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text('ZOLO TOURS & TRAVELS', 40, 54);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(66, 230, 213);
  doc.text(labelMap[docType] || labelMap.ticket, 40, 78);
  doc.setTextColor(220, 228, 240);
  doc.text(`Ref: ${booking.ref}`, 420, 54);
  doc.text(`Status: ${String(booking.status || 'Demo Confirmed').toUpperCase()}`, 420, 78);

  // Body details
  let y = 152;
  const addRow = (k, v) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(95, 110, 130);
    doc.text(k, 40, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11.5);
    doc.setTextColor(18, 24, 34);
    doc.text(String(v ?? '—'), 200, y);
    y += 24;
  };

  addRow('TRAVELER', booking.travelerName || 'Guest');
  addRow('EMAIL / PHONE', `${booking.email || '—'}  |  ${booking.phone || '—'}`);
  addRow('SERVICE TYPE', booking.serviceType || 'Holiday Package');
  addRow('TITLE / PACKAGE', booking.title || '—');
  addRow('ROUTE / LOCATION', booking.route || booking.destination || '—');
  addRow('TRAVEL DATES', `${booking.departDate || 'Flexible'}  to  ${booking.returnDate || 'Flexible'}`);
  addRow('PARTY / ROOMS', booking.partySummary || `${booking.passengers || 1} Guest(s)`);
  if (booking.seatSelection) addRow('SEATS / BOARDING', `${booking.seatSelection}  (${booking.boardingPoint || 'Standard'})`);
  if (booking.rateType) addRow('RATE OPTION', booking.rateType);

  y += 10;
  doc.setDrawColor(215, 222, 232);
  doc.line(40, y, 555, y);
  y += 26;

  addRow('BASE FARE', formatMoney(booking.baseAmount ?? booking.totalAmount ?? 0, currency));
  addRow('TAXES & FEES', formatMoney(booking.taxes ?? 0, currency));
  if (booking.addonsAmount) addRow('OPTIONAL ADD-ONS', formatMoney(booking.addonsAmount, currency));
  if (booking.discount) addRow(`COUPON (${booking.couponCode || 'OFFER'})`, `- ${formatMoney(booking.discount, currency)}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(8, 12, 22);
  doc.text('TOTAL DEMO PAYABLE', 40, y + 6);
  doc.setTextColor(14, 130, 120);
  doc.text(formatMoney(booking.totalAmount ?? 0, currency), 200, y + 6);

  // Disclaimer footer
  doc.setFillColor(248, 242, 230);
  doc.rect(40, 720, 515, 58, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(148, 96, 20);
  doc.text('DEMO DOCUMENT NOTICE', 54, 740);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(92, 68, 30);
  doc.text(
    'This PDF is generated client-side as a demonstration artifact. It is NOT a live airline ticket, confirmed hotel voucher, or paid tax invoice.',
    54,
    756,
    { maxWidth: 485 }
  );

  doc.save(`Zolo-${docType}-${booking.ref}.pdf`);
}
