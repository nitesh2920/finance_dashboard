export const exportToCSV = (transactions) => {
  if (!transactions || !transactions.length) return;

  const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
  
  const csvContent = [
    headers.join(','),
    ...transactions.map(tx => [
      tx.date,
      tx.type,
      `"${tx.category}"`,      
      `"${tx.description}"`,   
      tx.amount
    ].join(','))
  ].join('\n');

  downloadFile(csvContent, 'transactions.csv', 'text/csv;charset=utf-8;');
};

export const exportToJSON = (transactions) => {
  if (!transactions || !transactions.length) return;
  
  const sanitized = transactions.map(({ id, ...rest }) => rest);
  
  const jsonContent = JSON.stringify(sanitized, null, 2);
  downloadFile(jsonContent, 'transactions.json', 'application/json');
};

const downloadFile = (content, fileName, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const link = document.createElement('a');
  
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', fileName);
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
