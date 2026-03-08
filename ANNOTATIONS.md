# MIRA - Annotated Wireframes & Project Documentation

This document provides the required annotations for the wireframe designs of the MIRA Portfolio Intelligence platform.

## 1. Global Navigation & Sidebar (navigation.svg)
**Purpose:** Centralized navigation for switching between high-level views and accessing persistent tools.

- **Logo (MIRA):** Uses the "Mirror M" concept. Represents clarity and intelligence. 
- **Searches Tools:** Provides quick access to recommended search queries and the search history.
- **HITL Review Button:** Quick access to the Human-in-the-Loop queue for resolving AI extraction issues.
- **System Admin:** Entry point for infrastructure and system health monitoring.
- **User Profile:** Displays current user context (Analyst) and global title.

## 2. Dashboard Screen (wireframe dashboard.svg)
**Purpose:** Overview of key performance indicators and personalized monitors.

- **Grid Widgets:** Placeholders for high-level stats (occupancy, compliance, efficiency).
- **Add Customer Monitor:** Large action button to create new tracking configurations.
- **Tracking Configuration Panel:** Allows filtering by Property, Lease, HVAC, and Date to define a specific monitoring view.

## 3. Search Screen (wireframe search.svg)
**Purpose:** Primary interface for querying the document repository.

- **Search Bar:** Large, centered input field for natural language queries.
- **Upload Button:** Primary action for ingesting new documents into the system.
- **Result Cards:** Display document title, confidence score, snippet preview, and key metadata (Property, Type).

## 4. Document Viewer & Summary (document viewer.svg)
**Purpose:** Detailed analysis and original source viewing for a specific document.

- **Tab Toggle:** Switches between the "Analysis Summary" (extracted insights) and "PDF Viewer" (original source).
- **Analysis Summary Panel:** Categorized insights (e.g., HVAC Responsibility, Structural Repairs) with system-generated summaries.
- **Metadata Panel:** Structured view of all extracted document properties (Tenant, Date, etc.).
- **Related Sources:** List of linked documents (Amendments, original leases) to provide full context.

## 5. HITL Review Screen (hitl review.svg - Proposed)
**Purpose:** Human verification of low-confidence AI extractions.

- **Review Queue:** Sidebar list of items requiring manual attention, sorted by priority/confidence.
- **Flagged Issue Card:** Explains why the model flagged the item (e.g., "Potential decimal error").
- **Correction Inputs:** Displays the system-extracted value and provides an editable field for human correction.
- **Context Panel:** Shows the exact snippet from the document where the value was found, ensuring the reviewer doesn't need to leave the screen.

## 6. System Admin Screen (system admin.svg)
**Purpose:** Infrastructure monitoring for system administrators.

- **System Health Header:** Operational status and primary infrastructure metrics.
- **Stats Grid:** Real-time data on model efficiency, satisfaction, and latency.
- **Audit Log:** Tabular view of recent system actions and ingestion status.
- **Security Protocol:** Status of WAF and API protection layers.

---

## Non-Interactive Prototype Note
The `wireframe_model` project serves as the non-interactive prototype. It implements these wireframes as React components using a consistent "high-contrast wireframe" aesthetic (black borders, shadow offsets, and monospace fonts) to represent the design phase before the final high-fidelity implementation in `model_A_viewer`.
