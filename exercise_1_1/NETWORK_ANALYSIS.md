# Exercise 1.1: Network Request and Response Analysis

## 1. Application Used

Google Search

## 2. Network Request Details

| Item | Observation |
|---|---|
| Request URL | See complete URL below the table |
| HTTP Method | GET |
| Response Status Code | 200 OK |
| Request Content-Type | Not present (GET request without a request body) |
| Response Content-Type | application/json; charset=UTF-8 |
| Response Payload Format | JSON |

**Complete Request URL:**

```text
https://www.google.com/complete/s?q=Software%20Engineering&cp=0&client=desktop-gws-wiz-on-focus-serp&xssi=t&gs_pcrt=3&hl=en-NG&authuser=0&pq=Software%20Engineering&psi=Gx8ta6ChCcTrhbIPv9rJgQo.1798119043098&dpr=1.25&ofp=EAEy_wEKHQobc29mdHdhcmUgZW5naW5lZXJpbmcgY291cnNlChoKGHNvZnR3YXJlIGVuZ2luZWVyIHNhbGFyeQocChpzb2Z0d2FyZSBlbmdpbmVlcmluZyBub3RlcwofCh1zb2Z0d2FyZSBlbmdpbmVlcmluZyBzdWJqZWN0cwoqCihzb2Z0d2FyZSBlbmdpbmVlcmluZyB2cyBjb21wdXRlciBzY2llbmNlChwKGnNvZnR3YXJlIGVuZ2luZWVyaW5nIHRvb2xzChsKGXNvZnR3YXJlIGVuZ2luZWVyaW5nIGJvb2sKGgoYc29mdHdhcmUgZW5naW5lZXJpbmcgcGRmEEcymgEKIwohV2hhdCBkb2VzIGEgc29mdHdhcmUgZW5naW5lZXIgZG8_CjwKOldoYXQgc3ViamVjdHMgYXJlIG5lZWRlZCBmb3Igc29mdHdhcmUgZW5naW5lZXJpbmcgaW4gSkFNQj8KMgowSG93IG11Y2ggaXMgYSBzb2Z0d2FyZSBlbmdpbmVlciBwYWlkIGluIE5pZ2VyaWE_EOQCUssBChMY3AYiArgGKgoKCC9tLzA2cTgzChYY3AYiArgGKg0KCy9nLzE1NXBqbHk5ChYY3AYiArgGKg0KCy9tLzAxMWxiMnAzChYY3AYiArgGKg0KCy9tLzAxMTk2anoyChQY3AYiArgGKgsKCS9tLzAycmdmbAoVGNwGIgK4BioMCgovbS8wMjVzYmhmChMY3AYiArgGKgoKCC9tLzAxbWZfChQY3AYiArgGKgsKCS9tLzBiY3B3NgoUGNwGIgK4BioLCgkvbS8wMjBmZ2s
```

## 3. Description of the Request

I opened Google Search and entered "Software Engineering" in the search field. The browser sent a GET request to Google's autocomplete endpoint to retrieve search suggestions.

The server successfully processed the request and returned a 200 OK status. The response contained JSON data with suggested search terms.

## 4. Screenshots

- `exercise_1_1_network_trace.png` – Shows the selected network request and its headers.
- `exercise_1_1_response_payload.png` – Shows the JSON response payload.

## 5. Three-Tier Architecture

The architecture diagram is provided in `three_tier_architecture.svg`.

It illustrates the three main tiers:

1. Presentation Tier – Browser (User Interface).
2. Application Tier – Web Application Server.
3. Data Tier – Database (Stores Data).
