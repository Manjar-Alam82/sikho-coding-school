function openSchool() {
    window.open(
        "https://manjaralam.netlify.app/",
        "_blank"
    );
}

/* ---------- PRODUCT CODE ---------- */

const products = [
    {
        name: "Full-stack Complete Course",
        price: 4999,
        img: "https://i.pinimg.com/originals/af/ec/71/afec71040217224f194756321ffbfc00.jpg"
    },
    {
        name: "CSS Animation Mastery",
        price: 699,
        img: "https://www.onlinecoursereport.com/wp-content/uploads/2020/06/shutterstock_1150510607-2048x1024.jpg"
    },
    {
        name: "JavaScript Advanced",
        price: 999,
        img: "https://d3mxt5v3yxgcsr.cloudfront.net/courses/17225/course_17225_image.png"
    },
    {
        name: "Web development Pro",
        price: 2099,
        img: "https://thumbs.dreamstime.com/b/web-development-coding-programming-internet-technology-business-concept-web-development-coding-programming-internet-technology-121903546.jpg"
    },
    {
        name: " Fronetnd-development",
        price: 1199,
        img: "https://lampinstitute.in/wp-content/uploads/2023/04/Front-end-developement-course-1.png"
    },
    {
        name: "React full-course",
        price: 799,
        img: "https://i.ytimg.com/vi/m0lz23eDgq4/maxresdefault.jpg"
    },
     {
        name: "Data-science Full-course",
        price: 799,
        img: "https://i.ytimg.com/vi/RkVjM0SRkMs/maxresdefault.jpg"
    },
    {
        name: "taiwind css course",
        price: 799,
        img: "https://d3f1iyfxxz8i1e.cloudfront.net/courses/course_image/1fb3550f49a1.png"
    },
    {
        name: "HTML Full-course",
        price: 799,
        img: "https://i.ytimg.com/vi/I2RiOvfrnFo/maxresdefault.jpg"
    },
];

const productContainer = document.getElementById("productContainer");
const cartItems = document.getElementById("cartItems");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

products.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="card-content">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
        </div>
    `;
    productContainer.appendChild(card);
});

function addToCart(index) {
    cart.push(products[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    cartItems.innerHTML = "";
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);
    });
}
renderCart();

/* Dark Mode */
document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};
