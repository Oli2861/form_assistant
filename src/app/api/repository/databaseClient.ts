import { drizzle } from 'drizzle-orm/node-postgres';
import { PgTransaction } from "drizzle-orm/pg-core";
import { NodePgQueryResultHKT } from "drizzle-orm/node-postgres";
import 'dotenv/config';
import { Pool } from 'pg';
import * as schema from '../../../db/schema';
import { ExtractTablesWithRelations } from 'drizzle-orm';

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});


export const db = drizzle(pool, { schema });
export type DB = typeof db;

export type DBTransaction = PgTransaction<NodePgQueryResultHKT, typeof import("/Users/oschmid2/code/form_frontend/src/db/schema"), ExtractTablesWithRelations<typeof import("/Users/oschmid2/code/form_frontend/src/db/schema")>>
