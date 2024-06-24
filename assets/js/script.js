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
function clickBtn(btn) {
  var videoItem = btn.parentNode.querySelector(".videoItem");
  var src = videoItem.querySelector(".video-src").src;
  CurrVideo.src = src;
  play.src = "/assets/media/img/play.svg";
  document.querySelector(".circle").style.left = "0";
}
async function getSongs(folder) {
  currFolder = folder;
  let a = await fetch(`/${folder}/`);
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  // console.log(div);
  songs = [];
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href);
      // .split(`/${folder}/`)[1]
    }
  }

  // Show all the songs in the playlist
  let songUL = document
    .querySelector(".songList")
    .getElementsByTagName("ul")[0];
  songUL.innerHTML = "";
  for (const song of songs) {
    songUL.innerHTML =
      songUL.innerHTML +
      `  <li id="playList">
            <img class="invert" width="34" src="/assets/media/img/music.svg" alt="">
            <div class="info d-flex justify-content-between align-items-center">
                <div class="ml-2">${song
                  .slice(47, 90)
                  .replaceAll("%", " ")
                  .replaceAll("20", " ")}</div>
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

      playButtons[index].src = "/assets/media/img/play.svg";
      isPlaying = false;
    } else {
      currentSong.play();
      isPlaying = true;
      playButtons[index].src = "/assets/media/img/pause.svg";
      CurrVideo.pause()
      play.src= "/assets/media/img/play.svg"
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

  // Show all the videos in the playlist
  let videoUL = document.querySelector(".videoList ul");
  videoUL.innerHTML = ""; // Clear previous content

  for (const videoSrc of videos) {
    let videoLi = document.createElement("li");
    let video = document.createElement("video");
    video.src = videoSrc;
    video.preload = "metadata"; // Load metadata only (including duration)
    video.onloadedmetadata = function () {
      let duration = video.duration;
      videoLi.innerHTML = `
                <a href="javascript:void(0)" class="videoCard"  onclick="clickBtn(this)">
                    <video class="videoItem"  preload="auto" width="100%" data-setup="{}">
                        <source src="${videoSrc}" class="video-src" type="video/mp4">
                    </video>
                    <img class="cardBtn"  src="/assets/media/img/add-circle-stroke-rounded.svg" alt="" />
                   
                    <small class="cardTime">${formatTime(duration)}</small>
                </a>
            `;
      videoUL.appendChild(videoLi);
      videoLi.classList.add("col-md-6", "list-unstyled", "pl-0"); // Add Bootstrap grid classes
      videoLi.style.height = "100%";
    };
  }

  function formatTime(seconds) {
    // Convert seconds to hh:mm:ss format
    let hours = Math.floor(seconds / 3600);
    let minutes = Math.floor((seconds % 3600) / 60);
    let remainingSeconds = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(1, "0")}:${remainingSeconds
      .toString()
      .padStart(2, "0")}`;
  }

  return videos;
}

async function mainVideos() {
  await getVideos("video/cs");
  play.addEventListener("click", () => {
    if (CurrVideo.paused) {
      currentSong.pause()
      CurrVideo.play();
      play.src = "/assets/media/img/pause.svg";
    } else {
      CurrVideo.pause();
      play.src = "/assets/media/img/play.svg";
    }
  });

  // var videoItems = document.querySelectorAll(".videoItem");
  // videoItems.forEach((videoItem) => {
  //   videoItem.addEventListener("click", (e) => {
  //     e.stopPropagation();
  //     let src = videoItem.querySelector(".video-src").src;
  //     CurrVideo.src = src;
  //     play.src = "/assets/media/img/play.svg";
  //     document.querySelector(".circle").style.left = "0";

  //     // localStorage.setItem("video", JSON.stringify({ Src: CurrVideo.src }));
  //   });
  // });
  // Add an event listener for hamburger button
  document.querySelector(".hamburger").addEventListener("click", () => {
    document.querySelector(".left").style.left = "0";
  });
  // Add an event listener for close button
  document.querySelector("#close").addEventListener("click", () => {
    document.querySelector(".left").style.left = "-120%";
  });
  
  // Listen for timeupdate event
  CurrVideo.addEventListener("timeupdate", () => {
    document.querySelector(".videoTime").innerHTML = `${secondsToMinutesSeconds(
      CurrVideo.currentTime
    )} / ${secondsToMinutesSeconds(CurrVideo.duration)}`;
    document.querySelector(".circle").style.left =
      (CurrVideo.currentTime / CurrVideo.duration) * 100 + "%";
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
        document.querySelector(".volume>img").src = document
          .querySelector(".volume>img")
          .src.replace("mute.svg", "volume.svg");
      }
    });

  // Add event listener to mute the track
  document.querySelector(".volume>img").addEventListener("click", (e) => {
    if (e.target.src.includes("volume.svg")) {
      e.target.src = e.target.src.replace("volume.svg", "mute.svg");
      CurrVideo.volume = 0;
      document
        .querySelector(".range")
        .getElementsByTagName("input")[0].value = 0;
    } else {
      e.target.src = e.target.src.replace("mute.svg", "volume.svg");
      CurrVideo.volume = 0.1;
      document
        .querySelector(".range")
        .getElementsByTagName("input")[0].value = 10;
    }
  });
}
mainVideos();

