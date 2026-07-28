import { getDatabase } from "../db/database";

export class UrlRepository {

    async create(data:{
        original_url:string;
        short_code:string;
    }){

        const db=getDatabase();

        await db.run(

`INSERT INTO urls
(original_url,short_code)
VALUES(?,?)`,

[
data.original_url,
data.short_code
]

);

    }

    async findByCode(code:string){

        const db=getDatabase();

        return db.get(

`SELECT *
FROM urls
WHERE short_code=?`,

[code]

        );

    }

    async getAll(){

        const db=getDatabase();

        return db.all(

`SELECT *
FROM urls
ORDER BY id DESC`

        );

    }

}