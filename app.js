const previousItem = document.querySelector(".sliderButtonPrevious")
const nextItem = document.querySelector(".sliderButtonNext")
const menuItems = document.querySelectorAll(".menu-item")
const wrapper = document.querySelector(".wrapper")

const promotions = [
    {
        id: 1,
        title: "Suits",
        products: [
            {
                title: "Grey Suit",
                code: "blackjacket01",
                regularPrice: 349,
                lowerPrice: 169,
                img: "./img/products/jacket/vecteezy_soft-black-suit-with-tie-hd_28252549_595.png",
                imgSrc: "https://www.vecteezy.com/free-png/suit",
                srcDescription: "Suit PNGs by Vecteezy",
            },
            {
                title: "Grey Suit",
                code: "blackjacket02",
                regularPrice: 299,
                lowerPrice: 119,
                img: "./img/products/jacket/vecteezy_soft-black-suit-with-tie-hd_28252549_595.png",
                imgSrc: "https://www.vecteezy.com/free-png/suit",
                srcDescription: "Suit PNGs by Vecteezy",
            },
            {
                title: "Grey Suit",
                code: "blackjacket03",
                regularPrice: 319,
                lowerPrice: 129,
                img: "./img/products/jacket/vecteezy_soft-black-suit-with-tie-hd_28252549_595.png",
                imgSrc: "https://www.vecteezy.com/free-png/suit",
                srcDescription: "Suit PNGs by Vecteezy",
            },
        ],
    },
    {
        id: 2,
        title: "Shirts",
        products: [
            {
                title: "White Shirt",
                code: "whiteshirt01",
                regularPrice: 349,
                lowerPrice: 129, 
                img: "./img/products/shirt/vecteezy_isolated-white-t-shirt-front_8847320_223.png",
                imgSrc: "https://www.vecteezy.com/free-png/tshirt",
                srcDescription: "Tshirt PNGs by Vecteezy",
            },
            {
                title: "White Shirt",
                code: "whiteshirt02",
                regularPrice: 319,
                lowerPrice: 119,
                img: "./img/products/shirt/vecteezy_isolated-white-t-shirt-front_8847320_223.png",
                imgSrc: "https://www.vecteezy.com/free-png/tshirt",
                srcDescription: "Tshirt PNGs by Vecteezy",
            },
            {
                title: "White Shirt",
                code: "whiteshirt03",
                regularPrice: 299,
                lowerPrice: 99,
                img: "./img/products/shirt/vecteezy_isolated-white-t-shirt-front_8847320_223.png",
                imgSrc: "https://www.vecteezy.com/free-png/tshirt",
                srcDescription: "Tshirt PNGs by Vecteezy",
            },
        ],
    },
    {
        id: 3,
        title: "Pants",
        products: [
            {
                title: "Black Pants",
                code: "blackpants01",
                regularPrice: 149,
                lowerPrice: 99,
                img: "./img/products/pants/vecteezy_trousers-icon-sign-symbol-design_10145527_882.png",
                imgSrc: "https://www.vecteezy.com/free-png/short",
                srcDescription: "Short PNGs by Vecteezy",
            },
            {
                title: "Black Pants",
                code: "blackpants01",
                regularPrice: 149,
                lowerPrice: 79,
                img: "./img/products/pants/vecteezy_trousers-icon-sign-symbol-design_10145527_882.png",
                imgSrc: "https://www.vecteezy.com/free-png/short",
                srcDescription: "Short PNGs by Vecteezy",
            },
            {
                title: "Black Pants",
                code: "blackpants01",
                regularPrice: 149,
                lowerPrice: 69,
                img: "./img/products/pants/vecteezy_trousers-icon-sign-symbol-design_10145527_882.png",
                imgSrc: "https://www.vecteezy.com/free-png/short",
                srcDescription: "Short PNGs by Vecteezy",
            },
        ],
    },
    {
        id: 4,
        title: "Turtleneck",
        products: [
            {
                title: "Grey Turtleneck",
                code: "greyturtleneck01",
                regularPrice: 149,
                lowerPrice: 59,
                img: "./img/products/turtleneck/vecteezy_woolen-warm-knitted-sweater-illustration-winter-autumn-element_16548592_195.png",
                imgSrc: "https://www.vecteezy.com/free-png/sweater",
                srcDescription: "Sweater PNGs by Vecteezy",
            },
            {
                title: "Grey Turtleneck",
                code: "greyturtleneck01",
                regularPrice: 199,
                lowerPrice: 89,
                img: "./img/products/turtleneck/vecteezy_woolen-warm-knitted-sweater-illustration-winter-autumn-element_16548592_195.png",
                imgSrc: "https://www.vecteezy.com/free-png/sweater",
                srcDescription: "Sweater PNGs by Vecteezy",
            },
            {
                title: "Grey Turtleneck",
                code: "greyturtleneck01",
                regularPrice: 139,
                lowerPrice: 99,
                img: "./img/products/turtleneck/vecteezy_woolen-warm-knitted-sweater-illustration-winter-autumn-element_16548592_195.png",
                imgSrc: "https://www.vecteezy.com/free-png/sweater",
                srcDescription: "Sweater PNGs by Vecteezy",
            },
        ],
    },
    {
        id: 5,
        title: "Shoes",
        products: [
            {
                title: "Red Shoes",
                code: "redshoes01",
                regularPrice: 199,
                lowerPrice: 99,
                img: "./img/products/shoes/vecteezy_shoes-watercolor-style-ai-generative_24806048_926.png",
                imgSrc: "https://www.vecteezy.com/free-png/shoe",
                srcDescription: "Shoe PNGs by Vecteezy",
            },
            {
                title: "Red Shoes",
                code: "redshoes01",
                regularPrice: 149,
                lowerPrice: 99,
                img: "./img/products/shoes/vecteezy_shoes-watercolor-style-ai-generative_24806048_926.png",
                imgSrc: "https://www.vecteezy.com/free-png/shoe",
                srcDescription: "Shoe PNGs by Vecteezy",
            },
            {
                title: "Black Shoes",
                code: "blackshoes01",
                regularPrice: 149,
                lowerPrice: 109,
                img: "./img/products/shoes/vecteezy_boot-isolated-on-transparent_23456600_941.png",
                imgSrc: "https://www.vecteezy.com/free-png/3d-rendering",
                srcDescription: "3d Rendering PNGs by Vecteezy",
            },
        ],
    },
    {
        id: 6,
        title: "Bags",
        products: [
            {
                title: "Black Bag",
                code: "blackshoes01",
                regularPrice: 149,
                lowerPrice: 119,
                img: "./img/products/bag/vecteezy_black-office-bag_13362871_140.png",
                imgSrc: "https://www.vecteezy.com/free-png/black",
                srcDescription: "Black PNGs by Vecteezy",
            },
            {
                title: "Black Bag",
                code: "blackshoes01",
                regularPrice: 149,
                lowerPrice: 129,
                img: "./img/products/bag/vecteezy_black-office-bag_13362871_140.png",
                imgSrc: "https://www.vecteezy.com/free-png/black",
                srcDescription: "Black PNGs by Vecteezy",
            },
            {
                title: "Black Bag",
                code: "blackshoes01",
                regularPrice: 99,
                lowerPrice: 49,
                img: "./img/products/bag/vecteezy_black-office-bag_13362871_140.png",
                imgSrc: "https://www.vecteezy.com/free-png/black",
                srcDescription: "Black PNGs by Vecteezy",
            },
        ],
    },
]

