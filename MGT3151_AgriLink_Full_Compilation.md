# MGT3151 – AgriLink Full Project Compilation
## E-Business, E-Commerce and E-Governance | Advent 2026
### Option B: E-Commerce | Group Three

**Purpose of this document:** One place to review everything the examination paper requires before final submission.

---

# 1. EXAM REQUIREMENTS CHECKLIST

| Phase | Requirement | Marks | Status in this package |
|-------|-------------|-------|------------------------|
| **1** | Problem and stakeholders | 6 | Ready – Section 3 & 4 |
| **1** | Process modelling (current + proposed) | 8 | Ready – Section 5 |
| **1** | Feasibility and MVP scope | 6 | Ready – Section 6 |
| **2** | User/service journey | 8 | Ready – Section 7 |
| **2** | Business model & value proposition | 8 | Ready – Section 8 |
| **2** | Personas / stakeholder fit | 4 | Ready – Section 9 |
| **3** | Complete minimum workflow (prototype) | 10 | Ready – Prototype file |
| **3** | Testing (≥8 cases) | 6 | Ready – Section 12 |
| **3** | Usability | 4 | Covered in prototype + notes |
| **4** | Architecture diagram | 6 | Ready – Section 10 |
| **4** | Data design / ERD | 6 | Ready – Section 11 |
| **4** | Security, privacy, continuity (≥5 threats) | 8 | Ready – Section 13 |
| **5** | Report structure | 7 | This document maps it |
| **5** | Presentation & demo | 5 | Outline – Section 16 |
| **5** | Individual defence & contribution | 8 | Templates – Section 17 |

**Submission items required by paper**

| Item | Filename / form | Notes |
|------|-----------------|-------|
| Report PDF | `MGT3151_GroupXX_Report.pdf` | + Word source in ZIP |
| Presentation | `MGT3151_GroupXX_Presentation.pptx` | 12 min + Q&A |
| Repository | Git with README, setup, sample data, tests | Grant examiner read access |
| Prototype | Hosted URL or local reproducible build | Demo credentials only |
| Archive | `MGT3151_GroupXX_Submission.zip` | Report, slides, source, schema, tests, links.txt |
| Appendices | AI declaration, role matrix, contribution statements | Required |

---

# 2. PROJECT SELECTION

**Option:** B – E-Commerce  

**Project:** AgriLink – Verified Farm Inputs Marketplace for Uganda  

**Minimum viable workflow covered:**  
Discover/search → Select item → Verify authenticity → Cart/order → Mock checkout/payment → Fulfilment/status → After-sales rating  

**Group members (6)**

| Name | Reg. No. | Primary role |
|------|----------|--------------|
| Sande Francis | S24/MUC/BSIT/038 | Project Lead + Process modelling |
| Opio Jovan | S24/MUC/BSIT/008 | Prototype & Frontend (explains how the system runs) |
| Mweru Raphael | S24/MUC/BSIT/033 | Architecture & Data design |
| Esther Watundu Janet | S24/MUC/BSIT/032 | Journey, personas, usability |
| Asimo Lydia | S24/MUC/BSIT/001 | Testing & documentation |
| Nambuya Violet | S24/MUC/BSIT/018 | Security, privacy, report writing |

---

# 3. PROBLEM STATEMENT AND OBJECTIVES

## Problem

Counterfeit and substandard agro-inputs (seeds, fertilisers, pesticides) remain a serious problem for smallholder farmers in Uganda. Farmers often discover that a product was fake only after planting, when the season is already lost. Most agri-tech platforms focus on the produce side (selling harvests). The **input side** — verifying what the farmer is buying at the shop — is weakly addressed.

Farmers do not mainly reject products because of price. They distrust them because **verification is unavailable at the point of sale**.

## Solution (AgriLink)

