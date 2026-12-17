const musicModel = require('../models/music.model');
const {uploadFile} = require('../services/storage.service')
const albumModel = require('../models/album.model');
const jwt = require('jsonwebtoken');

async function createMusic(req,res){

    const {title} = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'));

    const music = await musicModel.create({
        uri : result.url,
        title,
        artist : req.user.id
    })

    res.status(201).json({
        message : "music created succesfully",
        music : {
            id : music._id,
            uri : music.uri,
            title : music.title,
            // artist : req.user.id,
            artist : music.artist,

        }
    })
}

async function createAlbum(req,res){

        const {title, musicIds} = req.body;

        const album = await albumModel.create({
            title,
            artist : req.user.id,
            music : musicIds 
        })

        res.status(201).json({
            message : "album created succcessfully",
            album : {
                id : album._id,
                title : album.title,
                artist : req.user.id,
                music : album.music
            }
        })

} 

async function getAllMusics(req,res){

    const musics = await musicModel.find().limit(10).populate("artist","username");

    res.status(200).json({
        message : "musics fetched successfully",
        musics
    })

}

async function getAllAlbum(req,res){
    const albums = await albumModel.find().select("title artist").populate("artist","username").populate("music");

    res.status(200).json({
        message : "albums fetched successfully",
        albums
    })
}

async function getAlbumById(req,res){
    const {albumId} = req.params;
    const album = await albumModel.findById(albumId).populate("artist","username").populate("music");

        return res.status(200).json({
            message : "album found",
            album : album 
        })
}
module.exports = {createMusic, createAlbum, getAllMusics, getAllAlbum, getAlbumById};
