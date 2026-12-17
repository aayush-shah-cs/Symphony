const {ImageKit} = require('@imagekit/nodejs')

const ImageKitClient = new ImageKit({
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
});

// console.log("PRIVATE KEY:", process.env.IMAGEKIT_PRIVATE_KEY);

async function uploadFile(file){
    const result = await ImageKitClient.files.upload({
        file,
        fileName : "music_"+ Date.now(),
        folder : "spotifyclone/music"
    });

    return result;
}

module.exports = {uploadFile}
