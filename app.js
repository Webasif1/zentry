'use strict';


const nextBtn = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video')

const movieList = ['assets/video/hero-1.mp4','assets/video/hero-2.mp4','assets/video/hero-3.mp4','assets/video/hero-4.mp4'];

let index = 0;

nextBtn.addEventListener('click', ()=> {
  index++;
  video.src = movieList[index];

  if(index === 3){
    index = -1;
  }
})

const nowTime = document.querySelector('.now-time');
let now = new Date();
let year = now.getFullYear();
console.log(year);

nowTime.textContent = year;
