# Deploying Full-Stack Apps

Shipping a full-stack application is no longer just about writing code. It’s about understanding how frontend and backend systems interact in production environments — and how to deploy them reliably, securely, and fast.

Modern platforms like Vercel, Netlify, Render, and Railway have simplified the process, but the fundamentals remain the same.

---

## The Architecture Behind Modern Apps

A full-stack application typically consists of two layers:

**Frontend**
- React / Vite / Next.js
- Responsible for UI, state, and user interaction

**Backend**
- Node.js / Express / API layer
- Handles business logic, authentication, and data

These two layers communicate through HTTP APIs.

---

## Environment Awareness

One of the most common mistakes in deployment is ignoring environment differences.

In development:
- APIs run locally
- Databases are local or sandboxed

In production:
- Everything must be public, secure, and scalable

This is where environment variables become critical.