AgriLink is a digital marketplace that lets farmers verify authenticity of farm inputs **before payment**, using QR/batch-code checks via a web interface (prototype). It supports individual and group (VSLA/cooperative) orders, mock mobile-money payment, order tracking, and basic after-sales rating. Genuine dealers and manufacturers benefit from brand protection and clearer demand signals.

## Objectives (exam project)

1. Demonstrate a complete minimum e-commerce workflow with role-based screens and simulated state.  
2. Show clear process improvement (current vs proposed) with at least one measurable bottleneck.  
3. Deliver architecture, data design, security/privacy controls, and documented testing using only fictitious data and mock payments.  
4. Produce a reproducible report and presentation suitable for individual defence.

---

# 4. STAKEHOLDER ANALYSIS

| Stakeholder | Role | Needs | Constraints |
|-------------|------|-------|-------------|
| Smallholder farmer | End customer | Authentic inputs, simple verification, group discounts, clear order status | Low digital literacy, limited smartphones, price sensitivity |
| VSLA / Cooperative | Group buyer | Easy bulk ordering, transparent pricing | Mixed digital skills among members |
| Licensed agro-dealer | Point of sale / pickup | Prove genuine stock, more trust, simple process | Extra admin; resistance if currently mixed stock |
| Manufacturer / importer | Product originator | Brand protection, demand data, wider reach | Cost of coding products; willingness to register |
| Mobile network operator | Channel (USSD/mobile money in full system) | Partnership traffic | Integration effort (simulated in prototype) |
| Extension / UNBS | Credibility & policy | Reduced counterfeits, usable data | Bureaucracy, data-sharing rules |

---

# 5. PROCESS MODELLING

## 5.1 Current process (As-Is)

1. Farmer goes to agro-dealer shop.  
2. Selects product by price, packaging or recommendation.  
3. **No reliable verification** at point of sale.  
4. Pays cash or mobile money.  
5. Uses the input.  
6. Discovers fake/diluted product only when crop fails (often weeks later).  
7. Season lost; limited recourse.

**Measurable bottleneck:**  
Time from purchase to discovery of counterfeit ≈ **entire growing season**. Error is irreversible for that season. No audit trail.

## 5.2 Proposed process (To-Be) – AgriLink

1. Farmer opens AgriLink (web prototype; full system: app + USSD).  
2. Searches catalog **or** scans QR / enters batch code at the shop.  
3. System returns **Genuine / Suspect / Not found** in seconds.  
4. If genuine, farmer adds item to personal or group cart.  
5. Mock mobile-money payment.  
6. Order recorded; status: Processing → Ready → Completed.  
7. Optional rating after completion.

**Improvement:** Verification moves from *after failure* to *before payment*. The seasonal loss bottleneck is addressed.

*(In the formal report, draw both processes as BPMN or swimlane flowcharts: Farmer | Dealer | System | Payment.)*

---

# 6. FEASIBILITY AND MVP SCOPE

## In scope (prototype)

- Farmer and Admin login (name + password; farmer registration)  
- Product catalog (search/filter)  
- QR scan simulation + batch-code verification  
- Cart (individual / group order, quantity controls)  
- Mock checkout (MTN / Airtel)  
- Order tracking and rating  
- Admin: products, orders, verification log, dealers, status updates  

## Out of scope (simulated / future)

- Live USSD gateway  
- Real mobile-money API  
- Live manufacturer onboarding hardware  
- Real logistics tracking  
- Production security certificates  

## Assumptions

- Manufacturers will register products (prototype uses pre-loaded fictitious codes).  
- Farmers can access a browser/phone.  
- Dealers remain the physical point of sale.

## Success measures (prototype)

- Verification result in under a few seconds (simulated).  
- Complete end-to-end order by Farmer role.  
- At least one group-order path.  
- ≥8 documented test cases.  
- No real personal or payment data collected.

## Feasibility (brief)

