document.querySelectorAll(".product-card").forEach(function (productCard) {
  const button = productCard.querySelector(".product-card__button");

  button.addEventListener("click", function () {
    console.log(button.dataset.title);
  });
});

document.querySelectorAll(".filter").forEach(function (filter) {
  const checkboxes = filter.querySelectorAll(".filter__checkbox");

  checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
      const selectedBrands = [];

      checkboxes.forEach(function (item) {
        if (item.checked) {
          selectedBrands.push(item.value);
        }
      });

      console.log(selectedBrands);
    });
  });
});

document.querySelectorAll(".pagination").forEach(function (pagination) {
  const items = pagination.querySelectorAll(".pagination__item");

  items.forEach(function (item) {
    item.addEventListener("click", function () {
      items.forEach(function (button) {
        button.classList.remove("pagination__item_current");
      });

      item.classList.add("pagination__item_current");
    });
  });
});
