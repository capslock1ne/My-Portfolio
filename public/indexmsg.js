document.addEventListener("DOMContentLoaded", function () {
  const cardContainer = document.getElementById("cardContainer");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  let currentIndex = 0;
  const slideGap = 20;
  const cardWidth = 320 + slideGap;
  const totalItems = cardContainer.children.length;

  const step = 1; 

  nextBtn.addEventListener("click", function () {
    const maxIndex = totalItems - step;
    if (currentIndex < maxIndex) {
      currentIndex += step;
      cardContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
  });

  prevBtn.addEventListener("click", function () {
    if (currentIndex > 0) {
      currentIndex -= step;
      cardContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
    }
  });
});



  
  
 document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("modal");
    const msgBtn = document.getElementById("msg-btn");
    const cancelBtn = document.querySelector(".cancelbtn");
    const closeBtn = document.querySelector(".close");
    const popUp = document.querySelector(".pops-up-msg-container");

    msgBtn.addEventListener("click", function (){
         modal.classList.add("active");
         modal.style.display = "block";
         popUp.style.display = "none";
    });
 
    cancelBtn.addEventListener("click", function(){
        modal.classList.remove("active");
    });

    closeBtn.addEventListener("click", function(){
        modal.classList.remove("active");
    });


    window.addEventListener("click", function (event) {
        if (event.target === modal) {
          modal.classList.remove("active");
        }
      });
  });



  document.addEventListener("DOMContentLoaded", function () {


     const designImages = [
        "Images/samurai (1).png",
        "Images/quote.png",
        "Images/design-3.jpg",
        "Images/design-4.jpg"
      
      ];

      let currentImage = 0;
 
      const showModalbtn = document.getElementById("showModal"); 
      const modalContainer = document.querySelector(".graphic-design-modal");
      const sliderImg = document.querySelector(".slider-image img");
      const prevBtn = document.querySelector(".slider-btn.prev");
      const nextBtn = document.querySelector(".slider-btn.next");
      const closeModal = document.querySelector(".close-modal");
 

       showModalbtn.addEventListener("click", function () {

        modalContainer.classList.add("active");

       });

      function showImage(index) {

        currentImage = (index + designImages.length) % designImages.length;

        sliderImg.src = designImages[currentImage];

      }


        prevBtn.addEventListener("click", () => {
          showImage(currentImage - 1);
        });

        nextBtn.addEventListener("click", () => {
          showImage(currentImage + 1);
        });

        

      closeModal.addEventListener("click", function () {
          modalContainer.classList.remove("active");
      });




      


  });


 document.addEventListener("DOMContentLoaded", function () {

    const images = document.querySelectorAll(".slider-image img");
    const lightBox = document.getElementById("lightbox");
    const fullScreen = document.getElementById("fullscreen-image");
    const closeLight = document.querySelector(".close-lightbox");

    // Open fullscreen image
    images.forEach(image => {
        image.addEventListener("click", () => {
            fullScreen.src = image.src;
            fullScreen.alt = image.alt;

            lightBox.style.display = "flex";
            document.body.style.overflow = "hidden";
        });
    });

    // Close button
    closeLight.addEventListener("click", closeLightbox);

    // Close when clicking outside the image
    lightBox.addEventListener("click", (e) => {
        if (e.target === lightBox) {
            closeLightbox();
        }
    });

    // Close with Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeLightbox();
        }
    });

    function closeLightbox() {
        lightBox.style.display = "none";
        fullScreen.src = "";
        document.body.style.overflow = "";
    }

});