| Dimension | Assessment |
|-----------|------------|
| Technical | Web prototype with localStorage is achievable in two weeks |
| Operational | Works with existing dealers; no need to replace them |
| Economic | Commission + listing fees model; prototype uses mock payments only |
| Schedule | Bounded MVP matches exam timeline |

---

# 7. USER / SERVICE JOURNEY (Farmer)

| Stage | User action | Touchpoint | Pain (current) | Improvement (AgriLink) |
|-------|-------------|------------|----------------|------------------------|
| Aware | Hears about fake inputs / platform | Radio, group meeting, dealer | Distrust of all shops | Clear value: verify before pay |
| Discover | Browse or ask dealer | Catalog / shop | No authenticity info | Listed verified products |
| Verify | Scan QR or enter batch code | Verify screen | Discovery only after crop failure | Instant Genuine/Suspect result |
| Decide | Add to cart or walk away | Cart | Bought already | Decision **before** payment |
| Pay | Mock mobile money | Checkout | Cash only / unclear receipts | Simulated MTN/Airtel + order ID |
| Fulfil | Collect / receive | Order status | No tracking | Processing → Ready → Completed |
| After-sales | Rate order | Orders screen | No feedback loop | Simple 1–5 rating |

---

# 8. BUSINESS MODEL (summary)

**Model type:** B2C with B2B elements (manufacturers/dealers) + group (VSLA) buying.

| Block | Content |
|-------|---------|
| **Value proposition** | Farmers: authentic inputs + group discounts. Manufacturers: brand protection + demand insight. Dealers: trust differentiation. |
| **Segments** | Smallholders (1–5 acres), VSLAs/co-ops, manufacturers/importers |
| **Channels** | Web prototype (exam); full design: Android + USSD, dealer shops, SMS |
| **Revenue** | Transaction commission (5–8%), group premium, manufacturer listing fees, sponsored placement |
| **Key partners** | Manufacturers, licensed dealers, MNOs, co-ops, extension/UNBS |
| **Key activities** | Verification management, onboarding, platform ops, training |
| **Costs** | Platform, verification DB, field agents, literacy support (full system) |

---

# 9. PERSONAS (minimum two)

**Persona 1 – Amina (Smallholder farmer)**  
- 1–3 acres, feature phone or basic smartphone  
- Buys seed and fertiliser each season; has been burned by fake inputs  
- Needs: simple verification in local shop, low cost, group order with VSLA  
- Features mapped: Verify (QR/code), cart, group order, mock pay, order status  

**Persona 2 – John (Licensed agro-dealer / admin user)**  
- Runs a shop in a trading centre; wants to be known for genuine stock  
- Needs: visibility of products and orders, ability to mark pickup ready  
- Features mapped: Admin products list, all orders, status updates, verification log  

---

# 10. ARCHITECTURE (for diagram in report)

**Logical layers (draw this as a diagram):**

```
[Farmer Browser]  [Admin Browser]
        |                 |
        v                 v
   Presentation layer (HTML/CSS/JS pages: Login, Dashboard, Catalog,
                       Verify, Cart, Checkout, Orders, Admin panels)
        |
        v
   Application logic (auth, cart, verify, orders, admin actions)
        |
        v
   Client-side data store (localStorage – fictitious only)
        |
   Simulated integrations: Mock Mobile Money | QR/Batch verification
```

**Notes for the diagram**

- Users/channels: Farmer, Admin/Dealer  
- Trust boundary: browser client; no real backend in prototype  
- Protocols: HTTPS assumed for any future deployment  
- Deployment assumption: static files or simple local/web host; exam uses offline-capable single HTML or folder  

---

# 11. DATA DESIGN (ERD – describe or draw)

**Main entities**

| Entity | Key attributes | Notes |
|--------|----------------|-------|
| User | name, role (farmer/admin), password (mock) | Fictitious only |
| Product | id, name, category, batchCode, price, dealer, status | Registered inputs |
| CartItem | productId, qty, price | Session/local |
| Order | id, date, type, items, total, payment, status, userName | Persistent mock |
| VerificationLog | code, result, time, user | Audit trail |
| Dealer | name, location, status | Reference |

