# Security Specification — Curso Online de Ergonomía (República Argentina)

## 1. Data Invariants
1. A `CourseUserProfile` at `/users/{userId}` can only be read, created, or updated by the authenticated owner (`request.auth.uid == userId`), and never deleted by non-admins.
2. Self-assigned privilege escalation is strictly forbidden: `role` on creation must equal `'student'` and is immutable on user updates.
3. All `ChapterQuizAttempt` documents at `/users/{userId}/quizAttempts/{chapterId}` require the parent `/users/{userId}` document to exist (Master Gate), and `userId` must strictly equal `request.auth.uid`.
4. All array fields (`completedChapterIds`, `selectedAnswers`) are bounded to `size() <= 20`.
5. All string fields enforce explicit `.size()` bounds and ID path variables enforce `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `size() <= 128`).
6. All timestamps (`createdAt`, `updatedAt`) must equal `request.time`; `createdAt` and `uid`/`userId`/`chapterId` are immutable after creation.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. Unauthenticated read of `/users/u1` -> `PERMISSION_DENIED`
2. Cross-user read of `/users/u2` while signed in as `u1` -> `PERMISSION_DENIED`
3. List query on `/users` collection -> `PERMISSION_DENIED` (no blanket list allowed)
4. Profile creation with `role: "instructor"` -> `PERMISSION_DENIED`
5. Shadow update adding ghost field `isAdmin: true` to `/users/u1` -> `PERMISSION_DENIED`
6. Update modifying immutable `uid` or `createdAt` -> `PERMISSION_DENIED`
7. Client-forged `updatedAt` timestamp not equal to `request.time` -> `PERMISSION_DENIED`
8. Unbounded array `completedChapterIds` with 25 items -> `PERMISSION_DENIED`
9. Oversized `displayName` string (>120 chars) -> `PERMISSION_DENIED`
10. Quiz attempt creation when parent `/users/u1` does not exist -> `PERMISSION_DENIED`
11. Quiz attempt with `score: 150` (> 100) or `userId: "u2"` -> `PERMISSION_DENIED`
12. Quiz attempt with invalid `chapterId` path containing special characters or >128 chars -> `PERMISSION_DENIED`
