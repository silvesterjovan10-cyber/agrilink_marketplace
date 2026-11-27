# Test Evidence – AgriLink Marketplace (MGT3151 Group 12)

**Live Application URL:** https://github.io  
**Test Environment:** Windows 11 / Google Chrome & Microsoft Edge  
**Test Date:** November 2026  

---

## 1. Functional Test Cases

| Test ID | Feature Tested | Test Input / Action | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Farmer Authentication | Sign in using valid Farmer credentials (`Farmer1`) | Redirects to Farmer Dashboard showing order/verification counters | Redirected to Farmer Dashboard successfully | **PASS** |
| **TC-02** | Admin / Dealer Sign-In | Switch to Admin login and sign in with valid Admin credentials (`Admin1`) | Opens Admin Dashboard with product catalogue, orders, and logs | Admin Dashboard loaded with all management tabs | **PASS** |
| **TC-03** | Genuine Product Verification | Enter valid batch code `SEED-UG-2026-0042` in **Verify Product** | Displays green **"Genuine"** confirmation and allows adding to cart | Green genuine badge displayed; item enabled for cart | **PASS** |
| **TC-04** | Counterfeit / Unknown Code Detection | Enter invalid batch codes `FAKE-123` and `UNKNOWN-999` | Flags product as Suspect / Not Found and warns farmer not to buy | Warning alert displayed; logged in Admin Verification Log | **PASS** |
| **TC-05** | Category Filtering | Filter **Browse Verified Inputs** by `Seeds`, `Fertiliser`, and `Pesticide` | Displays only registered products matching the selected category | Products filtered accurately by category | **PASS** |
| **TC-06** | Individual vs. VSLA Group Cart | Select `Group / VSLA Bulk Order`, enter VSLA name, and add items | Updates cart total in UGX and attaches VSLA group name to checkout | Total calculated accurately; VSLA name carried to checkout | **PASS** |
| **TC-07** | Mock Mobile Money Checkout | Select `MTN Mobile Money` or `Airtel Money`, enter mock number `0772000111`, confirm | Generates unique Order ID, records mock payment, sets status to `Processing` | Order confirmation screen shown with Order ID and status | **PASS** |
| **TC-08** | Admin Catalogue & Status Update | Add a new product with a new batch code and update an order status | New product becomes verifiable; order progresses (`Processing` → `Ready` → `Completed`) | New batch code verified immediately; order status updated | **PASS** |

---

## 2. How to Reproduce Verification Tests
1. Open the live site: https://github.io
2. Log in with the demo Farmer account listed in `README.md`.
3. Navigate to **Verify Product**, test `SEED-UG-2026-0042` (valid) and `FAKE-123` (invalid), then complete a mock checkout to verify end-to-end persistence.
