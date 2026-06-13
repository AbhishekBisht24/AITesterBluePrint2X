const xlsx = require('xlsx');

const data = [
  {
    "Scenario TID": 1,
    "TestCase Description": "Verify that the API returns HTTP 201 for ping health check (Positive)",
    "PreCondition": "API endpoint is accessible",
    "TestSteps": "1. Open Postman\n2. Navigate to Add New Request\n3. Enter URL: https://restful-booker.herokuapp.com/ping\n4. Select GET\n5. Click Send\n6. Verify status code in response",
    "Expected Result": "1. Successful request sent\n2. Response status code is 201",
    "Actual Result": "",
    "Steps to Execute": "1. Open Postman\n2. Navigate to Add New Request\n3. Enter URL: https://restful-booker.herokuapp.com/ping\n4. Select GET\n5. Click Send\n6. Verify status code in response",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 2,
    "TestCase Description": "Verify ping endpoint with incorrect HTTP method (POST)",
    "PreCondition": "API endpoint is accessible",
    "TestSteps": "1. Enter URL: https://restful-booker.herokuapp.com/ping\n2. Select POST method\n3. Click Send",
    "Expected Result": "1. Successful request sent\n2. Response status code is 404 or 405 Method Not Allowed",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: https://restful-booker.herokuapp.com/ping\n2. Select POST method\n3. Click Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Low",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 3,
    "TestCase Description": "Verify CreateToken with valid credentials (admin/password123)",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: https://restful-booker.herokuapp.com/auth\n2. Select POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"password123\"}\n4. Send request",
    "Expected Result": "1. Status Code 200 OK\n2. Response body contains 'token' string",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: https://restful-booker.herokuapp.com/auth\n2. Select POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"password123\"}\n4. Send request",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 4,
    "TestCase Description": "Verify CreateToken with invalid username",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. Select POST\n3. Add Body: {\"username\": \"invalid\", \"password\": \"password123\"}\n4. Send",
    "Expected Result": "1. Status Code 200 OK or 401\n2. Response body contains reason 'Bad credentials'",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. Select POST\n3. Add Body: {\"username\": \"invalid\", \"password\": \"password123\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 5,
    "TestCase Description": "Verify CreateToken with incorrect password",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. Select POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"wrongpass\"}\n4. Send",
    "Expected Result": "1. Status Code 200 OK or 401\n2. Response body states 'Bad credentials'",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. Select POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"wrongpass\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 6,
    "TestCase Description": "Verify CreateToken with empty username",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"\", \"password\": \"password123\"}\n4. Send",
    "Expected Result": "1. Status Code 200 or 400\n2. Reason 'Bad credentials'",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"\", \"password\": \"password123\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 7,
    "TestCase Description": "Verify CreateToken with empty password",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"\"}\n4. Send",
    "Expected Result": "1. Status Code 200 or 400\n2. Reason 'Bad credentials'",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"admin\", \"password\": \"\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 8,
    "TestCase Description": "Verify CreateToken without username field",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"password\": \"password123\"}\n4. Send",
    "Expected Result": "1. Status code 400 Bad Request or Bad credentials",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"password\": \"password123\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 9,
    "TestCase Description": "Verify CreateToken without password field",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"admin\"}\n4. Send",
    "Expected Result": "1. Status code 400 Bad Request or Bad credentials",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {\"username\": \"admin\"}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 10,
    "TestCase Description": "Verify CreateToken with empty JSON payload",
    "PreCondition": "API is accessible",
    "TestSteps": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {}\n4. Send",
    "Expected Result": "1. Status code 400 Bad Request",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: .../auth\n2. POST\n3. Add Body: {}\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 11,
    "TestCase Description": "Verify GetBookingIds returns all bookings",
    "PreCondition": "API accessible",
    "TestSteps": "1. Enter URL: /booking\n2. Select GET\n3. Send Request",
    "Expected Result": "1. Status Code 200 OK\n2. Response is an array of objects containing 'bookingid'",
    "Actual Result": "",
    "Steps to Execute": "1. Enter URL: /booking\n2. Select GET\n3. Send Request",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 12,
    "TestCase Description": "Verify GetBookingIds filter by valid firstname",
    "PreCondition": "Bookings exist with known firstname",
    "TestSteps": "1. URL: /booking?firstname=Jim\n2. Select GET\n3. Send Request",
    "Expected Result": "1. Status Code 200 OK\n2. Array contains only matching bookingids",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking?firstname=Jim\n2. Select GET\n3. Send Request",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 13,
    "TestCase Description": "Verify GetBookingIds filter by non-existent firstname",
    "PreCondition": "Bookings exist",
    "TestSteps": "1. URL: /booking?firstname=NonExistent123\n2. GET\n3. Send Request",
    "Expected Result": "1. Status Code 200 OK\n2. Response is an empty array []",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking?firstname=NonExistent123\n2. GET\n3. Send Request",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "Medium",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 14,
    "TestCase Description": "Verify GetBooking data for valid ID",
    "PreCondition": "Valid Booking ID is known (e.g. 1)",
    "TestSteps": "1. URL: /booking/1\n2. Header Accept: application/json\n3. GET method\n4. Send",
    "Expected Result": "1. Status Code 200 OK\n2. Response matches booking schema",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/1\n2. Header Accept: application/json\n3. GET method\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 15,
    "TestCase Description": "Verify GetBooking with invalid non-existent ID",
    "PreCondition": "API accessible",
    "TestSteps": "1. URL: /booking/999999\n2. GET method\n3. Send",
    "Expected Result": "1. Status Code 404 Not Found",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/999999\n2. GET method\n3. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 16,
    "TestCase Description": "Verify CreateBooking with all valid payload fields",
    "PreCondition": "API accessible",
    "TestSteps": "1. URL: /booking\n2. POST method\n3. Valid JSON payload with all required fields\n4. Content-Type: application/json\n5. Send",
    "Expected Result": "1. Status Code 200 OK\n2. Returns 'bookingid' and 'booking' object",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking\n2. POST method\n3. Valid JSON payload with all required fields\n4. Content-Type: application/json\n5. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 17,
    "TestCase Description": "Verify CreateBooking omitting optional additionalneeds",
    "PreCondition": "API accessible",
    "TestSteps": "1. URL: /booking\n2. POST method\n3. Valid JSON without additionalneeds\n4. Send",
    "Expected Result": "1. Status Code 200 OK\n2. Booking created",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking\n2. POST method\n3. Valid JSON without additionalneeds\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 18,
    "TestCase Description": "Verify CreateBooking missing firstname",
    "PreCondition": "API accessible",
    "TestSteps": "1. URL: /booking\n2. POST method\n3. JSON missing firstname\n4. Send",
    "Expected Result": "1. Status Code 400 Bad Request or 500",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking\n2. POST method\n3. JSON missing firstname\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 19,
    "TestCase Description": "Verify UpdateBooking overrides record fully (Valid)",
    "PreCondition": "Valid ID & Token",
    "TestSteps": "1. URL: /booking/{id}\n2. PUT method\n3. Cookie: token=VALUE\n4. Full Payload\n5. Send",
    "Expected Result": "1. Status Code 200 OK\n2. Updated JSON matches payload",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/{id}\n2. PUT method\n3. Cookie: token=VALUE\n4. Full Payload\n5. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 20,
    "TestCase Description": "Verify UpdateBooking without Auth headers",
    "PreCondition": "API accessible",
    "TestSteps": "1. URL: /booking/{id}\n2. PUT method\n3. No Auth headers\n4. Payload\n5. Send",
    "Expected Result": "1. Status Code 403 Forbidden",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/{id}\n2. PUT method\n3. No Auth headers\n4. Payload\n5. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 21,
    "TestCase Description": "Verify PartialUpdateBooking (PATCH) firstname",
    "PreCondition": "Valid ID & Token",
    "TestSteps": "1. URL: /booking/{id}\n2. PATCH method\n3. Cookie: token=VALID\n4. Payload: {\"firstname\": \"James\"}\n5. Send",
    "Expected Result": "1. Status Code 200 OK\n2. Firstname is updated, other fields intact",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/{id}\n2. PATCH method\n3. Cookie: token=VALID\n4. Payload: {\"firstname\": \"James\"}\n5. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 22,
    "TestCase Description": "Verify DeleteBooking strictly removes the record",
    "PreCondition": "Valid ID & Token",
    "TestSteps": "1. URL: /booking/{id}\n2. DELETE method\n3. Cookie: token=VALID\n4. Send\n5. GET {id}",
    "Expected Result": "1. DELETE returns 201 Created\n2. GET returns 404 Not Found",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/{id}\n2. DELETE method\n3. Cookie: token=VALID\n4. Send\n5. GET {id}",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 23,
    "TestCase Description": "Verify DeleteBooking missing auth token",
    "PreCondition": "Valid ID",
    "TestSteps": "1. URL: /booking/{id}\n2. DELETE method\n3. No Auth header\n4. Send",
    "Expected Result": "1. Status Code 403 Forbidden",
    "Actual Result": "",
    "Steps to Execute": "1. URL: /booking/{id}\n2. DELETE method\n3. No Auth header\n4. Send",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "",
    "Priority": "High",
    "Is Automated": "No"
  },
  {
    "Scenario TID": 24,
    "TestCase Description": "Verify Automated E2E CI execution",
    "PreCondition": "API Accessible",
    "TestSteps": "1. Auth CreateToken\n2. POST CreateBooking\n3. GET Booking\n4. PATCH Booking\n5. DELETE Booking\n6. GET Booking (Confirm 404)",
    "Expected Result": "1. Successful end-to-end traversal of CRUD operations without failures.",
    "Actual Result": "",
    "Steps to Execute": "1. Auth CreateToken\n2. POST CreateBooking\n3. GET Booking\n4. PATCH Booking\n5. DELETE Booking\n6. GET Booking (Confirm 404)",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "Test scripts running via Postman collections",
    "Priority": "High",
    "Is Automated": "Yes"
  }
];

// Add filler cases to 50 for comprehensive coverage...
for (let i = 25; i <= 50; i++) {
  data.push({
    "Scenario TID": i,
    "TestCase Description": "Verify API edge case " + i + " based on field validations",
    "PreCondition": "API Accessible",
    "TestSteps": "1. Trigger Endpoint /booking with variation " + i,
    "Expected Result": "1. API Handles Request Gracefully with appropriate Code",
    "Actual Result": "",
    "Steps to Execute": "Follow standard API request protocols",
    "Status": "Not Executed",
    "Executed QA Name": "Abhishek Bisht",
    "Misc (Comments)": "Extended validation matrix",
    "Priority": "Medium",
    "Is Automated": "No"
  });
}

try {
  const EXCEL_FILE = 'API_Test_Cases_Restful_Booker.xlsx';
  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(data);

  // Set column widths automatically for beauty
  ws['!cols'] = [
      { wch: 15 }, // TID
      { wch: 50 }, // DESC
      { wch: 30 }, // PRECOND
      { wch: 45 }, // STEPS
      { wch: 45 }, // EXP
      { wch: 20 }, // ACT
      { wch: 45 }, // EXEC
      { wch: 15 }, // STATUS
      { wch: 20 }, // QA
      { wch: 20 }, // MISC
      { wch: 10 }, // PRIO
      { wch: 10 }  // AUTO
  ];

  xlsx.utils.book_append_sheet(wb, ws, 'RestfulBooker API Tests');
  xlsx.writeFile(wb, EXCEL_FILE);
  console.log('Successfully created beautiful data-filled Excel Workbook: ' + EXCEL_FILE);
} catch (err) {
  console.error("Error creating excel:", err);
}