const video = document.getElementById("video");
const startTimeInput = document.getElementById("startTime");
const endTimeInput = document.getElementById("endTime");

function trimVideo() {
  const startTime = parseFloat(startTimeInput.value);
  const endTime = parseFloat(endTimeInput.value);

  if (startTime >= 0 && endTime > startTime && endTime <= video.duration) {
    video.currentTime = startTime;
    // video.play();

    setTimeout(() => {
      video.pause();
      play.src = "/assets/media/img/play.svg";
      video.currentTime = endTime;
    }, (endTime - startTime) * 1100);
    modalHide();
  } else {
    alert("Please enter valid start and end times.");
  }
}
function modalHide() {
  console.log("modalHide");
  $("#exampleModalCenter").modal("hide");
}

let filesDone = 0;
let filesToDo = 0;
let progressBar = document.getElementById("progress-bar");
let uploadProgress = [];

let dropArea = document.getElementById("drop-area");
["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

["dragenter", "dragover"].forEach((eventName) => {
  dropArea.addEventListener(eventName, highlight, false);
});

["dragleave", "drop"].forEach((eventName) => {
  dropArea.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
  dropArea.classList.add("highlight");
}

function unhighlight(e) {
  dropArea.classList.remove("highlight");
}

dropArea.addEventListener("drop", handleDrop, false);

function handleDrop(e) {
  let dt = e.dataTransfer;
  let files = dt.files;

  handleFiles(files);
}

function handleFiles(files) {
  files = [...files];
  initializeProgress(files.length);
  files.forEach(uploadFile);
  files.forEach(previewFile);
}

function uploadFile(file, i) {
  let url = "YOUR URL HERE";
  let xhr = new XMLHttpRequest();
  let formData = new FormData();
  xhr.open("POST", url, true);

  xhr.upload.addEventListener("progress", function (e) {
    updateProgress(i, (e.loaded * 100.0) / e.total || 100);
  });

  xhr.addEventListener("readystatechange", function (e) {
    if (xhr.readyState == 4 && xhr.status == 200) {
      // Done. Inform the user
    } else if (xhr.readyState == 4 && xhr.status != 200) {
      // Error. Inform the user
    }
  });

  formData.append("file", file);
  xhr.send(formData);
}

function initializeProgress(numFiles) {
  progressBar.value = 0;
  uploadProgress = [];

  for (let i = numFiles; i > 0; i--) {
    uploadProgress.push(0);
  }
}

function updateProgress(fileNumber, percent) {
  uploadProgress[fileNumber] = percent;
  let total =
    uploadProgress.reduce((tot, curr) => tot + curr, 0) / uploadProgress.length;
  progressBar.value = total;
}
let count = 0;
function previewFile(file) {
  let reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onloadend = function () {
    let video = document.getElementById("video");
    video.src = reader.result;
    document.querySelector(".circle").style.left = "0%";
    play.src = "/assets/media/img/play.svg";
    document.getElementById("gallery").appendChild(video);
    // let seekbar = document.querySelector(".seekbar");
    // seekbar.style.backgroundImage = "url('assets/media/img/seekbarimg-mp4.png')";
    // seekbar.style.backgroundSize = 'contain'
    // createNewSeekBar();

    // video.classList.add('videoItem')
    // video.style.marginBottom = '10px';
    // video.preload = 'auto';
    // // video.getElementsByClassName('videoItem')
    // // video.setAttribute('id', 'gallery')

    // let source = document.createElement('source');
    // source.src = reader.result;
    // source.classList.add('video-src')
    // source.type = 'video/mp4';
    // video.appendChild(source);
  };
}
// function createNewSeekBar() {
//   let div = document.createElement("div");
//   div.classList.add("seekbar-2"); // You can keep the class name as "seekbar" for all seek bars if you want
//   document.querySelector(".seekbar").appendChild(div); // Assuming ".seekbar-container" is the container where you want to append the seek bars
// }
