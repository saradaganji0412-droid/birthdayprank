const videoPage=document.getElementById("videoPage");
const prankVideo=document.getElementById("prankVideo");
const btn=document.getElementById("openBtn");

const leftPopper = document.getElementById("leftPopper");
const rightPopper = document.getElementById("rightPopper");

let escape=true;

btn.style.left="50%";
btn.style.top="55%";
btn.style.transform="translate(-50%, -50%)";

btn.addEventListener("mouseover",moveButton);

btn.addEventListener("click",moveButton);

function moveButton(){

if(!escape) return;

let x=Math.random()*(window.innerWidth-180);

let y=Math.random()*(window.innerHeight-100);

btn.style.left=x+"px";

btn.style.top=y+"px";

}

function showVideo() {

    document.getElementById("start").style.display = "none";

    videoPage.style.display = "flex";

    prankVideo.currentTime = 0;

    prankVideo.play().catch(error => {
        console.log("Video play failed:", error);
    });

}


setTimeout(()=>{

    escape=false;

    showVideo();

},30000);

function showCard(){

    prankVideo.pause();

    videoPage.style.display="none";

    document.getElementById("card").style.display="block";

    document.getElementById("song").play();

    leftPopper.style.opacity="1";
    rightPopper.style.opacity="1";

    confetti({
        particleCount:200,
        spread:100,
        startVelocity:55,
        angle:60,
        origin:{x:0.22,y:0.55},
        scalar:1.3
    });

    confetti({
        particleCount:200,
        spread:100,
        startVelocity:55,
        angle:120,
        origin:{x:0.78,y:0.55},
        scalar:1.3
    });

    setTimeout(()=>{

        leftPopper.style.opacity="0";
        rightPopper.style.opacity="0";

    },1000);

}

prankVideo.onended = function () {

    prankVideo.pause();

    prankVideo.currentTime = 0;

    showCard();

};