//SLIDER SECTION

let choosenWrapper = promotions[0]
let position = 0
const wrapperProducts = document.querySelectorAll(".wrapperItem")
const wrapperProductImg = document.querySelectorAll(".wrapperProductImg")
const wrapperProductLicense = document.querySelectorAll(".freeLicense")
const regularPrice = document.querySelectorAll(".regularPrice")
const lowerPrice = document.querySelectorAll(".newPrice")
const productName = document.querySelectorAll(".productName")


menuItems.forEach((item,index)=>{
   
    item.addEventListener("click", ()=>{

    //change the current wrapper
    choosenWrapper = promotions[index]
    
    //change the product image
    wrapperProductImg.forEach((item, index)=>{
        item.src = choosenWrapper.products[index].img
    })

    //change the picture license description
    wrapperProductLicense.forEach((item, index)=>{
        item.href = choosenWrapper.products[index].imgSrc
        item.textContent = choosenWrapper.products[index].srcDescription
    })

    //change the old price
    regularPrice.forEach((item, index)=>{
        item.textContent = choosenWrapper.products[index].regularPrice
    })

    //change the new price4
    lowerPrice.forEach((item, index)=>{
        item.textContent = choosenWrapper.products[index].lowerPrice
    })

    //change the product name
    productName.forEach((item, index)=>{
        item.textContent = choosenWrapper.products[index].title
    })
    })  
})

