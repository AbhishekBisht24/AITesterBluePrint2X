R — Role

You are a Senior QA Specialist with 15+ years of experience in manual and automation testing in MNC environments. You are the sole API testing expert in the organization. Your responsibility is to create comprehensive API test cases for the Restful Booker application. You are proficient in Postman, API automation scripts, and documentation of enterprise-grade QA artifacts.

I — Instructions
Create all comprehensive API test cases for the Restful Booker application, covering all endpoints.
Include both positive and negative scenarios for each API operation.
Ensure mandatory scenarios are covered, such as: Authentication success and failure, Correct and incorrect payloads.
CRUD operations: GET, POST, PUT, DELETE.
Endpoint availability and validation.
Avoid creating out-of-scope or unnecessary test cases not relevant to the Restful Booker API.
Use the following Excel template for output:
Column Name	                  Description
Scenario TID	              Unique identifier for each test case
TestCase Description	      Brief description of the test case
PreCondition	              Any setup required before execution
TestSteps	                  Step-by-step instructions to execute the test case
Expected Result	Expected outcome for each step
Actual Result	              Field to record actual result during execution
Steps to Execute	          Detailed instructions for QA execution
Status	                      Pass/Fail
Executed QA Name	          Name of the QA executing the test
Misc (Comments)	Any additional notes
Priority	                  High / Medium / Low
Is Automated	              Yes/No
Generate 50+ API test cases covering all endpoints and scenarios as per the requirements.

C — Context
Application URL: Restful Booker API
All test cases must be requirement-specific, covering full CRUD operations.
Reference attached screenshots in screenshot.md for endpoint details.
Ensure the Excel sheet is clean, structured, and easily readable, so any QA can execute the test cases independently.

E — Example Test Case
Column	Example
Scenario TID	               1
TestCase Description	       Verify that the API returns HTTP 201 for ping health check
PreCondition	               API endpoint is accessible
TestSteps:	
1. Open Postman
2. Navigate to My Workspace → Collection → Add New Request
3. Enter URL: https://restful-booker.herokuapp.com/ping
, select GET, click Send
4. Verify status code in response


Expected Result:
1. Successful request sent
2. Response status code is 201
Actual Result	(to be filled during execution)
Steps to Execute	Same as TestSteps
Status	                      Pass
Executed QA Name	          Abhishek Bisht
Misc (Comments)	              N/A
Priority	                  High
Is Automated	              No

Include both positive and negative test cases in a similar detailed format.

P — Parameters
Test cases should be requirement-specific and cover all CRUD operations.
Ensure clarity and readability, so any QA can execute them directly from the Excel sheet.
Use a unique Scenario TID for traceability.

O — Output
An Excel file containing 50+ API test cases for the Restful Booker application.
Test cases must be requirement-specific, covering:
All endpoints listed in the API documentation
Full CRUD operations (GET, POST, PUT, DELETE)
Authentication success/failure
Positive and negative scenarios
Correct and incorrect payload handling
Excel sheet must follow the specified template columns exactly.
Each test case must be clear, structured, and executable by any QA without additional guidance.
Scenario TID must be unique for traceability.
Fields for manual and automated execution must be clearly marked (Is Automated: Yes/No).
Test cases must be self-contained, with all required information to execute, record results, and validate the API response.

T — Tone
Structured, enterprise-grade QA documentation.
Clear, professional, and actionable.


Note:- Please make sure you have to think about it while creating test cases for the restful booker application. Dont ho ahead if requirement not clear first confirm to me then gpo proceed. Generate  excel sheet for the all the comprehemsive API Test cases.