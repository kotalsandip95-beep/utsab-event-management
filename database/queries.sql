-- Sample queries for Utsav

INSERT INTO Events (title, event_type, event_date, venue, capacity, budget, organiser_id)
VALUES ('Annual College Fest', 'College fest', '2026-12-05', 'University Ground', 300, 120000, 1);

INSERT INTO Registrations (event_id, user_id)
SELECT 2, 5 FROM Events
WHERE event_id = 2
  AND capacity > (SELECT COUNT(*) FROM Registrations WHERE event_id = 2);

SELECT e.title, e.capacity - COUNT(r.reg_id) AS seats_left
FROM Events e LEFT JOIN Registrations r ON r.event_id = e.event_id
GROUP BY e.event_id, e.title, e.capacity;

SELECT e.title, e.budget, IFNULL(SUM(x.amount), 0) AS spent,
       e.budget - IFNULL(SUM(x.amount), 0) AS remaining
FROM Events e LEFT JOIN Expenses x ON x.event_id = e.event_id
GROUP BY e.event_id, e.title, e.budget;

SELECT e.title, COUNT(*) AS pending_tasks
FROM Tasks t JOIN Events e ON e.event_id = t.event_id
WHERE t.status = 'Pending'
GROUP BY e.title;

UPDATE Tasks SET status = 'Completed' WHERE task_id = 3;
