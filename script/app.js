const productsCitybazar = [
    {
        id: 1,
        image: "https://chaldn.com/_mpimage/gala-apple-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D114751&q=best&v=1&m=400&webp=1",
        name: "China Fuji Apple",
        description: "1 kg of the product will contain 7pcs-9 pcs of Apple",
        price: "350.00",
    },
    {
        id: 2,
        image: "https://www.homedelivery.nineshop.com.bd/public/uploads/all/etEm7pjGMMF1HmUiex1huY403koyb0nU9vtaPL6I.webp",
        name: "Shagor Kola (Banana Sagor)",
        description: "1 kg of the product will contain 12 pcs of kola",
        price: "69.00",
    },
    {
        id: 3,
        image: "https://chaldn.com/_mpimage/paka-pape-50-gm-thai-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D131627&q=best&v=1&m=400&webp=1",
        name: "Paka Pape",
        description: "1 kg of the product will contain 2 pcs of pape",
        price: "120.00",
    },
    {
        id: 4,
        image: "https://chaldn.com/_mpimage/komola-orange-imported-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D64292&q=best&v=1&m=400&webp=1",
        name: "Komola (Orange)",
        description: "1 kg of the product will contain 7pcs -8pcs of oranges",
        price: "340.00",
    },
    {
        id: 5,
        image: "https://chaldn.com/_mpimage/guava-premium-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D67818&q=best&v=1&m=400&webp=1",
        name: "Guava Premium ",
        description: "1 kg of the product will contain 6pcs-7pcs of guava",
        price: "85.00",
    },
    {
        id: 6,
        image: "https://chaldn.com/_mpimage/dragon-fruit-local-50-gm-1-kg?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D93407&q=best&v=1&m=400&webp=1",
        name: "Dragon Fruit Local",
        description: "1 kg of the product will contain 5pcs-6pcs of dragon",
        price: "200.00",
    },
    {
        id: 7,
        image: "https://chaldn.com/_mpimage/lal-angur-red-grapes-12-gm-250-gm?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D26171&q=best&v=1&m=400&webp=1",
        name: "Lal Angur (Red Grapes)",
        description: "1 kg of the product will contain of 80pcs-100pcs of Grapes",
        price: "290.00",
    },
    {
        id: 8,
        image: "https://chaldn.com/_mpimage/dalim-pomegranate-2-pcs?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D28589&q=best&v=1&m=400&webp=1",
        name: "Dalim (Pomegranate)",
        description: "1 kg of the product will contain 4pcs-5pcs of Dalim",
        price: "340.00",
    },
    {
        id: 9,
        image: "https://chaldn.com/_mpimage/nutrilife-apple-juice-160-ml?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D148679&q=best&v=1&m=400&webp=1",
        name: "Nutrilife Apple Juice",
        description: "1000 ml NutriLife Apple Juice",
        price: "330.00",
    },
    {
        id: 10,
        image: "https://chaldn.com/_mpimage/nutrilife-orange-juice-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D148780&q=best&v=1&m=400&webp=1",
        name: "Nutrilife Orange Juice",
        description: "1000 ml NutriLife Orange Juice",
        price: "280.00",
    },
    {
        id: 11,
        image: "https://chaldn.com/_mpimage/fontana-pineapple-juice-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D162044&q=best&v=1&m=400&webp=1",
        name: "Fontana Pineapple Juice",
        description: "Pineapple Juice (1Ltr)refreshing drink",
        price: "270.00",
    },
    {
        id: 12,
        image: "https://chaldn.com/_mpimage/nutrilife-guava-juice-1-ltr?src=https%3A%2F%2Feggyolk.chaldal.com%2Fapi%2FPicture%2FRaw%3FpictureId%3D153632&q=best&v=1&m=400&webp=1",
        name: "Nutrilife Guava Juice",
        description: "Guavas Juice (1Ltr) Vitamin C refreshing drink",
        price: "290.00",
    },

]

const productsSection = document.getElementById("productsCitybazar");

function displayProducts() {
    productsCitybazar.forEach((product) => {
        const productElem = document.createElement("div");
        // console.log(product);
        productElem.innerHTML = `
        <image class="product-image" src="${product.image}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <h3>${product.price}</h3>
        <button>Add to Cart</button>

        `,

            productsSection.appendChild(productElem);
    });
}


displayProducts();

// console.log(productsCitybazar);