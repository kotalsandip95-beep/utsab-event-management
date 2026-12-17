# Utsav – Event and Festive Management System

DBMS mini project (Mini Project-1, BTS38101), B.Tech CSE, 3rd Semester, Brainware University.

**Team:** Kanai Thakur (BWU/BTS/25/138), Sandip Kotal (BWU/BTS/25/140), Soumojit Santra (BWU/BTS/25/149)
**Guide:** Ataul Hoque

## About
Utsav brings event planning into one place: events, attendee registration with a seat limit, vendors, budget tracking and a task checklist, with three roles (Admin, Organiser, Attendee).

## Project structure
```
index.html            Web prototype (open this file)
css/style.css         Styling
js/app.js             Screens and logic
database/schema.sql   CREATE TABLE statements (7 tables, MySQL 8)
database/sample_data.sql   Demo records
database/queries.sql  Sample queries (seat check, budget, tasks)
```

## Run the web prototype
Open `index.html` in any modern browser, enter a name, choose a role and sign in. No installation is needed.
The prototype keeps its data in the browser's memory, so records reset when the page is refreshed.

## Set up the database (MySQL 8)
```
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample_data.sql
mysql -u root -p utsav_db < database/queries.sql
```

## Tables
Users, Events, Registrations, Vendors, EventVendor, Expenses, Tasks, linked with primary and foreign keys. Constraints used: UNIQUE, CHECK, ENUM, DEFAULT and a composite primary key.

## Future scope
Connect the screens to the MySQL database through a back end, online payment, QR-code tickets and email/WhatsApp reminders.
