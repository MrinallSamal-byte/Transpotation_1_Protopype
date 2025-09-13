const mysql = require('mysql2/promise');
require('dotenv').config();

async function migrateUserSchema() {
    let connection;
    
    try {
        // Create connection
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'smart_transport'
        });

        console.log('🔄 Starting user schema migration...');

        // Check if new columns exist, if not add them
        const columnsToAdd = [
            { name: 'city', type: 'VARCHAR(100)' },
            { name: 'state', type: 'VARCHAR(100)' },
            { name: 'pincode', type: 'VARCHAR(10)' },
            { name: 'license_number', type: 'VARCHAR(50)' },
            { name: 'license_expiry', type: 'DATE' },
            { name: 'emergency_contact', type: 'VARCHAR(20)' },
            { name: 'date_of_birth', type: 'DATE' },
            { name: 'profile_completed', type: 'BOOLEAN DEFAULT FALSE' }
        ];

        for (const column of columnsToAdd) {
            try {
                // Check if column exists
                const [columns] = await connection.execute(
                    `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS 
                     WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users' AND COLUMN_NAME = ?`,
                    [process.env.DB_NAME || 'smart_transport', column.name]
                );

                if (columns.length === 0) {
                    // Column doesn't exist, add it
                    await connection.execute(
                        `ALTER TABLE users ADD COLUMN ${column.name} ${column.type}`
                    );
                    console.log(`✅ Added column: ${column.name}`);
                } else {
                    console.log(`ℹ️  Column already exists: ${column.name}`);
                }
            } catch (error) {
                console.error(`❌ Error adding column ${column.name}:`, error.message);
            }
        }

        // Add index for license_number if it doesn't exist
        try {
            await connection.execute(
                `CREATE INDEX idx_license ON users(license_number)`
            );
            console.log('✅ Added license_number index');
        } catch (error) {
            if (error.code === 'ER_DUP_KEYNAME') {
                console.log('ℹ️  License index already exists');
            } else {
                console.error('❌ Error adding license index:', error.message);
            }
        }

        console.log('✅ User schema migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Run migration if called directly
if (require.main === module) {
    migrateUserSchema()
        .then(() => {
            console.log('🎉 Migration completed!');
            process.exit(0);
        })
        .catch((error) => {
            console.error('💥 Migration failed:', error);
            process.exit(1);
        });
}

module.exports = migrateUserSchema;