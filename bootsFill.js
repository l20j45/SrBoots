import { bootsData } from "./bootsData.js";

document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.querySelector(".productGrid");
  const searchInput = document.querySelector(".search-input");
  const categorySelect = document.querySelector("select");
  const checkboxes = document.querySelectorAll(".custom-checkbox-1");
  
  // Variable para controlar si mostrar todos los productos
  let showAllProducts = false;
  let currentFilteredBoots = []; // Guardar los boots filtrados

  function renderBoots(boots) {
    currentFilteredBoots = boots; // Guardar la referencia
    
    // Limitar a 5 productos si showAllProducts es false
    const displayedBoots = showAllProducts ? boots : boots.slice(0, 5);
    
    productGrid.innerHTML = displayedBoots
      .map(
        (boot) => `
            <div class="group border border-gray-900 hover:border-white rounded-3xl overflow-hidden transition duration-300">
                <div class="relative overflow-hidden bg-gray-900 bg-opacity-30">
                    <img class="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500" 
                         src="${boot.image}" 
                         alt="${boot.Modelo}">
                    ${
                      boot.isNew
                        ? `
                    <div class="absolute top-4 right-4">
                        <span class="px-3 py-1.5 text-sm font-medium text-center text-green-400 uppercase border border-green-400 rounded-full bg-black bg-opacity-50">Nuevo</span>
                    </div>
                    `
                        : ""
                    }
                </div>
                <div class="p-6">
                    <h4 class="mb-3 text-2xl text-black tracking-tighter">Modelo: ${
                      boot.Modelo
                    }</h4>
                    <p class="mb-4 text-black text-opacity-60 text-sm">${
                      boot.Descripcion_General
                    }</p>
                    <div class="mb-4 space-y-2">
                        ${boot.Beneficios.map(
                          (feature) => `
                            <div class="flex items-center text-black text-opacity-60 text-sm">
                                <svg class="mr-2 text-green-400" width="16" height="16" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.66667 10.6667L4 8.00004L3.06 8.94004L6.66667 12.5467L14 5.21337L13.06 4.27337L6.66667 10.6667Z" fill="currentColor"></path>
                                </svg>
                                <span>${feature}</span>
                            </div>
                        `
                        ).join("")}
                    </div>
                    <div class="flex items-center justify-between mb-4">
                        <div class="flex flex-col ">
                        <a class="inline-block px-6 py-3 text-black font-medium rounded-full bg-green-400 hover:bg-green-500 focus:ring-4 focus:ring-green-500 focus:ring-opacity-40 transition duration-300" 
                           href="#">Ver Detalles</a>
                           <a class="inline-block px-6 py-3 text-black font-medium rounded-full bg-teal-600 hover:bg-green-500 focus:ring-4 focus:ring-green-500 focus:ring-opacity-40 transition duration-300 mt-8" 
                           href="#">Contactar</a>
                           </div>
                    </div>

                </div>
            </div>
        `
      )
      .join("");
    
    // Manejar el botón "Ver más"
    handleVerMasButton(boots.length);
  }

  function handleVerMasButton(totalBoots) {
    let verMasBtn = document.getElementById('ver-mas-btn');
    
    if (totalBoots > 5) {
      verMasBtn.style.display = 'block';
      verMasBtn.textContent = showAllProducts 
        ? 'Ver menos' 
        : `Ver más (${totalBoots - 5} restantes)`;
      
      verMasBtn.onclick = () => {
        console.log('Botón Ver más clickeado');
        console.log('Estado actual de showAllProducts:', showAllProducts);
        console.log('Total boots:', currentFilteredBoots.length);
        
        showAllProducts = !showAllProducts;
        
        // Re-renderizar con los boots actuales, NO volver a filtrar
        renderBoots(currentFilteredBoots);
      };
    } else {
      verMasBtn.style.display = 'none';
    }
  }

  function setupFilters() {
    searchInput.addEventListener("input", () => {
      showAllProducts = false; // Reset al filtrar
      filterBoots();
    });
    
    categorySelect.addEventListener("change", () => {
      showAllProducts = false; // Reset al filtrar
      filterBoots();
    });
    
    checkboxes.forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        showAllProducts = false; // Reset al filtrar
        filterBoots();
      });
    });
  }

  function filterBoots() {
    const searchTerm = (searchInput.value || "").toLowerCase();
    const selectedCategory = (categorySelect.value || "").toString().trim();
    const selectedFeatures = Array.from(checkboxes)
      .filter((cb) => cb.checked)
      .map((cb) => {
        const labelNode =
          cb.nextElementSibling && cb.nextElementSibling.nextElementSibling;
        return labelNode && labelNode.textContent
          ? labelNode.textContent.toLowerCase()
          : "";
      })
      .filter((s) => s.length > 0);

    const filteredBoots = bootsData.filter((boot) => {
      const name = (boot.name || boot.Modelo || "").toString().toLowerCase();
      const description = (boot.description || boot.Descripcion_General || "")
        .toString()
        .toLowerCase();
      const category = (boot.categoria || "").toString().toLowerCase();

      const features = Array.isArray(boot.Beneficios)
        ? boot.Beneficios.map((f) => (f || "").toString().toLowerCase())
        : [];

      const matchesSearch = 
        searchTerm !== '' && 
        (name.includes(searchTerm) || description.includes(searchTerm));
        
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === "" ||
        category === selectedCategory.toLowerCase();
        
      const matchesFeatures = 
        selectedFeatures.length > 0 && 
        selectedFeatures.every((feature) => {
          return features.some((f) => {
            return f.toLowerCase().includes(feature.toLowerCase());
          });
        });

      return matchesSearch || matchesCategory || matchesFeatures;
    });

    renderBoots(filteredBoots);
  }

  // Initial render
  renderBoots(bootsData);
  setupFilters();
});