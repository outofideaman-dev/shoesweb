document.addEventListener("DOMContentLoaded", function () {
    const loginImg = document.getElementById("product-checkout-img");
    if (loginImg) {
      loginImg.addEventListener("mouseenter", () => {
        loginImg.src = "pic/Homepage/product_hover.png";
      });
      loginImg.addEventListener("mouseleave", () => {
        loginImg.src = "pic/Homepage/product_default.png";
      });
    }
  });

document.addEventListener("DOMContentLoaded", function () {
const loginImg = document.getElementById("recruit-button-img");
if (loginImg) {
    loginImg.addEventListener("mouseenter", () => {
    loginImg.src = "pic/Homepage/recruit_hover.png";
    });
    loginImg.addEventListener("mouseleave", () => {
    loginImg.src = "pic/Homepage/recruit_default.png";
    });
}
});