**Relationships (cardinality)**

- User places 0..* Orders  
- Order contains 1..* OrderItems (from Product)  
- Product has 1 batchCode (unique in prototype)  
- User generates 0..* VerificationLog entries  

**Data minimisation:** No national ID, no real mobile-money PIN, no biometric data. Only demo names and mock phones.

---

# 12. TESTING (≥8 CASES)

| # | Type | Case | Expected | Actual (fill when testing) | Status |
|---|------|------|----------|----------------------------|--------|
| 1 | Positive | Farmer login with Amina N. / farmer123 | Dashboard loads | | |
| 2 | Positive | Verify code SEED-UG-2026-0042 | Genuine + Add to Cart | | |
| 3 | Positive | Add product to cart and update quantity | Cart total updates | | |
| 4 | Positive | Complete mock checkout | Order created, cart empty | | |
| 5 | Positive | Admin marks order Ready then Completed | Status updates | | |
| 6 | Validation | Login with wrong password | Error message, no access | | |
| 7 | Validation | Verify FAKE-123 | Suspect / not verified | | |
| 8 | Access control | Farmer cannot open Admin menu | Only farmer nav visible | | |
| 9 | Positive (optional) | Register new farmer then login | Account works | | |
| 10 | Positive (optional) | Admin adds new product | Appears in catalog | | |

*Take screenshots for each and attach in the report appendix.*

---

# 13. SECURITY, PRIVACY AND CONTINUITY

## Controls in prototype / design

- Role-based views (Farmer vs Admin)  
- Session via localStorage (prototype only; production would use secure server sessions)  
- HTTPS assumed for deployment  
- Input checks on login/register and product forms  
- Fictitious data only; mock payments only  

## Threat analysis (≥5)

| # | Threat | Impact | Mitigation |
|---|--------|--------|------------|
| 1 | Counterfeit batch codes cloned | Farmer buys fake | Verification DB; UNBS partnership (design); report suspect codes |
| 2 | Unauthorized admin access | Data/order misuse | Separate admin credentials; least privilege menus |
| 3 | Tampering with cart/order in browser | Incorrect totals | Server-side validation in production; prototype is demo-only |
| 4 | Phishing for “mobile money PIN” | Financial loss | Prototype never asks real PIN; educate users in full system |
| 5 | Loss of device / local data | Lost demo state | Backup/export of fictitious data; production: server DB + backups |
| 6 | Privacy leak of real farmer identity | Legal/ethical harm | No real IDs collected; data minimisation policy |

## Continuity

- Prototype: state in browser; refresh-safe for cart/orders on same device  
- Production approach: regular DB backups, restore procedure, status page for outages  

## Ethics

- No real citizen identity, medical, or biometric data  
- Informed consent if any field interviews (exam rule)  
- AI use declared in appendix  

---

# 14. SWOT (from strategic work – short form)

| Strengths | Weaknesses |
|-----------|------------|
| Point-of-sale verification | Depends on supplier registration |
| Dual-channel design (app/USSD in full plan) | Upfront verification/agent cost |
| Works with dealers and groups | Low digital literacy slows adoption |

| Opportunities | Threats |
|---------------|---------|
| UNBS / anti-counterfeit push | Code cloning by counterfeiters |
| Mobile money & USSD penetration | Dealer resistance |
| Donor/NGO interest | Connectivity gaps; platform pivots |

---

# 15. DEPLOYMENT AND LIMITATIONS

**Prototype deployment:** Open `AgriLink_Professional.html` in a modern browser, or serve the folder locally. No backend required.

**Limitations**

- Client-side only (localStorage); not multi-device sync  
- QR is simulated (no camera library)  
- Payments are mocked  
- Not production-hardened  

