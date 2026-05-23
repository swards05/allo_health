# Allo Inventory Reservation System

## Overview

A simple inventory reservation system built with Next.js, Prisma, and MySQL.

## Features

- List products with available stock
- Create reservations
- Confirm reservations
- Release reservations
- Reservation expiry validation

## Tech Stack

- Next.js 16
- TypeScript
- Prisma
- MySQL

## Setup

Install dependencies:

npm install

Run database migrations:

npx prisma migrate dev

Start server:

npm run dev

## API Endpoints

GET /api/products

POST /api/reservations

POST /api/reservations/:id/confirm

POST /api/reservations/:id/release

## Notes

This implementation focuses on the reservation workflow.

For a production system:
- PostgreSQL transactions should be used for concurrency control.
- Reservation expiry should be handled by a scheduled background job.