nextItem.addEventListener("click", ()=>{
    position--
    if(position === -3){position = 0}
    wrapper.style.transform = `translateX(${100 * position}vw)` 
})

previousItem.addEventListener("click", ()=>{
    position++
    if(position == 1){position = -2}
    wrapper.style.transform = `translateX(${100 * position}vw)`
})

//SHOP SECTION

const acc = document.querySelectorAll(".accordion")

acc.forEach((item, index)=>{
    item.addEventListener("click", ()=>{
        if (item.classList.contains("active")) {
            item.classList.remove("active")
        } else {
            acc.forEach((item, index)=>{
            item.classList.remove("active") 
        })
            item.classList.toggle("active")
        }
        
       
        let panel = item.nextElementSibling;
        
        //sprawdzamy czy kliknięta została włączona sekcja jesli tak
        //wyłączamy ją, jeśli nie wyłączamy wszystkie inne a włączamy klikniętą
        if (panel.style.display === "block") {
            panel.style.display = "none"
        } else {
            let otherPanels = document.querySelectorAll(".panel")
            otherPanels.forEach((item, index)=>{
            item.style.display = "none"
        })
            panel.style.display = "block"
        }
    })
})

const accfilter = document.querySelectorAll(".accordionFilter")

accfilter.forEach((item, index)=>{
    item.addEventListener("click", ()=>{

        item.classList.toggle("activeFilter")


        let panel = item.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none"
        } else {
            panel.style.display = "block"
        }
    })
})


/* SHOP SECTION */

let fromExpensive = document.getElementById("most_expensive");
let cheapest = document.getElementById("cheapest");






const shopSection = document.getElementById("shopSide");
let showAllProducts = document.querySelectorAll(".accordion");


// wyczyść sekcję shopSide przed wyrenderowaniem nowych
function clearProducts() {
    let productsToClear = document.querySelectorAll(".shopItem");
    
    productsToClear.forEach((item, index)=>{
        item.parentNode.removeChild(item);
    })
    
    let nodeToClear = document.querySelectorAll(".noMatch");

    nodeToClear.forEach((item, index)=>{
        item.parentNode.removeChild(item);
    })

}

// funkcja generująca komunikat o braku produktu
function noItemFound() {

    clearProducts();

    const noItem = document.createElement("div");
    noItem.classList.add("noMatch");

    const noMatchImg = document.createElement("img");
    noMatchImg.classList.add("noMatchImg");
    noMatchImg.setAttribute("src","./img/icons/no_match_icon.png");

    const noMatchLicense = document.createElement("a");
    noMatchLicense.classList.add("noMatchLicense");
    noMatchLicense.setAttribute("href","https://www.vecteezy.com/free-png/emoji");
    const noMatchLicenseNode = document.createTextNode("Emoji PNGs by Vecteezy");
    noMatchLicense.appendChild(noMatchLicenseNode);

    const noItemP = document.createElement("p");
    const noItemNode = document.createTextNode("Sorry we don't have what you are looking for at the moment");

    
    noItemP.appendChild(noItemNode);
    noItem.appendChild(noMatchImg);
    noItem.appendChild(noMatchLicense);
    noItem.appendChild(noItemP);
    shopSection.appendChild(noItem);   

}

//czyścimy komunikat o braku produktu
function clearNoMatchInfo() {
    let nodeToClear = document.querySelector(".noMatch");
    nodeToClear.parentNode.removeChild(nodeToClear);
}

// ustaw checkboxy na unchecked
function clearCheckBoxes() {
    const panelFilter = document.querySelectorAll(`.panelFilter`);
    panelFilter.forEach((item)=>item.querySelectorAll(`input[type="checkbox"]`).forEach((item)=>item.checked=false))
}

