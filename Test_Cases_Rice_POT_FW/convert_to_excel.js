const xlsx = require('xlsx');

const CSV_FILE = 'API_Test_Cases_Restful_Booker.csv';
const EXCEL_FILE = 'API_Test_Cases_Restful_Booker.xlsx'; // Real binary format!

try {
  // Read the CSV file seamlessly
  const workbook = xlsx.readFile(CSV_FILE);

  // Rename the default sheet correctly and nicely
  const firstSheetName = workbook.SheetNames[0];
  workbook.SheetNames[0] = 'API Test Cases';

  // Save correctly as a real .xlsx Excel Workbook
  xlsx.writeFile(workbook, EXCEL_FILE);
  console.log('Successfully created native Excel Workbook: ' + EXCEL_FILE);
} catch (err) {
  console.error('Error generating Excel file:', err);
}
