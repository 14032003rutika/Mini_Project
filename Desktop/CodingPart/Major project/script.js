document.getElementById('generate-btn').addEventListener('click', function() {
    const customerName = document.getElementById('customer-name').value;
    const productName = document.getElementById('product-name').value;
    const productPrice = parseFloat(document.getElementById('product-price').value);
    const emiMonths = parseInt(document.getElementById('emi-months').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value);
  
    if (!customerName || isNaN(productPrice) || isNaN(emiMonths) || isNaN(interestRate)) {
      alert("Please enter valid inputs");
      return;
    }
  
    const interest = (productPrice * interestRate) / 100;
    const totalWithInterest = productPrice + (interest * emiMonths);
    const monthlyEMI = totalWithInterest / emiMonths;
  
    const receipt = `
      <p><strong>Customer Name:</strong> ${customerName}</p>
      <p><strong>Product:</strong> ${productName}</p>
      <p><strong>Price:</strong> ₹${productPrice.toFixed(2)}</p>
      <p><strong>EMI Months:</strong> ${emiMonths}</p>
      <p><strong>Interest Rate:</strong> ${interestRate}%</p>
      <p><strong>Total Payable Amount:</strong> ₹${totalWithInterest.toFixed(2)}</p>
      <p><strong>Monthly EMI:</strong> ₹${monthlyEMI.toFixed(2)}</p>
    `;
    
    document.getElementById('receipt').innerHTML = receipt;
    document.getElementById('receipt-container').style.display = 'block';
  });
  