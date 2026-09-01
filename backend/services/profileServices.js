exports.uploadImage = async(file)=>{
    console.log("Image uploaded");

    // console.log(file);

    return `/uploads/profile/${file.filename}`;
}