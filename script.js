let currentIndex = 0;
const items = document.querySelectorAll('.carousel-item');
const totalItems = items.length;

function showImage(index) {
  items.forEach((item, i) => {
    item.classList.remove('active'); 
    if (i === index) {
      item.classList.add('active'); 
    }
  });
}


function showNext() {
  currentIndex = (currentIndex + 1) % totalItems; 
  showImage(currentIndex);
}


function showPrev() {
  currentIndex = (currentIndex - 1 + totalItems) % totalItems; 
  showImage(currentIndex);
}


showImage(currentIndex);


document.querySelector('.carousel-control-next').addEventListener('click', showNext);
document.querySelector('.carousel-control-prev').addEventListener('click', showPrev);
