const cardContainer = document.getElementById("card-container");
const deleteBtn = document.getElementById("delete-btn");

cardContainer.addEventListener("click", (e) => {
  const cartBtn = e.target.closest(".btn");
  if (cartBtn) {
    const card = e.target.closest(".card");

    const cartImg = card.querySelector("img").src;
    const cartTitle = card.querySelector(".cart-title").textContent;
    const cartPrice = card.querySelector("#cart-price").textContent;
    const quantity = document.getElementById("quantity").innerText;

    const asidePrice = document.getElementById("aside-price").innerText;
    const currentPrice = Number(cartPrice) + Number(asidePrice);

    const totalDownPrice = Number(quantity) + 1;
    document.getElementById("quantity").innerText = totalDownPrice;

    document.getElementById("aside-price").innerText = currentPrice.toFixed(2);

    // Aside Cart
    const asideContainer = document.getElementById("aside-cart");
    asideContainer.innerHTML += `
      <div
          class="bg-[#F4F1F1] flex items-center my-3 justify-around py-3 rounded-lg"
        >
            <img src="${cartImg}" alt="" class="h-20 md:h-28" />
            <div>
              <h3 class="md:text-xl font-bold md:font-semibold mb-3">${cartTitle}</h3>
              <p class="text-gray-500 md:text-lg"><span>${cartPrice} </span>TK</p>
            </div>
        </div>
    `;
  }
});

deleteBtn.addEventListener("click", () => {
  const asideContainer = document.getElementById("aside-cart");
  document.getElementById("aside-price").innerText = 0;
  document.getElementById("quantity").innerText = 0;

  asideContainer.innerHTML = "";
});
