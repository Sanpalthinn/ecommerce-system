//Without API
/*const categories = [
    {
        id: 1,
        name: 'Fashion',
        description: 'Fashion is a popular style or practice, especially in clothing, footwear, accessories, makeup, hairstyle, and body.',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1000&q=85"',
    },
    {
        id: 2,
        name: 'Electronics',
        description: 'Electronics.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    },
    {
        id: 3,
        name: 'Accessories',
        description: 'Accessories are items that are added to something else to enhance its appearance, functionality, or style.',
        image: 'https://i.pinimg.com/1200x/f0/25/a8/f025a8720a0be78b8038aeb15fd3cc29.jpg',
    },
    {
        id: 4,
        name: 'Home & Living',
        description: 'Home & Living encompasses a wide range of products and services that contribute to the comfort, functionality, and aesthetics of living spaces.',
        image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    },
    {
        id: 5,
        name: 'Sports & Outdoors',
        description: 'Sports & Outdoors refers to activities, equipment, and gear related to physical exercise, recreation, and outdoor adventures.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',

    },
];
*/
//import {categories} from './category.js';(test before using products.js)

//console.log(, categories);

const categories = products.map( (pro) => {
    return {
        name: pro.category,
        count: 0
    }
})
console.log(categories);
//const categoryContainer = document.querySelector('#category-container');
const categoryContainer = document.getElementById('category-container');

 categories.forEach((category) => {
      
      categoryContainer.innerHTML += 
            ` <a
                href="#beauty"
                class="group flex items-center justify-center
                      rounded-2xl border border-gray-200 bg-gray-50 p-6
                      transition-all duration-300
                      hover:-translate-y-1 hover:border-gray-300
                      hover:bg-white hover:shadow-lg"
              >
                <h2
                  class="text-center text-lg font-semibold capitalize
                        text-gray-800 transition-colors duration-300
                        group-hover:text-black"
                >
                  ${category.name}
                </h2>
              </a>`;
    });

//const productContainer = document.getElementById('product-container');


//categoryContainer.textContent = 'Categories are so messy.'
// categories.forEach(category =>{

// categoryContainer.innerHTML += `
//   <a href="#accessories" class="group block rounded-2xl overflow-hidden bg-gray-100">

//                     <div class="relative overflow-hidden">

//                         <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80"
//                             alt="Fashion accessories" class="w-full h-64 object-cover transition duration-500
//                                group-hover:scale-110">

//                         <div class="absolute inset-0 bg-black/10
//                                 group-hover:bg-black/30 transition">
//                         </div>

//                         <div class="absolute bottom-5 left-5 text-white">

//                             <h3 class="text-2xl font-bold">
//                                 Accessories
//                             </h3>

//                             <p class="mt-2 text-sm">
//                                 Explore Collection →
//                             </p>

//                         </div>

//                     </div>

//                 </a> `
// });
import {products} from './products.js';
console.log(products);
const productContainer = document.getElementById('product-container');

  products.forEach((p) => {
        productContainer.innerHTML += 
            ` <div class="bg-white rounded-2xl shadow-md overflow-hidden
                          transition-all duration-300 hover:shadow-lg"
                >
                  <img src="${p.image}" alt="${p.title}"
                    class="w-full h-48 object-cover"
                  />
                  <div class="p-4">
                    <h4 class="text-sm text-gray-500">
                      ${p.category}
                    </h4>
                    <h3 class="text-lg font-semibold text-gray-900">
                      ${p.title}
                    </h3>
                    <p class="text-xl font-bold text-blue-600 mt-3">
                      $${p.price.toFixed(2)}
                    </p>
                  </div>
                  <div class="w-full flex justify-center p-4">
                  <button class="w-1/2 bg-blue-600 text-white p-2 rounded-md">Add To Cart</button>
                  </div>
              </div>`;
    });
          