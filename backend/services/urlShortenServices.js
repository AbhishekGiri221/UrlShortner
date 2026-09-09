const shortCode = require("../generatecode/generateShortCode");
const pool = require("../config/db");

exports.createUrl = async (originalUrl) => {
    console.log("came here 3")
    const result = await pool.query(`INSERT INTO urls(
                                        user_id,
                                        original_url,
                                        short_code
                                    )
                                VALUES($1,$2,$3)
                                RETURNING *;
        `,[9,originalUrl,shortCode()]);

    console.log(result.rows[0]);
    console.log("in services");
    return {
        id: result.rows[0].id,
        originalUrl : result.rows[0].original_url,
        shortCode : result.rows[0].short_code,
        shortUrl : `http://localhost:3000/${result.rows[0].short_code}`
    }

}

exports.getUrl = async() =>{
    const result = await pool.query("SELECT * FROM urls");

    const links = result.rows.map((link)=>({
         id: link.id,
        originalUrl : link.original_url,
        shortCode : link.short_code,
        shortUrl : `http://localhost:3000/${link.short_code}`
   
    }))
    return links;
}

exports.getOriginalLink = async(shortCode) =>{
    
    const result = await pool.query(`SELECT original_url FROM urls WHERE short_code = $1`,[shortCode]);

    return {
        originalUrl : result.rows[0].original_url
    }
}

exports.deleteLink = async(id)=>{
    const result = await pool.query(`DELETE FROM urls WHERE id = $1`,[id]);

    if(result.rowCount === 0){
        throw new Error("Link not found");
    }

    return {
        message : "Delete successfully"
    }
}