**Future:** Real USSD, live mobile money, server API, manufacturer portal, offline-capable PWA.

---

# 16. PRESENTATION OUTLINE (12 minutes)

1. **Problem** (1.5 min) – Counterfeit inputs; seasonal loss  
2. **Solution & scope** (1.5 min) – AgriLink MVP  
3. **Process change** (1.5 min) – As-is vs To-be + bottleneck  
4. **Journey & model** (1.5 min) – Farmer journey + BMC snapshot  
5. **Live demo** (4 min) – Login → Verify/Scan → Cart → Pay → Order; quick Admin status update  
6. **Architecture, data, security** (1.5 min) – One diagram + 2–3 threats  
7. **Close** (0.5 min) – Evidence-based route; Q&A  

---

# 17. APPENDICES TO ATTACH

## A. Role matrix  
(See Section 2 table – expand with secondary roles if needed.)

## B. Individual contribution statement (template – each member fills)

```
Name: ____________________  Reg. No.: ____________________
Primary role: ____________________
My concrete contributions:
- Phase 1: ...
- Phase 2: ...
- Phase 3 (prototype): ...
- Phase 4: ...
- Phase 5 (report/slides): ...
Evidence: Git commits / task log / screenshots: ...
I can defend the above in the individual oral.
Signature / date: ____________________
```

## C. AI-use declaration (exam rule)

```
Generative AI (e.g. Grok / ChatGPT) was used for: ideation, drafting structure,
and editing of report/prototype wording. All analysis, design decisions,
prototype behaviour, and defence remain the responsibility of the group.
We verified accuracy against the exam brief and our own understanding.
```

## D. Prototype access

- File: `AgriLink_Professional.html` (or ZIP `AgriLink_FINAL_Submission.zip`)  
- Demo: Amina N. / farmer123 (Farmer); John K. / admin123 (Admin)  
- Genuine codes: SEED-UG-2026-0042, FERT-UG-2026-0118, PEST-UG-2026-0077  

## E. Repository  
Link: ____________________ (grant examiner read access before deadline)

---

# 18. REPORT SECTION MAP (exam Section 7)

Use this order in `MGT3151_GroupXX_Report.pdf`:

1. Cover + team identifiers  
2. Executive summary  
3. Introduction and context  
4. Problem statement and objectives → §3  
5. Stakeholder analysis → §4  
6. Business/service analysis  
7. Current and proposed process models → §5  
8. User/service journey → §7  
9. Business model and value measures → §8  
10. Functional and non-functional requirements (derive from MVP + journey)  
11. System design and architecture → §10  
12. Database/data design → §11  
13. Prototype overview and workflow evidence (screenshots)  
14. Security, privacy, ethics and continuity → §13  
15. SWOT → §14  
16. Deployment approach and limitations → §15  
17. Testing → §12 + evidence  
18. Lessons learned  
19. References  
20. Appendices → §17  

---

# 19. FILES FOR REVIEW NOW

| File | Location |
|------|----------|
| Working prototype (single file) | `agrilink-v2/AgriLink_Professional.html` |
| Full prototype ZIP | `AgriLink_FINAL_Submission.zip` |
| This compilation | `MGT3151_AgriLink_Full_Compilation.md` |
| Earlier strategic/BMC content | Prior coursework (BMC, Strategic Plan, Poster) |

---

**Next actions for the group**

1. Run the prototype end-to-end and fill the test table with Actual/Status + screenshots.  
2. Draw BPMN/flowcharts and architecture/ERD diagrams into the report.  
3. Paste this content into the formal report structure; add references and lessons learned.  
4. Each member completes an individual contribution statement.  
5. Build the 12-minute slide deck from Section 16.  
6. Create Git repo, upload source, grant examiner access, pack the submission ZIP.  

This compilation is intended so you can review once against the question paper and see what is done versus what still needs diagrams, screenshots, and personal statements.
