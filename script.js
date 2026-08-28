const rooms = {
rm70: {
title: "Standard Room - RM70",
videos: ["videos/rm70.mp4"],
images: ["images/rm70-1.jpg"],
info: `             <p><strong>Harga:</strong> RM70 Semalam</p>             <br>             <p>                 - Aircond<br>                 - 1 Katil Queen<br>                 - 1 Tandas<br>                 - Total ada 11 Bilik<br>                 - Tingkat 1             </p>
        `
},

rm90: {
    title: "Standard Room - RM90",
    videos: ["videos/rm90.mp4"],
    images: ["images/rm90-1.jpg"],
    info: `
        <p><strong>Harga:</strong> RM90 Semalam</p>
        <br>
        <p>
            - Aircond<br>
            - 1 Katil Queen<br>
            - 1 Tandas<br>
            - Total ada 5 Bilik<br>
            - Bilik Bawah
        </p>
    `
},

rm120: {
    title: "Standard Room - RM120",
    videos: ["videos/rm120.mp4"],
    images: ["images/rm120-1.jpg"],
    info: `
        <p><strong>Harga:</strong> RM120 Semalam</p>
        <br>
        <p>
            - Aircond<br>
            - 2 Katil Queen<br>
            - 1 Tandas<br>
            - Total ada 12 Bilik<br>
            - Tingkat 1
        </p>
    `
},

family: {
    title: "Family Pack",
    videos: ["videos/family.mp4"],
    images: [
        "images/family-1.jpg",
        "images/family-2.jpg",
        "images/family-3.jpg"
    ],
    info: `
        <p><strong>Harga:</strong> RM200 Semalam</p>
        <br>
        <p>
            - 1 Ruang Tamu<br>
            - 2 Bilik Katil Queen<br>
            - 1 Tandas<br>
            - Total ada 2 Homestay<br>
            - Bilik Bawah
        </p>
    `
}

};

function showCategory(type) {
const roomContainer = document.getElementById("room-container");
const standardOptions = document.getElementById("standard-options");

roomContainer.classList.add("hidden");
standardOptions.classList.add("hidden");

if (type === "standard") {
    standardOptions.classList.remove("hidden");
} else if (type === "family") {
    showRoom("family");
}

}

function showVideo(videoPath) {
const viewer = document.getElementById("viewer");

viewer.innerHTML = "";

const video = document.createElement("video");
video.id = "roomVideo";
video.controls = true;
video.autoplay = true;
video.muted = true;
video.playsInline = true;

const source = document.createElement("source");
source.src = videoPath;
source.type = "video/mp4";

video.appendChild(source);
viewer.appendChild(video);

}

function showImage(imagePath, altText) {
const viewer = document.getElementById("viewer");

viewer.innerHTML = "";

const image = document.createElement("img");
image.src = imagePath;
image.alt = altText || "Gambar bilik";

viewer.appendChild(image);

}

function showRoom(roomKey) {
const room = rooms[roomKey];

if (!room) {
    console.error("Room tidak dijumpai:", roomKey);
    return;
}

const roomContainer = document.getElementById("room-container");
const roomTitle = document.getElementById("room-title");
const roomInfo = document.getElementById("room-info");
const gallery = document.getElementById("gallery");

roomContainer.classList.remove("hidden");
roomTitle.textContent = room.title;
roomInfo.innerHTML = room.info;
gallery.innerHTML = "";

if (room.videos && room.videos.length > 0) {
    showVideo(room.videos[0]);

    room.videos.forEach(function(videoPath, index) {
        const videoThumb = document.createElement("div");
        videoThumb.className = "video-thumb";

        if (room.videos.length > 1) {
            videoThumb.textContent = "🎥 " + (index + 1);
        } else {
            videoThumb.textContent = "🎥";
        }

        videoThumb.onclick = function() {
            showVideo(videoPath);
        };

        gallery.appendChild(videoThumb);
    });
}

if (room.images && room.images.length > 0) {
    room.images.forEach(function(imagePath) {
        const image = document.createElement("img");
        image.src = imagePath;
        image.alt = room.title;
        image.className = "thumbnail";

        image.onclick = function() {
            showImage(imagePath, room.title);
        };

        gallery.appendChild(image);
    });
}

}
