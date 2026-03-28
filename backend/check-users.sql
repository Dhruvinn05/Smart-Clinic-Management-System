-- Check all users in the database
SELECT "Id", "Email", "FirstName", "LastName", "Role", "IsActive", "CreatedAt"
FROM "Users"
ORDER BY "Id";

-- Count users by role
SELECT "Role", COUNT(*) as count
FROM "Users"
GROUP BY "Role";
