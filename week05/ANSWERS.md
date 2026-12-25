# Week 5 answers

## 1. Refreshing the browser on /events/2

In development, Vite answers when I refresh on /events/2. It sends back index.html, and Vue Router opens the right page. The production server must also send back index.html for addresses like this, because there is no real file called /events/2.

## 2. The guard and creating events

Yes. The guard only hides the page, but a student can still send a request straight to the server. So the server must check that the user is an organiser before it saves the event.

## 3. Why `watch` on the id with `immediate: true`, not `onMounted`

onMounted runs only once, but watch runs every time its source changes, and here the source is the id. If we go from event 2 to event 3, Vue keeps the same page open, so with only onMounted event 3 would not be loaded and the page could stay on "Loading...".

## 4. Why `storeToRefs(store)`

`const { events } = store` copies the value only once, so when the store changes, the page doesn't update, because this breaks the reactivity. `storeToRefs` stays connected to the store, so the page updates.

## 5. When the booking saves but the seat update fails

If the booking saves but the seat update fails, the page still shows one seat left. So another student can book it, even though the event is already full. To avoid this, the server should save the booking and update the seats in one transaction. If one fails, the other is cancelled too.
