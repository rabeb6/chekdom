document.addEventListener("DOMContentLoaded", () => {
    const cart = document.querySelector(".cart"); // Assuming this wraps all cart items
    const totalElement = document.querySelector("#total-price");

    // Helper to calculate total
    function updateTotal() {
      const items = document.querySelectorAll(".cart-item");
      let total = 0;

      items.forEach((item) => {
        const price = parseFloat(item.querySelector(".item-price").textContent.replace("$", ""));
        const quantity = parseInt(item.querySelector(".quantity").textContent);
        total += price * quantity;
      });

      totalElement.textContent = `$${total.toFixed(2)}`;
    }

    // Add event listeners to all current items
    function setupItem(item) {
      const plusBtn = item.querySelector(".plus-btn");
      const minusBtn = item.querySelector(".minus-btn");
      const quantityDisplay = item.querySelector(".quantity");
      const deleteBtn = item.querySelector(".delete-btn");
      const likeBtn = item.querySelector(".like-btn");

      plusBtn.addEventListener("click", () => {
        let qty = parseInt(quantityDisplay.textContent);
        quantityDisplay.textContent = ++qty;
        updateTotal();
      });

      minusBtn.addEventListener("click", () => {
        let qty = parseInt(quantityDisplay.textContent);
        if (qty > 1) {
          quantityDisplay.textContent = --qty;
          updateTotal();
        }
      });

      deleteBtn.addEventListener("click", () => {
        item.remove();
        updateTotal();
      });

      likeBtn.addEventListener("click", () => {
        likeBtn.classList.toggle("liked"); // Add CSS to change color for .liked
      });
    }

    // Initialize all cart items
    const items = document.querySelectorAll(".cart-item");
    items.forEach(setupItem);

    // Initial total calculation
    updateTotal();
  });