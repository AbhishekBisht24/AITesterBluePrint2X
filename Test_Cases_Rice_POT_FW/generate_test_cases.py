import pandas as pd

def create_test_cases():
    qa_name = "Abhishek Bisht"
    
    test_cases = []
    
    def add_tc(tid, desc, precond, steps, exp, prio, automated="No"):
        # Auto-formatting steps
        steps_formatted = "\n".join([f"{i+1}. {s}" for i, s in enumerate(steps)])
        exp_formatted = "\n".join([f"{i+1}. {s}" for i, s in enumerate(exp)])
        
        tc = {
            "Scenario TID": str(tid),
            "TestCase Description": desc,
            "PreCondition": precond,
            "TestSteps": steps_formatted,
            "Expected Result": exp_formatted,
            "Actual Result": "",
            "Steps to Execute": steps_formatted,
            "Status": "Not Executed",
            "Executed QA Name": qa_name,
            "Misc (Comments)": "",
            "Priority": prio,
            "Is Automated": automated
        }
        test_cases.append(tc)

    tid = 1

    # --- Ping - HealthCheck ---
    add_tc(tid, "Verify that the API returns HTTP 201 for ping health check (Positive)", "API endpoint is accessible", 
           ["Open Postman", "Navigate to Add New Request", "Enter URL: https://restful-booker.herokuapp.com/ping, select GET, click Send", "Verify status code in response"], 
           ["Successful request sent", "Response status code is 201"], "High")
    tid += 1
    add_tc(tid, "Verify ping endpoint with incorrect HTTP method (POST)", "API endpoint is accessible", 
           ["Enter URL: https://restful-booker.herokuapp.com/ping", "Select POST method", "Click Send"], 
           ["Successful request sent", "Response status code is 404 or 405 Method Not Allowed"], "Low")
    tid += 1

    # --- Auth - CreateToken ---
    add_tc(tid, "Verify CreateToken with valid standard credentials (admin/password123)", "API is accessible", 
           ["Enter URL: .../auth", "Select POST", "Add Body: {\"username\": \"admin\", \"password\": \"password123\"}", "Send request"], 
           ["Status Code 200 OK", "Response body contains 'token' string"], "High")
    tid += 1
    add_tc(tid, "Verify CreateToken with incorrect username", "API is accessible", 
           ["Enter URL: .../auth", "Select POST", "Add Body: {\"username\": \"invalid_user\", \"password\": \"password123\"}", "Send"], 
           ["Status Code 200 OK or 401", "Response body contains reason 'Bad credentials'"], "High")
    tid += 1
    add_tc(tid, "Verify CreateToken with incorrect password", "API is accessible", 
           ["Enter URL: .../auth", "Select POST", "Add Body: {\"username\": \"admin\", \"password\": \"wrongpass\"}", "Send"], 
           ["Status Code 200 OK (API spec specifics) or 401", "Response body states 'Bad credentials'"], "High")
    tid += 1
    add_tc(tid, "Verify CreateToken with empty username", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Add Body: {\"username\": \"\", \"password\": \"password123\"}", "Send"], 
           ["Status Code 200 or 400", "Reason 'Bad credentials'"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateToken with empty password", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Add Body: {\"username\": \"admin\", \"password\": \"\"}", "Send"], 
           ["Status Code 200 or 400", "Reason 'Bad credentials'"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateToken with missing username field in payload", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Add Body: {\"password\": \"password123\"}", "Send"], 
           ["Status code 400 Bad Request or Bad credentials"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateToken with missing password field in payload", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Add Body: {\"username\": \"admin\"}", "Send"], 
           ["Status code 400 Bad Request or Bad credentials"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateToken with empty JSON payload", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Add Body: {}", "Send"], 
           ["Status code 400 Bad Request or Bad credentials"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateToken with incorrect content-type header", "API is accessible", 
           ["Enter URL: .../auth", "POST", "Set Header Content-Type to text/plain", "Add valid auth body", "Send"], 
           ["Status code 400 or 415 Unsupported Media Type"], "Low")
    tid += 1
    add_tc(tid, "Verify CreateToken with invalid HTTP method (GET)", "API is accessible", 
           ["Enter URL: .../auth", "Set method to GET", "Send Request"], 
           ["Status Code 404/405"], "Low")
    tid += 1

    # --- Booking - GetBookingIds ---
    add_tc(tid, "Verify GetBookingIds returns all bookings when no filters applied", "API accessible, Bookings exist", 
           ["URL: .../booking", "Select GET", "Send Request"], 
           ["Status Code 200 OK", "Response is an array of objects containing 'bookingid'"], "High")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter by valid firstname", "Bookings exist with known firstname (e.g., 'Jim')", 
           ["URL: .../booking?firstname=Jim", "Select GET", "Send Request"], 
           ["Status Code 200 OK", "Array contains only bookingids matching the firstname"], "High")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter by matching firstname and lastname", "Bookings exist", 
           ["URL: .../booking?firstname=Jim&lastname=Brown", "GET", "Send Request"], 
           ["Status Code 200 OK", "Array contains specific matches"], "Medium")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter by non-existent firstname", "Bookings exist", 
           ["URL: .../booking?firstname=NonExistent123", "GET", "Send Request"], 
           ["Status Code 200 OK", "Response is an empty array []"], "Medium")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter by valid checkin date", "Bookings exist", 
           ["URL: .../booking?checkin=2018-01-01", "GET", "Send Request"], 
           ["Status Code 200 OK", "Returned bookingids have checkin dates >= 2018-01-01"], "High")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter by valid checkout date", "Bookings exist", 
           ["URL: .../booking?checkout=2019-01-01", "GET", "Send Request"], 
           ["Status Code 200 OK", "Returned bookingids have checkout dates <= 2019-01-01"], "High")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter with invalid date format", "Bookings exist", 
           ["URL: .../booking?checkin=01-01-2018", "GET", "Send Request"], 
           ["Status Code 400 Bad Request or ignored filter (defaulting to all) depending on API spec"], "Low")
    tid += 1
    add_tc(tid, "Verify GetBookingIds filter with checkin date > checkout date", "Bookings exist", 
           ["URL: .../booking?checkin=2024-01-01&checkout=2023-01-01", "GET", "Send Request"], 
           ["Status Code 400 Bad Request or empty array []"], "Medium")
    tid += 1

    # --- Booking - GetBooking ---
    add_tc(tid, "Verify GetBooking fetches correct booking details for valid ID", "Valid Booking ID is known (e.g., ID=1)", 
           ["URL: .../booking/1", "Set Header Accept parameter to application/json", "GET method", "Send"], 
           ["Status Code 200 OK", "Response matches booking schema: firstname, lastname, totalprice, depositpaid, bookingdates"], "High")
    tid += 1
    add_tc(tid, "Verify GetBooking fetch XML response", "Valid Booking ID is known", 
           ["URL: .../booking/1", "Set Accept header to application/xml", "GET method", "Send"], 
           ["Status Code 200 OK", "Response body is in XML format rather than JSON"], "Medium")
    tid += 1
    add_tc(tid, "Verify GetBooking with invalid non-existent numeric ID", "API accessible", 
           ["URL: .../booking/999999", "GET method", "Send"], 
           ["Status Code 404 Not Found", "Response indicates resource not found"], "High")
    tid += 1
    add_tc(tid, "Verify GetBooking with string ID instead of numeric", "API accessible", 
           ["URL: .../booking/abcde", "GET method", "Send"], 
           ["Status Code 404 Not Found or 400 Bad Request"], "Medium")
    tid += 1
    add_tc(tid, "Verify GetBooking with missing ID path parameter", "API accessible", 
           ["URL: .../booking/", "GET method", "Send"], 
           ["Same as GetBookingIds (Status 200 Array)"], "Low")
    tid += 1

    # --- Booking - CreateBooking ---
    add_tc(tid, "Verify CreateBooking with all valid payload fields", "API accessible", 
           ["URL: .../booking", "POST method", "Add valid JSON body with firstname, lastname, totalprice, depositpaid, bookingdates, additionalneeds", "Set Content-Type: application/json", "Send"], 
           ["Status Code 200 OK", "Response returns 'bookingid' and the 'booking' object matching the submitted payload"], "High")
    tid += 1
    add_tc(tid, "Verify CreateBooking with an XML payload", "API accessible", 
           ["URL: .../booking", "POST method", "Set Content-Type: text/xml", "Set Accept: application/xml", "Add standard valid XML payload", "Send"], 
           ["Status Code 200 OK", "Response contains XML structured bookingid and booking details"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateBooking omitting the optional additionalneeds field", "API accessible", 
           ["URL: .../booking", "POST method", "Exclude 'additionalneeds' from valid JSON payload", "Send"], 
           ["Status Code 200 OK", "Booking created successfully"], "High")
    tid += 1
    add_tc(tid, "Verify CreateBooking missing mandatory 'firstname' field", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload missing 'firstname'", "Send"], 
           ["Status Code 400 Bad Request", "Booking is not created or 500 depending on exact implementation details"], "High")
    tid += 1
    add_tc(tid, "Verify CreateBooking missing 'bookingdates' object entirely", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload missing 'bookingdates'", "Send"], 
           ["Status Code 400 Bad Request or 500 Server Error"], "High")
    tid += 1
    add_tc(tid, "Verify CreateBooking missing 'checkin' inside bookingdates", "API accessible", 
           ["URL: .../booking", "POST method", "JSON missing bookingdates.checkin", "Send"], 
           ["Status Code 400 Bad Request or 500 Server Error"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateBooking where totalprice is a negative number", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload totalprice=-500", "Send"], 
           ["Status Code 400 Bad Request (Ideal) or handled by API constraints"], "Low")
    tid += 1
    add_tc(tid, "Verify CreateBooking where totalprice is a string instead of numeric", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload totalprice='111'", "Send"], 
           ["Status code 400 Bad Request (Type checking constraints) or accepted if dynamically casted"], "Low")
    tid += 1
    add_tc(tid, "Verify CreateBooking where depositpaid is numeric instead of boolean", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload depositpaid=1", "Send"], 
           ["Status code 400 Bad Request or cast evaluated to true/false"], "Low")
    tid += 1
    add_tc(tid, "Verify CreateBooking where checkin date is after checkout date", "API accessible", 
           ["URL: .../booking", "POST method", "JSON payload checkin=2024-01-05 and checkout=2024-01-01", "Send"], 
           ["Status Code 400 Bad Request or Business Logic Error"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateBooking with empty JSON Object {}", "API accessible", 
           ["URL: .../booking", "POST method", "Body: {}", "Send"], 
           ["Status Code 400 Bad Request or 500 Error"], "Medium")
    tid += 1
    add_tc(tid, "Verify CreateBooking with malformed JSON structure", "API accessible", 
           ["URL: .../booking", "POST method", "Body text with missing commas or brackets", "Send"], 
           ["Status Code 400 Bad Request"], "Medium")
    tid += 1

    # --- Booking - UpdateBooking ---
    add_tc(tid, "Verify UpdateBooking overrides record fully with valid token and payload", "Existing Booking ID exists. Valid auth token generated.", 
           ["URL: .../booking/{id}", "PUT method", "Header: Cookie=token=<valid_token>", "Add valid complete JSON booking payload", "Send"], 
           ["Status Code 200 OK", "Returned booking info matches the updated payload completely"], "High")
    tid += 1
    add_tc(tid, "Verify UpdateBooking overrides record fully using Basic Auth header", "Existing Booking ID exists.", 
           ["URL: .../booking/{id}", "PUT method", "Header: Authorization=Basic YWRtaW46cGFzc3dvcmQxMjM=", "Add valid payload", "Send"], 
           ["Status Code 200 OK", "Returned booking info updated"], "High")
    tid += 1
    add_tc(tid, "Verify UpdateBooking without Auth token", "Existing Booking ID exists.", 
           ["URL: .../booking/{id}", "PUT method", "Remove Cookie/Auth Headers", "Add valid payload", "Send"], 
           ["Status Code 403 Forbidden"], "High")
    tid += 1
    add_tc(tid, "Verify UpdateBooking with an invalid/expired Auth token", "Existing Booking ID exists.", 
           ["URL: .../booking/{id}", "PUT method", "Header: Cookie=token=123ABC_Invalid", "Add valid payload", "Send"], 
           ["Status Code 403 Forbidden"], "High")
    tid += 1
    add_tc(tid, "Verify UpdateBooking on non-existent Booking ID", "Valid Auth Token available.", 
           ["URL: .../booking/999999", "PUT method", "Provide Auth cookie", "Add valid complete payload", "Send"], 
           ["Status Code 404 Method Not Allowed or 405/404"], "High")
    tid += 1
    add_tc(tid, "Verify UpdateBooking payload completely replaces old payload, removing unmodified optional fields", "Valid Auth, Existing ID with 'additionalneeds' field.", 
           ["URL: .../booking/{id}", "PUT method", "Provide Auth", "Add valid payload without 'additionalneeds'", "Send"], 
           ["Status Code 200 OK", "Returned booking no longer contains the 'additionalneeds' key (or value null)"], "Medium")
    tid += 1
    add_tc(tid, "Verify UpdateBooking fails if a mandatory field is missing in payload", "Valid Auth, Existing ID.", 
           ["URL: .../booking/{id}", "PUT method", "Provide Auth", "Add payload omitting 'firstname'", "Send"], 
           ["Status Code 400 Bad Request"], "Medium")
    tid += 1

    # --- Booking - PartialUpdateBooking ---
    add_tc(tid, "Verify PartialUpdateBooking successfully updates single field (firstname)", "Valid Token, Existing Booking.", 
           ["URL: .../booking/{id}", "PATCH method", "Header: Cookie=token=<valid_token>", "Payload: {\"firstname\": \"James\"}", "Send"], 
           ["Status Code 200 OK", "Response returns booking with updated 'firstname' while other fields remain original"], "High")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking successfully updates multiple fields (firstname, totalprice)", "Valid Token, Existing Booking.", 
           ["URL: .../booking/{id}", "PATCH method", "Provide auth cookie", "Payload: {\"firstname\": \"James\", \"totalprice\": 900}", "Send"], 
           ["Status Code 200 OK", "Only specified fields updated"], "Medium")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking updating nested fields (checkin inside bookingdates)", "Valid Token, Existing Booking.", 
           ["URL: .../booking/{id}", "PATCH method", "Provide auth cookie", "Payload: {\"bookingdates\": {\"checkin\": \"2024-06-01\"}}", "Send"], 
           ["Status Code 200 OK", "Checkin updated, Checkout remains intact depending on implementation mapping"], "Medium")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking without auth token", "Existing ID.", 
           ["URL: .../booking/{id}", "PATCH method", "No Auth header", "Valid patch payload", "Send"], 
           ["Status Code 403 Forbidden"], "High")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking with invalid token", "Existing ID.", 
           ["URL: .../booking/{id}", "PATCH method", "Header: Cookie=token=abcabc", "Valid patch payload", "Send"], 
           ["Status Code 403 Forbidden"], "High")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking on non-existent ID", "Valid Token.", 
           ["URL: .../booking/999999", "PATCH method", "Provide Auth cookie", "Valid patch payload", "Send"], 
           ["Status Code 404 or 405 Not Found/Method Not Allowed"], "Medium")
    tid += 1
    add_tc(tid, "Verify PartialUpdateBooking with incorrect payload data types", "Valid Token, Existing Booking", 
           ["URL: .../booking/{id}", "PATCH method", "Provide Auth cookie", "Payload: {\"totalprice\": \"invalidPrice\"}", "Send"], 
           ["Status Code 400 Bad Request or silently discarded"], "Low")
    tid += 1

    # --- Booking - DeleteBooking ---
    add_tc(tid, "Verify DeleteBooking completely removes a record", "Valid Token, Existing Booking.", 
           ["URL: .../booking/{id}", "DELETE method", "Header: Cookie=token=<valid_token>", "Send Request", "Perform GET Request for {id} to ensure deletion"], 
           ["DELETE request returns 201 Created", "Subsequent GET request returns 404 Not Found"], "High")
    tid += 1
    add_tc(tid, "Verify DeleteBooking with Basic Auth alternative", "Existing Booking.", 
           ["URL: .../booking/{id}", "DELETE method", "Header: Authorization=Basic YWRtaW46cGFzc3dvcmQxMjM=", "Send Request"], 
           ["Status Code 201 Created", "Booking deleted"], "High")
    tid += 1
    add_tc(tid, "Verify DeleteBooking without Auth token", "Existing Booking ID.", 
           ["URL: .../booking/{id}", "DELETE method", "Remove Auth Headers", "Send Request"], 
           ["Status Code 403 Forbidden", "Booking is not deleted and accessible via GET"], "High")
    tid += 1
    add_tc(tid, "Verify DeleteBooking with Invalid Auth token", "Existing Booking ID.", 
           ["URL: .../booking/{id}", "DELETE method", "Header Cookie=token=ABC", "Send Request"], 
           ["Status Code 403 Forbidden"], "High")
    tid += 1
    add_tc(tid, "Verify DeleteBooking for already deleted or non-existent ID", "Valid Token.", 
           ["URL: .../booking/999999", "DELETE method", "Provide Auth Header", "Send Request"], 
           ["Status Code 405 Method Not Allowed"], "Medium")
    tid += 1
    
    # --- Integration Flows ---
    add_tc(tid, "Verify full end-to-end CRUD Lifecycle (Create -> Get -> Patch -> Delete -> Get)", "API Accessible", 
           ["CreateToken to obtain token", "POST CreateBooking to generate ID", "GET GetBooking by ID to verify attributes", "PATCH PartialUpdateBooking to modify name", "GET GetBooking by ID to verify new name applied", "DELETE DeleteBooking by ID", "GET GetBooking by ID to confirm 404"], 
           ["Token Issued", "Create Returns 200", "Get Returns object correctly", "Patch returns 200", "Delete returns 201", "Final Get returns 404"], "High", automated="Yes")
    tid += 1
    
    # Export to Excel
    df = pd.DataFrame(test_cases)
    output_path = r"c:/Users/abhishek.bisht/Desktop/AI Hackthon Use Case/AITesterBluePrint2X/Test_Cases_Rice_POT_FW/API_Test_Cases_Restful_Booker.xlsx"
    df.to_excel(output_path, index=False)
    print("Successfully generated:", output_path)

if __name__ == "__main__":
    create_test_cases()
