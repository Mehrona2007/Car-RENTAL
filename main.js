const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobilMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});



/*-----------------Button--------------------------*/

 const openBtn = document.getElementById("openFormBtn");
  const closeBtn = document.getElementById("closeFormBtn");
  const form = document.getElementById("bookingForm");
  const overlay = document.getElementById("overlay");

  openBtn.addEventListener("click", () => {
    form.classList.remove("hidden");
    overlay.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    form.classList.add("hidden");
    overlay.classList.add("hidden");
  });

  overlay.addEventListener("click", () => {
    form.classList.add("hidden");
    overlay.classList.add("hidden");
  });



/*--------------------------------video---------*/


  function playVideo() {
    const video = document.getElementById("myVideo");
    video.play();
    video.setAttribute("controls", "controls");
  }

