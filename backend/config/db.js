const {Pool} = require('pg');
require('dotenv').config();

const pool = new Pool({
    host : process.env.DB_HOST,
    port : process.env.DB_PORT,    
    user : process.env.DB_USER,
    database : process.env.DB_NAME
});

module.exports = pool;

// the pool is {
//     "_events":{},
// "_eventsCount":0,
// "options":{
//     "host":
//     "localhost",
//     "port":"5432",
//     "user":"abhishekgiri",
//     "database":"url_shortener",
//     "max":10,"min":0,
//     "maxUses":null,
//     "allowExitOnIdle":false,
//     "maxLifetimeSeconds":0,
//     "idleTimeoutMillis":10000
// },

// "_clients":[],
// "_idle":[],
// "_expired":{},
// "_pendingQueue":[],
// "ending":false,
// "ended":false
// }
