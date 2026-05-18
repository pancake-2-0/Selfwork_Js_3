import { get_data } from "./script.js";

const btn = document.querySelector("#btn");
const wrapper = document.querySelector("#wrapper");
const loader = document.querySelector("#loader");

const get_products = async () => {
  const data = await get_data();
  wrapper.innerHTML = "";
  data.forEach((product) => {
    const div = document.createElement("div");
    div.innerHTML = `
        <p>Category: ${product.category}</p>
        <p>Name: ${product.name}</p>
        <p>Price: ${product.price}</p>
        <hr>
        `;
    wrapper.appendChild(div);
  });
};

btn.addEventListener("click", () => {
  get_products();
});

setTimeout(() => {
  loader.style.display = "none";
}, 3000);
