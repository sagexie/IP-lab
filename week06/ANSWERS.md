# Week 6 answers

## 1. Is DELETE idempotent?

Yes, DELETE is still idempotent. After the first delete event 2 is gone, and after the second delete it is still gone, so the data on the server is the same. Only the response is different: 204, then 404.

## 2. CORS: who blocks the response, and why can curl read it?

The browser blocks the response, not the server. The server still answers, but the browser won't give the response to the page without CORS permission. curl can read it because it is not a browser.

## 3. Who creates EventsService?

NestJS creates the EventsService when the app starts. There is only one, and it is shared, so the BookingsService uses the same one and sees the same events.

## 4. Which line refuses `booked`?

The line `forbidNonWhitelisted: true` refuses it with a 400 error, because `booked` is not in `CreateEventDto`. Without that line, the event is created, but `whitelist: true` removes `booked`, so it starts at 0.

## 5. Why the seats rule is in BookingsService

If the rule is only in the Vue form, a student can bypass it with curl. The controller only routes the request. The service knows how many seats are left, and every booking goes through it, so the rule belongs there.
