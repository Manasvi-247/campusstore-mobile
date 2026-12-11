# A8 Data API results (publishable key, redacted)

Requests sent to `https://<project>.supabase.co/rest/v1` with only the header `apikey: <publishable key>`.
No secret or service-role key was used.

| # | Request | Status | Result |
| --- | --- | --- | --- |
| 1 | `GET /category?select=id,name&order=id.asc` | 200 | 8 rows |
| 2 | `GET /products?select=id,name,price&order=id.asc` | 200 | 51 rows |
| 3 | `GET /products?category_id=eq.6&order=name.asc` | 200 | 7 rows, all `category_id: 6` (Stationery) |
| 4 | `GET /products?price=lt.100&order=price.asc` | 200 | 29 rows, from Glucose Biscuits ₹5 upwards |
| 5 | `PATCH /products?id=eq.26` body `{"price":75}` | **401** | `42501 permission denied for table products` |
| 6 | `GET /products?id=eq.26` | 200 | Steel Scissors still ₹75 |
| 7 | `POST /products` (Free Laptop, ₹0) | **401** | `42501 permission denied for table products` |
| 8 | `DELETE /category?id=eq.6` | **401** | `42501 permission denied for table category` |

Write attempts fail at the privilege layer (no INSERT, UPDATE or DELETE grant), before any row policy is checked.
