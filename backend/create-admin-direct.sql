-- Create Admin User Directly
-- Run this in your PostgreSQL database GUI (pgAdmin, Postico, etc.)

-- Insert admin user
INSERT INTO "Users" ("Email", "PasswordHash", "FirstName", "LastName", "PhoneNumber", "Role", "CreatedAt", "IsActive")
VALUES 
('admin@smartclinic.com', '$2a$11$LQKvtaTDOXnoVJ20ibTuSI.uO0MPbDhd1jm238I.U/2ZnRENj0cktK', 'Admin', 'User', '+919876543210', 'Admin', NOW(), true);

-- Verify admin was created
SELECT "Id", "Email", "FirstName", "LastName", "Role", "IsActive" 
FROM "Users" 
WHERE "Email" = 'admin@smartclinic.com';
