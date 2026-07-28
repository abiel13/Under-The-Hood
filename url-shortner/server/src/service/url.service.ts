import { UrlRepository } from "../repository/UrlRepository";

export class UrlService{

    repo=new UrlRepository();

    async shorten(original_url:string){

        const short_code=this.generateCode();

        await this.repo.create({

            original_url,

            short_code

        });

        return{

            timeline:[

                {

                    title:"Received URL",

                    description:"Backend received the original URL.",

                    value:original_url

                },

                {

                    title:"Generated Short Code",

                    description:"Created a unique identifier.",

                    value:short_code

                },

                {

                    title:"Stored Mapping",

                    description:"Saved URL and code in the database.",

                    value:{
                        original_url,
                        short_code
                    }

                },

                {

                    title:"Short URL Ready",

                    description:"The short link can now be shared.",

                    value:`http://localhost:3000/api/${short_code}`

                }

            ],

            shortUrl:`http://localhost:3000/api/${short_code}`

        };

    }

    async redirect(code:string){

        const url=await this.repo.findByCode(code);

        if(!url){

            throw new Error("Short URL not found");

        }

        return url.original_url;

    }

    async getUrls(){

        return this.repo.getAll();

    }

    private generateCode(){

        return Math.random()

        .toString(36)

        .substring(2,8);

    }

}