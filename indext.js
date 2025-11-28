const nextIcon = document.querySelector(".next");
const prevIcon = document.querySelector(".prev");
const allImages = document.querySelectorAll("img");
const imageContainer = document.querySelector(".image-container");

let currentImg = 0;
let timeout;



nextIcon.addEventListener("click", () => {
  currentImg++;
  clearTimeout(timeout);
  updateImg();
});

prevIcon.addEventListener("click", () => {
  currentImg--;
  clearTimeout(timeout);
  updateImg();
});





function updateImg() {
  if (currentImg > allImages.length -1) {
    currentImg = 0;
  } else if (currentImg < 0) {
    currentImg = allImages.length -1;
  }
  imageContainer.style.transform = `translateX(-${(currentImg) * 100}%)`;
  timeout = setTimeout(() => {
    currentImg++;
    updateImg();
  }, 3000);
}
updateImg();