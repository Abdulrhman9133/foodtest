let productsContainer = document.getElementById("productsContainer");

fetch("https://dummyjson.com/products")
.then((res)=>res.json())

.then((data)=>{

    data.products.slice(0,12).forEach((product)=>{

        let category = "burger";

        if(product.category.includes("groceries")){
            category = "drink";
        }

        if(product.title.toLowerCase().includes("chicken")){
            category = "chicken";
        }

        productsContainer.innerHTML += `

        <div class="col-lg-4 col-md-6 product-item"
            data-category="${category}">

            <div class="card food-card border-0 shadow-lg h-100">

                <img src="${product.thumbnail}"
                    class="card-img-top">

                <div class="card-body text-center">

                    <h3 class="fw-bold">
                        ${product.title}
                    </h3>

                    <p class="text-secondary">
                        ${product.description.slice(0,70)}
                    </p>

                    <h4 class="text-warning fw-bold mb-4">
                        $${product.price}
                    </h4>

                    <button class="btn btn-warning rounded-pill px-4">
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

        `;

    });

    filterProducts();

});

function filterProducts(){

    let buttons = document.querySelectorAll(".filter-btn");

    let cards = document.querySelectorAll(".product-item");

    buttons.forEach((btn)=>{

        btn.addEventListener("click",()=>{

            buttons.forEach((b)=>{

                b.classList.remove("btn-warning");

                b.classList.add("btn-outline-warning");

            });

            btn.classList.remove("btn-outline-warning");

            btn.classList.add("btn-warning");

            let filter = btn.dataset.filter;

            cards.forEach((card)=>{

                if(filter === "all"){

                    card.style.display = "block";

                }

                else if(card.dataset.category === filter){

                    card.style.display = "block";

                }

                else{

                    card.style.display = "none";

                }

            });

        });

    });

}







