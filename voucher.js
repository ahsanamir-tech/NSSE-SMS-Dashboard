/* =============================================
   NSSE SMS — Fee Voucher Generator
   Generates a printable fee voucher via CSS print
   ============================================= */

'use strict';

function generateFeeVoucher(voucher, school) {
  const itemsHtml = voucher.items.map(item => `
    <tr>
      <td>${item.label}</td>
      <td style="text-align:right; font-weight:600;">PKR ${item.amount.toLocaleString()}</td>
    </tr>
  `).join('');

  const printWin = window.open('', '_blank', 'width=800,height=600');
  printWin.document.write(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Fee Voucher — ${voucher.voucherNo}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Poppins:wght@600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; background: #f0f7eb; padding: 20px; color: #1e3a1e; }

  .voucher-page {
    max-width: 760px; margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 16px;
  }

  .voucher-copy {
    background: #fff;
    border: 1px solid #b8d4b8;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(13,74,31,.1);
    page-break-inside: avoid;
  }

  .v-header {
    background: linear-gradient(135deg, #0d4a1f, #1a6b2e);
    color: #fff;
    padding: 14px;
    text-align: center;
  }
  .v-logo-row { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 4px; }
  .v-logo-circle {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg, #78c832, #2d8e47);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Poppins', sans-serif;
    font-size: .75rem; font-weight: 800;
    color: #061c0c;
    border: 2px solid rgba(255,255,255,.3);
  }
  .v-school-name { font-family: 'Poppins', sans-serif; font-size: .72rem; font-weight: 700; line-height: 1.3; }
  .v-copy-label {
    display: inline-block;
    background: rgba(120,200,50,.25);
    border: 1px solid rgba(120,200,50,.5);
    border-radius: 20px;
    padding: 2px 10px;
    font-size: .65rem;
    font-weight: 700;
    letter-spacing: .5px;
    margin-top: 6px;
    color: #c8f0a0;
  }

  .v-body { padding: 12px 14px; }

  .v-info-row {
    display: flex; justify-content: space-between;
    font-size: .72rem; padding: 4px 0;
    border-bottom: 1px dashed #ddeedd;
  }
  .v-info-row:last-child { border-bottom: none; }
  .v-info-label { color: #5c7a5c; font-weight: 500; }
  .v-info-val { color: #0d4a1f; font-weight: 700; text-align: right; }

  .v-items { margin-top: 10px; }
  .v-items-title {
    font-size: .68rem; font-weight: 700; color: #5c7a5c;
    text-transform: uppercase; letter-spacing: .5px;
    padding-bottom: 4px; border-bottom: 2px solid #78c832;
    margin-bottom: 6px;
  }
  .v-items table { width: 100%; border-collapse: collapse; font-size: .72rem; }
  .v-items td { padding: 3px 2px; }

  .v-total-row {
    display: flex; justify-content: space-between; align-items: center;
    background: linear-gradient(135deg, #0d4a1f, #1a6b2e);
    color: #fff; padding: 8px 14px;
    border-radius: 0 0 6px 6px;
  }
  .v-total-label { font-size: .75rem; font-weight: 600; }
  .v-total-amount { font-family: 'Poppins', sans-serif; font-size: 1rem; font-weight: 800; color: #78c832; }

  .v-footer {
    padding: 8px 14px 10px;
    text-align: center;
    font-size: .65rem;
    color: #6b8f6b;
    border-top: 1px dashed #ddeedd;
  }
  .v-due-badge {
    background: #fee2e2; color: #991b1b;
    border-radius: 4px; padding: 2px 8px;
    font-size: .65rem; font-weight: 700;
    display: inline-block; margin-top: 4px;
  }
  .v-fine-row { color: #ef4444; }

  .v-barcode {
    text-align: center;
    padding: 8px 0;
    font-size: .6rem;
    color: #8ab89a;
    letter-spacing: 1px;
    border-top: 1px solid #f0f7eb;
  }
  .v-barcode .bar-art { font-size: .55rem; letter-spacing: 0; color: #b8d4b8; }

  /* Print specific */
  @media print {
    body { background: white; padding: 0; }
    .no-print { display: none !important; }
    .voucher-page { grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
  }
</style>
</head>
<body>
<div class="no-print" style="text-align:center; margin-bottom:16px;">
  <button onclick="window.print()" style="
    background:linear-gradient(135deg,#1a6b2e,#78c832);
    color:#fff; border:none; padding:10px 28px;
    border-radius:8px; font-size:.9rem; font-weight:700;
    cursor:pointer; font-family:Inter,sans-serif;
    box-shadow:0 4px 16px rgba(13,74,31,.3)
  "><span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">print</span> Print / Save as PDF</button>
  <p style="font-size:.75rem; color:#5c7a5c; margin-top:8px;">Please keep all three copies for record.</p>
</div>

<div class="voucher-page">

  ${['Bank Copy','School Copy','Student Copy'].map(copyName => `
  <div class="voucher-copy">
    <div class="v-header">
      <div class="v-logo-row">
        <div class="v-logo-circle">NSSE</div>
        <div class="v-school-name">Nawaz Sharif<br>School of Eminence</div>
      </div>
      <div class="v-copy-label">${copyName}</div>
    </div>
    <div class="v-body">
      <div class="v-info-row"><span class="v-info-label">Voucher No.</span><span class="v-info-val">${voucher.voucherNo}</span></div>
      <div class="v-info-row"><span class="v-info-label">Month</span><span class="v-info-val">${voucher.month}</span></div>
      <div class="v-info-row"><span class="v-info-label">Student</span><span class="v-info-val">${voucher.studentName}</span></div>
      <div class="v-info-row"><span class="v-info-label">Roll No.</span><span class="v-info-val">${voucher.rollNo}</span></div>
      <div class="v-info-row"><span class="v-info-label">Class</span><span class="v-info-val">${voucher.class}</span></div>
      <div class="v-items">
        <div class="v-items-title">Fee Breakdown</div>
        <table>${itemsHtml}
          ${voucher.fine > 0 ? `<tr class="v-fine-row"><td>Late Fine</td><td style="text-align:right;font-weight:600">PKR ${voucher.fine.toLocaleString()}</td></tr>` : ''}
        </table>
      </div>
    </div>
    <div class="v-total-row">
      <span class="v-total-label">Total Payable</span>
      <span class="v-total-amount">PKR ${voucher.total.toLocaleString()}</span>
    </div>
    <div class="v-footer">
      Pay before: <strong>${voucher.dueDate}</strong>
      <div class="v-due-badge">Due Date: ${voucher.dueDate}</div>
      <br><small>Pay at school cash counter. No online payment accepted.</small>
    </div>
    <div class="v-barcode">
      <div class="bar-art">||| || | ||| | || ||| || | | ||| | || ||| || | | |||</div>
      ${voucher.voucherNo}
    </div>
  </div>
  `).join('')}

</div>
</body>
</html>
  `);
  printWin.document.close();
  setTimeout(() => printWin.focus(), 300);
}
