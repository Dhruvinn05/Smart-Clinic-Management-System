-- Fix Admin User Login
-- This script will update or insert the admin user with correct password hash

-- First, delete existing admin if exists
DELETE FROM "Users" WHERE "Email" = 'admin@smartclinic.com';

-- Insert admin user with correct BCrypt hash for password: Admin@123
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role", "CreatedAt", "IsActive")
VALUES 
('admin@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Admin', 'User', '+919876543210', 'Admin', NOW(), true);

-- Verify the user was created
SELECT "Id", "Email", "FirstName", "LastName", "Role", "IsActive" 
FROM "Users" 
WHERE "Email" = 'admin@smartclinic.com';

-- Display message
SELECT 'Admin user created successfully! Login with: admin@smartclinic.com / Admin@123' as message;
