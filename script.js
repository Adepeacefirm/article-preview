const shareImg = document.getElementById("share-img");
const shareClick = document.querySelector(".share-click");
shareImg.addEventListener("click", () => {
  shareClick.classList.toggle("no-display");
});
