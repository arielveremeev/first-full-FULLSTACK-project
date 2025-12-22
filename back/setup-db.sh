#!/bin/bash

echo "Setting up MySQL database..."
echo ""
echo "Make sure MySQL is running!"
echo ""
echo "Enter MySQL root password (press Enter if no password):"
read -s MYSQL_PASSWORD

if [ -z "$MYSQL_PASSWORD" ]; then
    mysql -u root < config/init-db.sql
else
    mysql -u root -p"$MYSQL_PASSWORD" < config/init-db.sql
fi

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Database setup complete!"
    echo ""
    echo "Database: user_management"
    echo "Tables created: users, auth_users, permissions, user_permissions"
    echo "Admin user created: ariel / password"
    echo ""
    echo "Copy .env.example to .env and update with your settings:"
    echo "cp .env.example .env"
else
    echo ""
    echo "❌ Database setup failed!"
    echo "Make sure MySQL is running and you have the correct permissions."
fi
