# Moonro Travel Firestore Security Specification

## 1. Data Invariants
1. **Bookings (`/bookings/{bookingId}`)**:
   - Contain traveler PII (`travelerName`, `travelerPhone`, `travelerNote`).
   - Strictly private to `ownerId == request.auth.uid` for `get`, `list`, `create`, and `update`.
   - On `create`, `status` must be `'confirmed'`, `createdAt == request.time`, `updatedAt == request.time`, and `bookingCode` matches `^MR-[A-Z0-9]{6}$`.
   - On `update`, only transition from `'confirmed'` to `'cancelled'` is allowed (`status`, `updatedAt` only). Terminal `'cancelled'` state cannot be re-opened.
2. **Travel Stories (`/stories/{storyId}`)**:
   - Publicly readable community travel articles.
   - `create` requires verified auth, `authorId == request.auth.uid`, initial `likesCount == 0`, `commentsCount == 0`, server timestamps.
   - `update` allows either author editing content fields, atomic like toggling verified via `existsAfter` / `!existsAfter`, or atomic `commentsCount + 1`.
3. **Story Comments (`/stories/{storyId}/comments/{commentId}`)**:
   - Must reference an existing parent story and atomically increment `commentsCount` on the parent document.
4. **Story Likes (`/stories/{storyId}/likes/{userId}`)**:
   - Document ID equals `request.auth.uid` to guarantee at-most-one like per user per story.
   - Atomic `create`/`delete` paired with parent `likesCount +/- 1`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `list` on `/bookings` -> DENIED.
2. User A reading User B's `/bookings/{id}` -> DENIED.
3. Creating a booking with spoofed `ownerId` -> DENIED.
4. Creating a booking with extra shadow field `{ isPaid: true }` -> DENIED.
5. Creating a booking with invalid phone regex `"abc"` -> DENIED.
6. Updating a booking to change `totalPrice` -> DENIED.
7. Re-activating a `'cancelled'` booking back to `'confirmed'` -> DENIED.
8. Creating a story with `likesCount: 999` -> DENIED.
9. Creating a story with spoofed `authorId` -> DENIED.
10. Updating another user's story `title` -> DENIED.
11. Creating a comment without atomically incrementing parent `commentsCount` -> DENIED.
12. Creating a like under another user's UID path -> DENIED.