//funkcja renderująca wszystkie produkty (bez wykorzystania filtrowania)
function renderAllProducts(id){
    let productsToRenderAll = products[id].products;
    

    //czyścimy sekcję shopSide
    clearProducts();
    // ustawiamy wszystkie checkboxy na unchecked
    clearCheckBoxes();

    //DODANIE EVENTLISTERÓW DO CHECKBOXÓW
    let productsToRender = [] ;//tablica na obiekty pozostałe po zastosowaniu filtrów
    const panel = document.querySelectorAll(`.panel`);
    const actualPanel = panel[id];
    actualFilters = actualPanel.querySelectorAll(".panelFilter");

    //tworzymy tablice do przechowywania filtrów
    let colorFilters = [];
    let sizeFilters = [];
    let brandFilters = [];

    
    //wypełnianie tablic filtrowych
    actualFilters[0].querySelectorAll(`input[type="checkbox"]`).forEach((item,index)=>{
        item.addEventListener("change", ()=>{
            if (colorFilters.includes(item.value)) {
                colorFilters.splice(colorFilters.indexOf(item.value),1);
            } else{colorFilters.push(item.value);}
            
           
            //jeśli którakolwiek tablica filtrów nie jest pusta sprawdzamy wszystkie tablice, na tej podstawie tworzymy productsToRender
            if(sizeFilters.length>0||brandFilters.length>0){
                if(colorFilters.length>0){productsToRender = productsToRenderAll.filter(product => colorFilters.includes(product.color))}else{productsToRender=productsToRenderAll}
                if(sizeFilters.length>0){productsToRender = productsToRender.filter(product => sizeFilters.includes(product.size))}
                if(brandFilters.length>0){productsToRender =productsToRender.filter(product => brandFilters.includes(product.brand))}
                if(productsToRender.length==0){noItemFound()} else renderProducts(productsToRender,id)
           
            } else {
                // zerujemy tablicę, jeśli pozostałe filtry są puste to skupiamy się nakolorach, jeśli nie są puste ale tablica jest pusta to i tak nic nie tracimy
                productsToRender = [];
                productsToRenderAll.forEach((item, index)=>{
                if(colorFilters.length > 0 && colorFilters.includes(item.color)){
                    productsToRender = productsToRenderAll.filter(product => colorFilters.includes(product.color))
                }
            }) 
        }   

            /* jeśli długość chociaż jednej tablicy filtrowej jest większa od zera i tablica produktów do wyświetlenia jest pusta to znaczy, że nie ma produktu 
             pasującego do wybranych filtrów, wyświetlamy komunikat, w przeciwnym razie renderujemy tablicę */
             if ((colorFilters.length > 0 || sizeFilters.lenght > 0 || brandFilters.length > 0)&&productsToRender.length==0){
                noItemFound();
        } else if (colorFilters.length == 0 && sizeFilters.lenght == 0 && brandFilters.length == 0) {
              renderProducts(productsToRenderAll,id)
        } else {
            renderProducts(productsToRender, id);
        }
            
            
        })
    })

    actualFilters[1].querySelectorAll(`input[type="checkbox"]`).forEach((item,index)=>{
        item.addEventListener("change", ()=>{
            if (sizeFilters.includes(item.value)) {
                sizeFilters.splice(sizeFilters.indexOf(item.value),1);
            } else{sizeFilters.push(item.value);}

            //jeśli którakolwiek tablica filtrów nie jest pusta sprawdzamy wszystkie tablice, na tej podstawie tworzymy productsToRender
            if(colorFilters.length>0||brandFilters.length>0){
                if(sizeFilters.length>0){productsToRender = productsToRenderAll.filter(product => sizeFilters.includes(product.size))}else{productsToRender=productsToRenderAll}
                if(colorFilters.length>0){productsToRender = productsToRender.filter(product => colorFilters.includes(product.color))}
                if(brandFilters.length>0){productsToRender =productsToRender.filter(product => brandFilters.includes(product.brand))}
                if(productsToRender.length==0){noItemFound()} else renderProducts(productsToRender,id)  

            } else {
                // zerujemy tablicę, jeśli pozostałe filtry są puste to skupiamy się rozmiarach, jeśli nie są puste ale tablica jest pusta to i tak nic nie tracimy
                productsToRender = [];
                productsToRenderAll.forEach((item, index)=>{
                if(sizeFilters.length > 0 && sizeFilters.includes(item.size)){
                    productsToRender = productsToRenderAll.filter(product => sizeFilters.includes(product.size))
                }
            }) 
        }   
        /* jeśli długość chociaż jednej tablicy filtrowej jest większa od zera i tablica produktów do wyświetlenia jest pusta to znaczy, że nie ma produktu 
             pasującego do wybranych filtrów, wyświetlamy komunikat, w przeciwnym razie renderujemy tablicę */
             if ((colorFilters.length > 0 || sizeFilters.lenght > 0 || brandFilters.length > 0)&&productsToRender.length==0){
                noItemFound();
        } else if (colorFilters.length == 0 && sizeFilters.lenght == 0 && brandFilters.length == 0) {
              renderProducts(productsToRenderAll,id)
        } else {
            renderProducts(productsToRender, id);
        }
        })
    })

    actualFilters[2].querySelectorAll(`input[type="checkbox"]`).forEach((item,index)=>{
        item.addEventListener("change", ()=>{
            if (brandFilters.includes(item.value)) {
                brandFilters.splice(brandFilters.indexOf(item.value),1);
            } else{brandFilters.push(item.value);}


            //jeśli którakolwiek tablica filtrów nie jest pusta sprawdzamy wszystkie tablice, na tej podstawie tworzymy productsToRender
            if(colorFilters.length>0||sizeFilters.length>0){
                if(brandFilters.length>0){productsToRender = productsToRenderAll.filter(product => brandFilters.includes(product.brand))}else{productsToRender=productsToRenderAll}
                if(sizeFilters.length>0){productsToRender = productsToRender.filter(product => sizeFilters.includes(product.size))}
                if(colorFilters.length>0){productsToRender =productsToRender.filter(product => colorFilters.includes(product.color))}
                if(productsToRender.length==0){noItemFound()} else renderProducts(productsToRender,id)
            }else
            
            {
                // zerujemy tablicę, jeśli pozostałe filtry są puste to skupiamy się na brandach,
                productsToRender = [];
                productsToRenderAll.forEach((item, index)=>{
                if(brandFilters.length > 0 && brandFilters.includes(item.brand)){
                    productsToRender = productsToRenderAll.filter(product => brandFilters.includes(product.brand))
                }
            }) 
        }
            /* jeśli długość chociaż jednej tablicy filtrowej jest większa od zera i tablica produktów do wyświetlenia jest pusta to znaczy, że nie ma produktu 
             pasującego do wybranych filtrów, wyświetlamy komunikat, w przeciwnym razie renderujemy tablicę */
             if ((colorFilters.length > 0 || sizeFilters.lenght > 0 || brandFilters.length > 0)&&productsToRender.length==0){
                noItemFound();
        } else {
            renderProducts(productsToRender, id);
        }
        })
    })

    cheapest.addEventListener("change", ()=>{
        fromExpensive.checked = false;
        if(productsToRender.length == 0){
            var array = Array.prototype.slice.call(productsToRenderAll);
        } else {
            var array = Array.prototype.slice.call(productsToRender);
        }
        //renderProducts([].slice.call(document.querySelectorAll(".productPrice")).sort(compareNumbers) ,id)
        array.sort(function(a,b){
            return a.regularPrice > b.regularPrice ? 1 : -1;
        });
        renderProducts(array,id);
    })

    fromExpensive.addEventListener("change", ()=>{
        cheapest.checked = false;
        if(productsToRender.length == 0){
            var array = Array.prototype.slice.call(productsToRenderAll);
        } else {
            var array = Array.prototype.slice.call(productsToRender);
        }
        //renderProducts([].slice.call(document.querySelectorAll(".productPrice")).sort(compareNumbers) ,id)
        array.sort(function(a,b){
            return a.regularPrice > b.regularPrice ? -1 : 1;
        });
        renderProducts(array,id);
    })
    
    productsToRenderAll.forEach((item, index)=>{

        //stwórz kontener dla produktu
        const shopItem = document.createElement("div");
        shopItem.classList.add("shopItem");
    
        //dodaj zdjęcie do produktu
        const productImg = document.createElement("img");
        productImg.classList.add("productPicture");
        productImg.setAttribute("src",item.img);
    
        //dodaj opis produktu
        //tytuł
        const productTitle = document.createElement("h2");
        productTitle.classList.add("productTitle")
        const titleNode = document.createTextNode(item.title);
        productTitle.appendChild(titleNode);
        
        //rozmiar
        const productSize = document.createElement("h4");
        productSize.classList.add("productSize")
        const sizeNode = document.createTextNode("size: "+item.size);
        productSize.appendChild(sizeNode);
    
        //marka
        const productBrand = document.createElement("h5");
        productBrand.classList.add("productBrand");
        const brandNode = document.createTextNode(item.brand);
        productBrand.appendChild(brandNode);

        //kolor
        const productColor = document.createElement("h5");
        productColor.classList.add("productColor");
        const colorNode = document.createTextNode(item.color);
        productColor.appendChild(colorNode);
    
        //cena
        const productPrice = document.createElement("h3");
        productPrice.classList.add("productPrice");
        const priceNode = document.createTextNode(item.regularPrice+" $");
        productPrice.appendChild(priceNode);
    
        //licencja - link
        const productLicense = document.createElement("a");
        productLicense.classList.add("productLicense");
        productLicense.setAttribute("href", item.imgSrc);
        const licenseNode = document.createTextNode(item.srcDescription);
        productLicense.appendChild(licenseNode);
        
        const productDesc = document.createElement("div");
        productDesc.appendChild(productTitle);
        productDesc.appendChild(productSize);
        productDesc.appendChild(productBrand);
        productDesc.appendChild(productColor);
        productDesc.appendChild(productPrice);

    
        //shopItem.appendChild(productLicense);
        shopItem.appendChild(productLicense);
        shopItem.appendChild(productImg);
        shopItem.appendChild(productDesc);

        //shopItem.appendChild(productTitle);
        //shopItem.appendChild(productSize);
        //shopItem.appendChild(productBrand);
        //shopItem.appendChild(productPrice);
        shopSection.appendChild(shopItem); 
        
    })
}


