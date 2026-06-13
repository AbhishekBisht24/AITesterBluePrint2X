# Test Case Document: Site Information Menu

## Overview
This document outlines the test cases for the "Site Information" menu in the iAsset application. The tests cover both positive and negative scenarios, focusing on data validation, navigation, and functional consistency.

---

## 1. Login Scenarios (Prerequisite)
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-LI-001** | Login | Positive - Successful Authentication | Login with valid username and password. | User is redirected to the Home page. |
| **TC-LI-002** | Navigation | Positive - Access Site Information | Navigate to the Site Information menu from the sidebar. | "Select Category" page is displayed with all categories (Scrap, Service Center, Site, Virtual data, Warehouse). |

---

## 2. Category Selection
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-CS-001** | Category | Selection - "Site" | Click on the "Site" button. | User navigates to the Site Overview grid page. |
| **TC-CS-002** | Category | Selection - Others | Verify navigation for Scrap, Warehouse, etc. | Respective category overview pages should load correctly. |

---

## 3. Site Information Grid (Overview Page)
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-GR-001** | Grid | Positive - Search Filters | Apply valid search filters (Site ID, Site Name). | Grid displays only matching records. |
| **TC-GR-002** | Grid | Negative - Invalid Search | Search with non-existent Site ID. | "No records found" message is displayed. |
| **TC-GR-003** | Pagination | Positive - Next/Previous | Click Next/Previous page buttons. | Data for the respective page loads correctly. |
| **TC-GR-004** | Sorting | Positive - Column Sort | Click on column headers (e.g., Site ID) for ASC/DESC sort. | Data is sorted accordingly. |
| **TC-GR-005** | Export | Positive - Export to Excel | Click Export button and verify download. | File (typically .xlsx or .xls) is downloaded with correct data. |
| **TC-GR-006** | Import | Positive - Import File | Click Import button and upload valid site data file. | Data is imported and grid updates or shows success log. |
| **TC-GR-007** | Import | Negative - Invalid File Format | Try to import a .png or corrupted file. | System shows appropriate error message and rejects the file. |

---

## 4. Add/Edit Site Form (Tabs)
The following test cases apply to both "Add Site" and "Edit Site" modes.

### 4.1 Site Details Tab
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-SD-001** | Site Details | Positive - Valid Data Entry | Fill all mandatory fields with valid data and click Save. | Site is saved successfully and a notification appears. |
| **TC-SD-002** | Site Details | Negative - Mandatory Fields | Leave mandatory fields (e.g., Site ID, Site Name) blank and click Save. | System highlights missing fields with red validation messages. |
| **TC-SD-003** | Site Details | Negative - Invalid Coordinates | Enter invalid Latitude (>90) or Longitude (>180). | System shows validation error for coordinate range. |
| **TC-SD-004** | Site Details | Positive - Metadata "+" Button | Click the "+" button next to a dropdown (e.g., Power Vendor). | A popup appears to add a new metadata entity. |

### 4.2 User Details Tab
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-UD-001** | User Details | Positive - View User Contacts | Switch to User Details tab and check assigned users. | Grid shows users associated with the site. |
| **TC-UD-002** | User Details | Positive - Add/Assign User | Click 'Add' or 'Select' user button (if available). | User is successfully linked to the site. |

### 4.3 Operator Details Tab
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-OD-001** | Operator Details | Positive - Add Operator Info | Fill operator details (Name, Opco ID, etc.). | Details are saved correctly under the site. |
| **TC-OD-002** | Operator Details | Negative - Multi-Operator Validation | Enter overlapping operator IDs if restricted. | System shows conflict error message. |

### 4.4 Asset Details Tab
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-AD-001** | Asset Details | Positive - View Site Assets | View lists of assets (DG, Aircon, etc.). | Correct asset information is displayed. |
| **TC-AD-002** | Asset Details | Positive - Link Asset | Add a new asset ID to the site. | Asset is successfully linked. |

### 4.5 Images & Files Tab
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-IF-001** | Images/Files | Positive - Upload File | Upload a valid PDF/Image under specific documentation. | File is uploaded and visible in the list. |
| **TC-IF-002** | Images/Files | Positive - Download File | Click on an uploaded file to download. | File download starts successfully. |
| **TC-IF-003** | Images/Files | Negative - File Size Limit | Upload a very large file (>10MB or site limit). | System shows "File size exceeds limit" message. |

---

## 5. Site History
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-SH-001** | Site History | Positive - Check Audit Logs | View history tab for any existing site. | Grid shows a log of changes (Who, When, What changed). |

---

## 6. Global Buttons
| Test Case ID | Feature | Scenario | Description | Expected Results |
| :--- | :--- | :--- | :--- | :--- |
| **TC-GL-001** | Global | Positive - Save Functionality | Enter all valid data across tabs and Save. | Successful redirection back to the Overview grid. |
| **TC-GL-002** | Global | Positive - Cancel/Back | Click Cancel button after making changes. | User is prompted for unsaved changes OR redirected back without saving. |
