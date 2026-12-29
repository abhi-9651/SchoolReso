# SchoolReso

## Problem (assumption, not yet validated)
Small schools in tier 2/3 cities may track items in a register, so it is hard
to know who took an item, whether it came back and whether it works.

## Goal
A mobile-first website that answers: what do we have, who took it,
and is it working?

## Users (one school per installation, no student login)
- Admin: manages teachers, passwords, items, damage and repairs;
  cancels any booking
- Teacher: issues and returns items, reports damage, books rooms

## Features and rules
- Login with role-based access; admin creates teacher accounts and
  resets passwords
- Item list with total, available and damaged quantity; add, edit, search
- Issue and return, including partial returns and past records;
  never issue more than is available
- Damage and repair; damaged items cannot be issued until repaired
- Room booking by date and period; no double booking
- AI entry: a Hinglish sentence fills the issue form; nothing is saved until
  the user confirms; normal forms work even if AI fails
- Dashboard: unreturned items, damaged items, today's bookings
- English/Hindi toggle for buttons and labels
- Light enough for slow internet

## Outside this project
Fees, attendance, exams, library, student/parent login, voice input,
notifications, Excel upload, AI room booking, mobile app, offline use

## Tech stack
React (Vite), Tailwind CSS, React Router, Node.js, Express, MongoDB Atlas,
Mongoose, JWT, bcrypt, Zod, Gemini API; Vercel (client), Render (server)

## Data
- User: name, email, passwordHash, role
- Item: name, category, totalQty, availableQty, damagedQty
- Issue: itemId, borrowerName, qty, issuedBy, issuedAt, returnedQty, returnedAt
- DamageReport: itemId, qty, note, status
- Booking: roomName, teacherId, date, period

## Success checks
- Issue, return and damage flow works on a phone
- AI entry is tested on 50 sentences and accuracy is recorded
- 3 to 5 friends try the app and main problems are fixed
- Live link and demo video are ready
