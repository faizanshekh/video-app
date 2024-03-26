let play = document.getElementById("play");
let CurrVideo = document.getElementById("video");
let videos;
let songs;

async function getSongs(folder) {
    currFolder = folder;
    let a = await fetch(`/${folder}/`);
    let response = await a.text();
    console.log(response);

    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    videos = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp4")) {
            videos.push(element.href);
        }
    }

    // Show all the songs in the playlist
    let videoUL = document.querySelector(".videoList").getElementsByTagName("ul")[0];
    videoUL.innerHTML = "";
    for (const video of videos) {
        videoUL.innerHTML =
            videoUL.innerHTML +
            `<div class="row">
        <div class="col-md-6 p-2">
        <video id="video" class="video-js"  preload="auto" width="100%"  data-setup="{}">
        <source src="${video}" type="video/mp4">
       
      </video>
        </div>
        <div class="col-md-6 p-2">
        <video id="video" class="video-js"  preload="auto" width="100%"  data-setup="{}">
        <source src="${video}" type="video/mp4">
       
      </video>
        </div>
        </div>`;
    }
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1]);
        }
    }
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songUL.innerHTML = "";
    for (const song of songs) {
        songUL.innerHTML =
            songUL.innerHTML +
            `<li>  <img class="invert" width="34" src="/assets/media/img/play.svg" alt="">
                            <div class="info">
                                <div> ${song.replaceAll("%20", " ")}</div>
                                <div></div>
                            </div>
                            </li>`;
    }

    // // Attach an event listener to each song
    // Array.from(document.querySelector(".videoList").getElementsByTagName("li")).forEach(e => {
    //     e.addEventListener("click", element => {
    //         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())

    //     })
    // })

    return videos;
}

async function main() {
    // Get the list of all the songs
    await getSongs("video/cs");
    // playMusic(songs[0], true)

    // Display all the albums on the page
    // await displayAlbums()

    // Attach an event listener to play, next and previous
}
main();
function videoPlay() {
    var CurrVideo = document.getElementById("video");
    if (CurrVideo.paused) {
        CurrVideo.play();
        play.src = "/assets/media/img/pause.svg";
    } else {
        CurrVideo.pause();
        play.src = "/assets/media/img/play.svg";
    }
}
