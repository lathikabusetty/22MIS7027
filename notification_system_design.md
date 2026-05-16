
# Stage 1 — Notification System Design

 

## Overview

 

The Campus Notifications application serves students with real-time updates across three categories: **Placements**, **Results**, and **Events**. With a growing volume of incoming notifications, users lose track of what matters most. This document explains the design and implementation of a **Priority Inbox** that always surfaces the top 10 most important unread notifications first.

 

---

 

## Problem Statement

 

Users receive a continuous stream of notifications of varying importance. Without a priority mechanism, recent but low-importance notifications (e.g., a farewell event) can push critical ones (e.g., a placement drive) out of view. The system must automatically rank notifications so that the most actionable ones are always visible at the top.

 

---

 

## Priority Algorithm

 

Priority is determined by a **two-factor scoring model**:

 

### 1. Type Weight

 

Each notification type is assigned a static weight reflecting its importance to students:

 

| Notification Type | Weight |

|-------------------|--------|

| Placement         | 3 (highest) |

| Result            | 2      |

| Event             | 1 (lowest)  |

 

**Rationale:** Placement notifications are career-critical and time-sensitive. Results carry academic significance. Events are informational and generally lower urgency.

 

### 2. Recency (Tiebreaker)

 

When two notifications share the same type weight, the one with the **more recent timestamp** is ranked higher. This ensures that within a category, the freshest information surfaces first.

 

### Sorting Logic (pseudocode)

 

```

sorted = notifications

  .sort((a, b) => {

    const weightDiff = weight[b.Type] - weight[a.Type];

    if (weightDiff !== 0) return weightDiff;         // primary: type weight

    return new Date(b.Timestamp) - new Date(a.Timestamp); // secondary: recency

  })

  .slice(0, 10);  // keep top 10

```

 

---

 

## Handling Continuous Incoming Notifications

 

New notifications keep arriving via the API. The priority list must stay accurate without re-fetching the full dataset unnecessarily.

 

### Strategy

 

- **Periodic polling:** The frontend fetches the full notification list at a regular interval (e.g., every 30 seconds). Because the API supports `limit`, `page`, and `notification_type` query parameters, future optimisations can fetch only the latest page and merge it with the existing list.

- **Re-ranking on update:** Every time new data arrives, the sort-and-slice operation runs again on the complete set, so the top 10 automatically reflects the latest state. The operation is O(n log n) and runs entirely in memory on the client — no database query needed.

- **Stateless computation:** Priority is computed fresh from the raw API response on every render cycle; no stale cached rank values are persisted.

 

---

 

## Architecture & Component Design

 

```

App (state: notifications, loading, selectedType)

 ├── FilterBar          — type filter buttons (All / Placement / Result / Event)

 ├── PriorityNotifications — top-10 sorted by weight + recency

 │    └── NotificationCard (×10)

 └── All Notifications section (filtered by selectedType)

      └── NotificationCard (×n)

```

 

### Key Components

 

| Component | Responsibility |

|-----------|---------------|

| `App.jsx` | Fetches data from API, holds global state, orchestrates layout |

| `PriorityNotifications.jsx` | Applies weight + recency sort, renders top 10 |

| `FilterBar.jsx` | Emits selected type to parent; triggers filtered view |

| `NotificationCard.jsx` | Presentational card: Type badge, Message, Timestamp |

| `api.js` | Encapsulates `fetch` call with Bearer token auth; returns `notifications[]` |

 

---

 

## API Integration

 

**Endpoint:** `GET http://4.224.186.213/evaluation-service/notifications`

 

**Auth:** Protected route — Bearer token sent via `Authorization` header (stored in `.env` as `VITE_API_TOKEN`).

 

**Supported query parameters:**

 

| Parameter         | Purpose                        |

|-------------------|--------------------------------|

| `limit`           | Number of results per page     |

| `page`            | Pagination offset              |

| `notification_type` | Filter by `Event`, `Result`, or `Placement` |

 

**Response shape:**

 

```json

{

  "notifications": [

    {

      "ID": "d146095a-0d86-4a34-9e69-3900a14576bc",

      "Type": "Result",

      "Message": "mid-sem",

      "Timestamp": "2026-04-22 17:51:30"

    },

    {

      "ID": "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",

      "Type": "Placement",

      "Message": "CSX Corporation hiring",

      "Timestamp": "2026-04-22 17:51:18"

    }

  ]

}

```

 

---

 

## Technology Stack

 

| Layer | Technology |

|-------|-----------|

| Frontend framework | React 18 (Vite) |

| Language | JavaScript (JSX) |

| Styling | CSS Modules |

| HTTP client | Native `fetch` API |

| Environment config | Vite `.env` variables (`VITE_API_URL`, `VITE_API_TOKEN`) |

 

---

 

## Trade-offs & Design Decisions

 

| Decision | Alternative Considered | Reason for Choice |

|----------|----------------------|-------------------|

| Client-side priority sort | Server-side sorted query | No DB query expected; keeps backend simple |

| Static type weights | User-configurable weights | Simplicity; weights reflect universal student priorities |

| Polling for updates | WebSocket / SSE | Simpler implementation; API does not expose a push endpoint |

| Top 10 fixed slice | User-configurable `n` | Meets spec (`n = 10`); trivially adjustable via a prop |

 

---

 

## Example — Priority Ranking

 

Given the following incoming notifications:

 

| ID | Type | Timestamp |

|----|------|-----------|

| A | Event | 2026-04-22 17:51:30 |

| B | Placement | 2026-04-22 17:51:18 |

| C | Result | 2026-04-22 17:51:06 |

| D | Placement | 2026-04-22 17:50:54 |

 

**Ranked order (weight desc, then recency desc):**

 

1. B — Placement, 17:51:18 (weight 3, newer)

2. D — Placement, 17:50:54 (weight 3, older)

3. C — Result,    17:51:06 (weight 2)

4. A — Event,     17:51:30 (weight 1)

 