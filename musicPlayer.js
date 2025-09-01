
const songText=document.querySelector('.songText');
const icon=document.querySelector('.icon');
const audio=document.querySelector('.audio');
const fileInput=document.querySelector('.fileInput');
let isplaying=false;

fileInput.addEventListener('change',()=>{
  const selectedFile=fileInput.files[0];

  if(selectedFile){
    const fileURL=URL.createObjectURL(selectedFile);
    audio.src=fileURL;
    songText.textContent=selectedFile.name;
    icon.textContent = "▶";
    isplaying=false;
  }
})

icon.addEventListener('click',()=>{
  if(!audio.src){alert('Please select music');return;}

  if(isplaying){audio.pause();
    icon.textContent="▶";}
    else{audio.play();icon.textContent = "❚❚";}

     isplaying = !isplaying;
})

  