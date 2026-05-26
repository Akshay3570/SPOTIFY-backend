const musicModel = require('../models/music.model')
const jwt = require('jsonwebtoken')
const uploadFiles = require('../services/storage.service')
const albumModel = require('../models/album.model')

async function createMusic(req, res) {
        const title = req.body.title
        const file = req.file
        const result = await uploadFiles.uploadFile(file.buffer.toString('base64'))
        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: req.user.id 
        })

        return res.status(201).json({
            message: "music created successfully",
            id: music._id,
            url: music.uri,
            title: music.title,
            artist: music.artist
        })
        
}

async function createAlbum(req,res){
    
        const {title,musics} = req.body

        const album = await albumModel.create({
            title,
            musics,
            artist:req.body.id
        })

        res.status(201).json({
            message:"album created successfully",
            id: album.id,
            title:album.title,
            musics:album.musics,
            artist:album.artist
        })


}


async function getAllMusics(req, res) {
    const musics = await musicModel
        .find()
        .populate("artist", "username email")

    res.status(200).json({
        message: "Musics fetched successfully",
        musics: musics,
    })

}

async function getAllAlbums(req, res) {

    const albums = await albumModel.find().select("title artist").populate("artist", "username email")

    res.status(200).json({
        message: "Albums fetched successfully",
        albums: albums,
    })

}

async function getAlbumById(req, res) {

    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email").populate("musics")

    return res.status(200).json({
        message: "Album fetched successfully",
        album: album,
    })

}

module.exports = { createMusic,createAlbum,getAllMusics, getAllAlbums, getAlbumById }