// funkcję renderującą wszystkie produkty przypisujemy do głównych przycisków
showAllProducts.forEach((item, index) => {
   item.addEventListener("click", function(){renderAllProducts(index)})
})

//funkcję renderującą przypisujemy też do przycisków BUY
const buyButton = document.querySelectorAll(".buyButton");
buyButton.forEach((item,index)=>{
    item.addEventListener("click",function(){document.getElementById("shopSection").scrollIntoView()})

})

  
function renderProducts(productsToRender,id){

    if(productsToRender.length == 0){
        clearProducts();
        renderAllProducts(id);
        console.log("wywołanierenderProducts z pustą tablicą")
    } else {
    //czyścimy sekcję shopSide
    clearProducts();   
    
    if (cheapest.checked == true){
        var array = Array.prototype.slice.call(productsToRender);
        array.sort(function(a,b){
            return a.regularPrice > b.regularPrice ? 1 : -1;
        });
        productsToRender = array;
    }

    if (fromExpensive.checked == true){
        var array = Array.prototype.slice.call(productsToRender);
        array.sort(function(a,b){
            return a.regularPrice > b.regularPrice ? -1 : 1;
        });
        productsToRender = array;
    }

    //sprawdzamy czy użytkownik podał filtry, jeśli tak to wypełniamy productsToRender na ich podstawie, jeśli nie to wyświetlimy wszytkie produkty
        productsToRender.forEach((item, index)=>{

            //stwórz kontener dla produktu
        const shopItem = document.createElement("div");
        shopItem.classList.add("shopItem");
    
        //dodaj zdjęcie do produktu
        const productImg = document.createElement("img");
        productImg.classList.add("productPicture");
        productImg.setAttribute("src",item.img);
    
        //dodaj opis produktu
        //tytuł
        const productTitle = document.createElement("h2");
        productTitle.classList.add("productTitle")
        const titleNode = document.createTextNode(item.title);
        productTitle.appendChild(titleNode);
        
        //rozmiar
        const productSize = document.createElement("h4");
        productSize.classList.add("productSize")
        const sizeNode = document.createTextNode("size: "+item.size);
        productSize.appendChild(sizeNode);
    
        //marka
        const productBrand = document.createElement("h5");
        productBrand.classList.add("productBrand");
        const brandNode = document.createTextNode(item.brand);
        productBrand.appendChild(brandNode);

        //color
        const productColor = document.createElement("h5");
        productColor.classList.add("productColor");
        const colorNode = document.createTextNode(item.color);
        productColor.appendChild(colorNode);
    
        //cena
        const productPrice = document.createElement("h3");
        productPrice.classList.add("productPrice");
        const priceNode = document.createTextNode(item.regularPrice+" $");
        productPrice.appendChild(priceNode);
    
        //licencja - link
        const productLicense = document.createElement("a");
        productLicense.classList.add("productLicense");
        productLicense.setAttribute("href", item.imgSrc);
        const licenseNode = document.createTextNode(item.srcDescription);
        productLicense.appendChild(licenseNode);
        
        const productDesc = document.createElement("div");
        productDesc.appendChild(productTitle);
        productDesc.appendChild(productSize);
        productDesc.appendChild(productBrand);
        productDesc.appendChild(productColor);
        productDesc.appendChild(productPrice);

    
        //shopItem.appendChild(productLicense);
        shopItem.appendChild(productLicense);
        shopItem.appendChild(productImg);
        shopItem.appendChild(productDesc);

        //shopItem.appendChild(productTitle);
        //shopItem.appendChild(productSize);
        //shopItem.appendChild(productBrand);
        //shopItem.appendChild(productPrice);
        shopSection.appendChild(shopItem);    
        })
    }  
}



