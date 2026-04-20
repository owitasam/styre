const {MongoClient} = require('mongodb');
require('dotenv').config({path: './server/config.env'});

async function main() {
  
    const Db = process.env.ATLAS_URI;
    const client = new MongoClient(Db);

    try {
        await client.connect();
        const collection = await client.db("syreCollection").collection();
        collection.forEach((collection) => console.log(collection.s.namespace.collection));
    } catch(e) {
        console.error(e);
    } finally {
        await client.close();
    }

    
    
  };

  main()