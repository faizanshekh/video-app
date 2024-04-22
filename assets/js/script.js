let play = document.getElementById("play");

let CurrVideo = document.getElementById("video");

let videos;
let currentSong = new Audio();
let songs;
let currFolder;

function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(remainingSeconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSongs(folder) {
    currFolder = folder;
    console.log(currFolder);
    let a = await fetch(`/${folder}/`);
    let response = await a.text();
    let div = document.createElement("div");
    div.innerHTML = response;
    let as = div.getElementsByTagName("a");
    songs = [];
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href);
            // .split(`/${folder}/`)[1]
        }
    }

    // Show all the songs in the playlist
    let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songUL.innerHTML = "";
    for (const song of songs) {
        songUL.innerHTML =
            songUL.innerHTML +
            `  <li >
            <img class="invert" width="34" src="/assets/media/img/music.svg" alt="">
            <div class="info d-flex justify-content-between align-items-center">
                <div class="ml-2">${song.slice(31, 90).replaceAll("%", " ").replaceAll("20", " ")}</div>
                <img class="playButton" width="28" src="/assets/media/img/play.svg" alt="">
            </div>
        </li>`;
    }

    // Attach an event listener to each song
    // Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
    //     e.addEventListener("click", element => {
    //         playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())

    //     })
    // })

    return songs;
}

async function mainSongs() {
    // Get the list of all the songs
    await getSongs("songs/cs");
    // playMusic(songs[0], true)

    const playList = document.getElementById("playList");
    const playButtons = playList.querySelectorAll(".playButton");

    let currentSongIndex = -1;
    let isPlaying = false;

    function playSong(index) {
        if (currentSong.src !== songs[index]) {
            currentSong.src = songs[index];
        }
        
        if (isPlaying) {
            currentSong.pause();
            isPlaying = false;
            playButtons[index].src = "/assets/media/img/play.svg";
            CurrVideo.pause();
            play.src = "/assets/media/img/play.svg";
        } else {
            currentSong.play();
            isPlaying = true;
            playButtons[index].src = "/assets/media/img/pause.svg";
            CurrVideo.play();
            play.src = "/assets/media/img/pause.svg";
          
        }
    }

    playButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
            if (currentSongIndex !== index) {
                // Reset previous button to play icon if a new song is selected
                if (currentSongIndex !== -1) {
                    playButtons[currentSongIndex].src = "/assets/media/img/play.svg";
                   
               
                }
                
                currentSongIndex = index;
                playSong(currentSongIndex);
            } else {
                playSong(currentSongIndex);
            }
        });
    });



    // Listen for timeupdate event
    // currentSong.addEventListener("timeupdate", () => {
    //     document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`
    //     document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
    // })

    // Add an event listener to seekbar
    // document.querySelector(".seekbar").addEventListener("click", e => {
    //     let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    //     document.querySelector(".circle").style.left = percent + "%";
    //     currentSong.currentTime = ((currentSong.duration) * percent) / 100
    // })
}

mainSongs();

async function getVideos(folder) {
    currFolder = folder;
    let a = await fetch(`/${folder}/`);
    let response = await a.text();
    // console.log(response);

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
            `
            <div class="row ">
            <div class="col-md-6 pr-2">
            <a href="javascript:void(0)"> <video class="videoItem"  preload="auto" width="100%"   data-setup="{}">
            <source src="${video}" class="video-src"  type="video/mp4">
            </video></a>
            </div>
            <div class="col-md-6 pl-2">
            <a href="javascript:void(0)"> <video class="videoItem"  preload="auto" width="100%"   data-setup="{}">
            <source src="${video}" class="video-src"  type="video/mp4">
            </video></a>
            </div>
            </div>
         
        `;
    }
    return videos;
}

async function mainVideos() {
    await getVideos("video/cs");

    play.addEventListener("click", () => {
        if (CurrVideo.paused) {
            CurrVideo.play();
            play.src = "/assets/media/img/pause.svg";
        } else {
            CurrVideo.pause();
            play.src = "/assets/media/img/play.svg";
        }
    });

    var videoItems = document.querySelectorAll(".videoItem");
    videoItems.forEach((videoItem) => {
        videoItem.addEventListener("click", (e) => {
            e.stopPropagation();
            let src = videoItem.querySelector(".video-src").src;
            CurrVideo.src = src;    
            // localStorage.setItem("video", JSON.stringify({ Src: CurrVideo.src }));
        });
    });
    // Listen for timeupdate event
    CurrVideo.addEventListener("timeupdate", () => {
        document.querySelector(".videoTime").innerHTML = `${secondsToMinutesSeconds(CurrVideo.currentTime)} / ${secondsToMinutesSeconds(CurrVideo.duration)}`;
        document.querySelector(".circle").style.left = (CurrVideo.currentTime / CurrVideo.duration) * 100 + "%";
    });
    // Change image to "pause" icon when video ends
    CurrVideo.addEventListener("ended", () => { 
        // Change the image source to the "pause" icon
        play.src = "/assets/media/img/play.svg";
    });

    // Add an event listener to seekbar
    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        CurrVideo.currentTime = (CurrVideo.duration * percent) / 100;
    });

    // Add an event to volume
    document
        .querySelector(".range")
        .getElementsByTagName("input")[0]
        .addEventListener("change", (e) => {
            console.log("Setting volume to", e.target.value, "/ 100");
            CurrVideo.volume = parseInt(e.target.value) / 100;
            if (CurrVideo.volume > 0) {
                document.querySelector(".volume>img").src = document.querySelector(".volume>img").src.replace("mute.svg", "volume.svg");
            }
        });

    // Add event listener to mute the track
    document.querySelector(".volume>img").addEventListener("click", (e) => {
        if (e.target.src.includes("volume.svg")) {
            e.target.src = e.target.src.replace("volume.svg", "mute.svg");
            CurrVideo.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
        } else {
            e.target.src = e.target.src.replace("mute.svg", "volume.svg");
            CurrVideo.volume = 0.1;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
        }
    });
}
mainVideos();
