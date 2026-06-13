const fs = require('fs');
const path = require('path');

class CustomReporter {
  onBegin(config, suite) {
    this.suite = suite;
  }

  onEnd(result) {
    const tests = this.suite.allTests();
    let passedCount = 0;
    let failedCount = 0;
    
    // Process test rows
    const rows = tests.map(test => {
      const status = test.outcome() === 'expected' ? 'Pass' : 'Fail';
      if (status === 'Pass') passedCount++;
      else failedCount++;
      
      const isPass = status === 'Pass';
      const badgeClass = isPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700';
      const icon = isPass ? '✔' : '✖';
      
      // Attempt to split our test titles like "TC_INV_01: Description"
      const titleParts = test.title.split(': ');
      const testId = titleParts.length > 1 ? titleParts[0] : 'TC';
      const description = titleParts.length > 1 ? titleParts[1] : test.title;

      return `
        <tr class="border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <td class="py-4 px-6 font-bold text-gray-800">${testId}</td>
          <td class="py-4 px-6 text-gray-600">${description}</td>
          <td class="py-4 px-6">
            <span class="px-3 py-1 rounded border ${isPass ? 'border-green-200' : 'border-red-200'} text-sm font-bold ${badgeClass}">
              ${icon} ${status}
            </span>
          </td>
          <td class="py-4 px-6 text-gray-500 text-sm font-medium">Error Msg Displayed</td>
        </tr>
      `;
    }).join('');

    const totalTests = passedCount + failedCount;
    const passRate = totalTests === 0 ? 0 : Math.round((passedCount / totalTests) * 100);

    // Get current date formatted nicely
    const dateOpts = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit' };
    const dateString = new Date().toLocaleDateString('en-US', dateOpts);

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VWO Invalid Login Execution Report</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
    body { background-color: #f2f5f9; font-family: 'Inter', sans-serif; }
    .card-shadow { box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03); }
  </style>
</head>
<body class="p-10 flex justify-center items-start min-h-screen">
  <div class="w-full max-w-5xl bg-white rounded-2xl card-shadow p-10 border border-gray-100">
    
    <!-- Header -->
    <div class="flex justify-between items-end mb-8 border-b border-gray-100 pb-6">
      <h1 class="text-3xl font-extrabold text-gray-900 tracking-tight">VWO Invalid Login Execution Report</h1>
      <p class="text-sm font-semibold text-gray-500">Generated: ${dateString}</p>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-4 gap-6 mb-10">
      <div class="bg-gray-50 rounded-xl border border-gray-100 p-6 text-center">
        <p class="text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Total Tests</p>
        <p class="text-4xl font-extrabold text-blue-600">${totalTests}</p>
      </div>
      <div class="bg-gray-50 rounded-xl border border-gray-100 p-6 text-center">
        <p class="text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Passed</p>
        <p class="text-4xl font-extrabold text-green-500">${passedCount}</p>
      </div>
      <div class="bg-gray-50 rounded-xl border border-gray-100 p-6 text-center">
        <p class="text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Failed</p>
        <p class="text-4xl font-extrabold text-red-500">${failedCount}</p>
      </div>
      <div class="bg-gray-50 rounded-xl border border-gray-100 p-6 text-center">
        <p class="text-[10px] font-bold text-gray-500 tracking-widest mb-3 uppercase">Pass Rate</p>
        <p class="text-4xl font-extrabold text-green-600">${passRate}%</p>
      </div>
    </div>

    <!-- Details Table -->
    <div class="overflow-hidden">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-gray-200">
            <th class="py-4 px-6 text-[11px] font-bold text-gray-500 uppercase tracking-widest w-1/6">Test ID</th>
            <th class="py-4 px-6 text-[11px] font-bold text-gray-500 uppercase tracking-widest w-4/6">Description</th>
            <th class="py-4 px-6 text-[11px] font-bold text-gray-500 uppercase tracking-widest w-1/6">Status</th>
            <th class="py-4 px-6 text-[11px] font-bold text-gray-500 uppercase tracking-widest w-1/6">Details</th>
          </tr>
        </thead>
        <tbody class="text-gray-700">
          ${rows}
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>`;

    const reportPath = path.join(process.cwd(), 'custom-dashboard.html');
    fs.writeFileSync(reportPath, htmlContent);
    console.log('\n[Custom Reporter] 📊 Dashboard generated successfully at: ' + reportPath + '\n');
  }
}

module.exports = CustomReporter;
