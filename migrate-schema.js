const mysql = require('mysql2/promise');
require('dotenv').config();

const runMigration = async () => {
  let connection;
  try {
    console.log('Connecting to database...');
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME
    });

    console.log('Adding new columns to users table...');
    
    // Add new columns to users table
    const alterQueries = [
      'ALTER TABLE users ADD COLUMN phone VARCHAR(20)',
      'ALTER TABLE users ADD COLUMN address TEXT',
      'ALTER TABLE users ADD COLUMN city VARCHAR(100)',
      'ALTER TABLE users ADD COLUMN state VARCHAR(100)',
      'ALTER TABLE users ADD COLUMN pincode VARCHAR(10)',
      'ALTER TABLE users ADD COLUMN license_number VARCHAR(50)',
      'ALTER TABLE users ADD COLUMN license_expiry DATE',
      'ALTER TABLE users ADD COLUMN emergency_contact VARCHAR(20)',
      'ALTER TABLE users ADD COLUMN date_of_birth DATE',
      'ALTER TABLE users ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
    ];

    for (const query of alterQueries) {
      try {
        await connection.execute(query);
        console.log('✓ Column added successfully');
      } catch (error) {
        if (error.code === 'ER_DUP_FIELDNAME') {
          console.log('✓ Column already exists');
        } else {
          console.log('✗ Error:', error.message);
        }
      }
    }

    // Update existing users with sample data
    console.log('Updating existing users with sample data...');
    
    const updateQueries = [
      {
        email: 'anjali@example.com',
        data: ['+91 98765 43210', '123 MIG Colony, Patia', 'Bhubaneswar', 'Odisha', '751024', 'OD1420110012345', '2027-03-15', '+91 98765 43211', '1992-05-15']
      },
      {
        email: 'rajesh@example.com', 
        data: ['+91 87654 32109', '456 Saheed Nagar', 'Bhubaneswar', 'Odisha', '751007', 'OD1420110054321', '2026-08-20', '+91 87654 32110', '1988-11-22']
      },
      {
        email: 'priya@example.com',
        data: ['+91 76543 21098', '789 Khandagiri', 'Bhubaneswar', 'Odisha', '751030', 'OD1420110098765', '2028-01-10', '+91 76543 21099', '1995-07-08']
      }
    ];

    for (const user of updateQueries) {
      try {
        await connection.execute(
          'UPDATE users SET phone=?, address=?, city=?, state=?, pincode=?, license_number=?, license_expiry=?, emergency_contact=?, date_of_birth=? WHERE email=?',
          [...user.data, user.email]
        );
        console.log(`✓ Updated user: ${user.email}`);
      } catch (error) {
        console.log(`✗ Error updating ${user.email}:`, error.message);
      }
    }

    console.log('✅ Schema migration completed successfully!');
    
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

runMigration();