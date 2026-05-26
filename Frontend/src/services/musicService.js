import axiosClient from "../api/axiosClient";

export function getAllMusics() {
  return axiosClient.get("/music").then((res) => res.data.musics || []);
}

export function getAllAlbums() {
  return axiosClient.get("/music/albums").then((res) => res.data.albums || []);
}

export function getAlbumById(albumId) {
  return axiosClient.get(`/music/albums/${albumId}`).then((res) => res.data.album);
}

export function uploadMusic({ title, file }) {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("music", file);

  return axiosClient
    .post("/music/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => res.data);
}

export function createAlbum({ title, musicIds, artistId }) {
  return axiosClient
    .post("/music/album", {
      title,
      musics: musicIds,
      id: artistId,
    })
    .then((res) => res.data);
}
