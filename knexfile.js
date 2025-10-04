// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */

require('dotenv').config()

module.exports = {
    desenvolvimento: {
        client: 'pg',
        connection: {
            host:     process.env.POSTGRES_HOST,
            port:     process.env.POSTGRES_PORT,
            database: process.env.POSTGRES_DB,
            user:     process.env.POSTGRES_USER,
            password: process.env.POSTGRES_PASSWORD,
            ssl: {
                rejectUnauthorized: false // permite SSL sem certificado customizado
            }
        },
        pool: {
        min: 2,
        max: 10
        },
        migrations: {
            tableName: 'knex_migrations',
            directory: './migrations'
        }
    }

};
