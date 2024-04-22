<img class="invert" width="34" src="/assets/media/img/music.svg" alt="">
            
                            <div class="info d-flex justify-content-between align-items-center">
                                <div class="ml-2"> ${song.slice(31, 90).replaceAll("%", " ").replaceAll("20", " ")}</div>
                                 <img class="invert" id="play2"  width="28" src="/assets/media/img/play.svg" alt="">
                            </div>
                          </li>`;  var playList = document.querySelector("#playList")
    var play2 = document.getElementById("play2");
    // Attach an event listener to play, next and previous
    playList.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.src = songs[0];
            console.log(currentSong);
            currentSong.play();
            CurrVideo.play();
            play2.src = "/assets/media/img/pause.svg";
            play.src = "/assets/media/img/pause.svg";
        } else {
            currentSong.pause();
            CurrVideo.pause();
            play2.src = "/assets/media/img/play.svg";
            play.src = "/assets/media/img/play.svg";
        }
    });