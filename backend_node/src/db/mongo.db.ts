import * as env from 'dotenv';
import {Db, MongoClient} from "mongodb";
env.config();


const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB;

const client = new MongoClient(uri);

async function mongo(): Promise<null|Db> {
    try {
        await client.connect();
        return client.db(dbName);

    } catch (e) {
        console.error(e);
        return null;
    }
}

export default mongo;