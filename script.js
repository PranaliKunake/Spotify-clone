let play=document.getElementById('play');
let progressBar = document.getElementById("progressBar");
let audio = new Audio('audio/1.mp3');
let Image = document.getElementsByClassName("Image");


let currentSong = 1;

play.addEventListener('click',()=>{
    if(audio.paused || audio.currentTime == 0){
        audio.play();
        play.classList.remove('fa-circle-play');
        play.classList.add('fa-circle-pause');
    }else{
        audio.pause();
        play.classList.remove('fa-circle-pause');
        play.classList.add('fa-circle-play');
    }
});

audio.addEventListener('timeupdate',()=>{
    let progress = (audio.currentTime/audio.duration) * 100;
    progressBar.value= progress;
    progressBar.style.background = `linear-gradient(to right,#177200ff ${progress}%,rgb(50, 54, 50) ${progress}%)`;
})

progressBar.addEventListener('input',function(){
    let value = this.value;
    this.style.background = `linear-gradient(to right,#177200ff ${value}%,#rgb(50,54,50) ${value}%)`;
    audio.currentTime = (progressBar.value * audio.duration) / 100;


});

let playMusic = Array.from(document.getElementsByClassName("playmusic"));

makeAllPlay = ()=>{
    playMusic.forEach((element)=>{
        element.classList.remove("fa-circle-pause");
        element.classList.add("fa-circle-play"); 
    })
}
playMusic.forEach((element) =>{
    element.addEventListener('click', (e) =>{
        makeAllPlay();
        e.target.classList.remove("fa-circle-play");
        e.target.classList.add("fa-circle-pause");
        play.classList.remove('fa-circle-play');
        play.classList.add("fa-circle-pause");

        index =parseInt(e.target.id);
        currentSong =index;
        audio.src=`audio/${index}.mp3`;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    })
});

let allMusic = Array.from(document.getElementsByClassName("music-card"));


playNextSong = () =>{
        let nextSong = (currentSong+1) % playMusic.length;
        currentSong = nextSong == 0 ? 18 : nextSong;
        audio.src= `audio/${currentSong}.mp3`;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
}

playPrevSong =() => {
    let prevSong = (currentSong - 1);
    currentSong = prevSong == 0 ? 18 : prevSong;
    audio.src= `audio/${currentSong}.mp3`;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
}

let forward = document.getElementById('forward');
let backward = document.getElementById('backward');
let shuffle = document.getElementById("shuffle");
let repeat = document.getElementById("repeat");
let nowBar = document.querySelector(".now-bar");

let songOnRepeat = false;
let songOnShuffle = false;

function shuffleSongs(originalOrder){
    order = [...originalOrder];
    for(i= order -1; i>0; i--){
        let j =Math.floor((Math.random) * (i+1));
        [order[i], order[j]] = [order[j],order[i]];
    }
    return order;
}

function updateNowBar (){
    // nowBar.getElementsByTagName('img')[0].src= order[currentSong-1].songImage;
    // nowBar.getElementsByClassName('img-title-info')[0].innerText = order[currentSong-1].songName;
    // nowBar.getElementsByClassName('img-des-info')[0].innerText = order[currentSong-1].songDes;
    
    Image.src=`Image/1.jpg`;
}

shuffle.addEventListener("click",()=>{
    if(!songOnShuffle){
        songOnShuffle = true;
        songOnRepeat = false;
        shuffle.classList.add('active');
        repeat.classList.remove('active');
    }
    else{
        songOnShuffle = false;
        shuffle.classList.remove('active');
    }
});

repeat.addEventListener("click",()=>{
    if(!songOnRepeat){
        songOnRepeat = true;
        songOnShuffle = false;
        repeat.classList.add('active');
        shuffle.classList.remove('active');
    }
    else{
        songOnRepeat = false;
        repeat.classList.remove('active');
    }
});




forward.addEventListener("click",() =>{
    playNextSong();
})


audio.addEventListener('ended', ()=>{
    playNextSong();
})

backward.addEventListener("click",()=>{
    playPrevSong();
});
