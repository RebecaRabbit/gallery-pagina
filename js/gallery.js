const defaultPhotos = [
    { category: "stuff", image: "img/stuff-1.jpeg", caption: "Cosas1" },
    { category: "stuff", image: "img/stuff-2.jpeg", caption: "Cosas2" },
    { category: "stuff", image: "img/stuff-3.jpeg", caption: "Cosas3" },
    { category: "stuff", image: "img/stuff-4.jpeg", caption: "Cosas4" },
    { category: "stuff", image: "img/stuff-5.jpeg", caption: "Cosas5" },

    { category: "sea", image: "img/sea-1.jpeg", caption: "Mar1" },
    { category: "sea", image: "img/sea-2.jpeg", caption: "Mar2" },
    { category: "sea", image: "img/sea-3.jpeg", caption: "Mar3" },
    { category: "sea", image: "img/sea-4.jpeg", caption: "Mar4" },
    { category: "sea", image: "img/sea-5.jpeg", caption: "Mar5" },

    { category: "nature", image: "img/nature-1.jpeg", caption: "Naturaleza1" },
    { category: "nature", image: "img/nature-2.jpeg", caption: "Naturaleza2" },
    { category: "nature", image: "img/nature-3.jpeg", caption: "Naturaleza3" },
    { category: "nature", image: "img/nature-4.jpeg", caption: "Naturaleza4" },
    { category: "nature", image: "img/nature-5.jpeg", caption: "Naturaleza5" },
    { category: "nature", image: "img/nature-6.jpeg", caption: "Naturaleza6" },
    { category: "nature", image: "img/nature-7.jpeg", caption: "Naturaleza7" },
    { category: "nature", image: "img/nature-8.jpeg", caption: "Naturaleza8" },
    { category: "nature", image: "img/nature-9.jpeg", caption: "Naturaleza9" },

    { category: "night", image: "img/night-1.jpeg", caption: "Noche1" },
    { category: "night", image: "img/night-2.jpeg", caption: "Noche2" },
    { category: "night", image: "img/night-3.jpeg", caption: "Noche3" },
    { category: "night", image: "img/night-4.jpeg", caption: "Noche4" },
    { category: "night", image: "img/night-5.jpeg", caption: "Noche5" },
    { category: "night", image: "img/night-6.jpeg", caption: "Noche6" },
    { category: "night", image: "img/night-7.jpeg", caption: "Noche7" },
    { category: "night", image: "img/night-8.jpeg", caption: "Noche8" },
    { category: "night", image: "img/night-9.jpeg", caption: "Noche9" },
    { category: "night", image: "img/night-10.jpeg", caption: "Noche10" },
    { category: "night", image: "img/night-11.jpeg", caption: "Noche11" },
    { category: "night", image: "img/night-12.jpeg", caption: "Noche12" }
];

let photos = JSON.parse(localStorage.getItem("galleryPhotos")) || defaultPhotos;

let editIndex = -1;

function saveToJSON() {
    localStorage.setItem("galleryPhotos", JSON.stringify(photos));
}

function listenOnPhotoFormSubmit() {
    const photoForm = document.getElementById("photo-form");
    photoForm.addEventListener("submit", savePhoto);
}

function savePhoto(event) {
    event.preventDefault();
    const caption = event.target.caption.value;
    const image = event.target.image.value;
    const category = event.target.category.value;

    if (!caption || !image || !category) {
        console.log("Faltan datos.");
        return;
    }
const photoData = {
        category: category,
        image: image,
        caption: caption
    };

    if (editIndex === -1) {
        photos.push(photoData);
        console.log(`Se ha añadido la foto ${caption}`);
    } else {
        photos[editIndex] = photoData;
        console.log(`Se ha modificado la foto ${caption}`);
        editIndex = -1;
        document.getElementById("submit-button").textContent = "Añadir Foto";
    }

    saveToJSON();
    event.target.reset();
    showPhotos();
}

function editPhoto(index) {
    const photo = photos[index];

    document.getElementById("caption").value = photo.caption;
    document.getElementById("image").value = photo.image;
    document.getElementById("category").value = photo.category;

    editIndex = index;
    document.getElementById("submit-button").textContent = "Guardar Cambios";
}

function deletePhoto(index) {
    console.log(`Se ha eliminado la foto ${photos[index].caption}`);
    photos.splice(index, 1);

    saveToJSON();
    showPhotos();
}

function showPhotos() {
    const stuffContainer = document.querySelector("#stuff .gallery-container");
    const seaContainer = document.querySelector("#sea .gallery-container");
    const natureContainer = document.querySelector("#nature .gallery-container");
    const nightContainer = document.querySelector("#night .gallery-container");

    let stuffHTML = "";
    let seaHTML = "";
    let natureHTML = "";
    let nightHTML = "";

    for (let i = 0; i < photos.length; i++) {
        const cardHTML = `
            <article class="gallery-card">
                <div class="gallery-image">
                    <img src="${photos[i].image}" alt="foto de ${photos[i].caption}">
                </div>
                <p class="caption">${photos[i].caption}</p>
                <div class="card-actions">
                    <button type="button" onclick="editPhoto(${i})">Editar</button>
                    <button type="button" onclick="deletePhoto(${i})">Eliminar</button>
                </div>
            </article>
        `;

        if (photos[i].category === "stuff") {
            stuffHTML += cardHTML;
        } else if (photos[i].category === "sea") {
            seaHTML += cardHTML;
        } else if (photos[i].category === "nature") {
            natureHTML += cardHTML;
        } else if (photos[i].category === "night") {
            nightHTML += cardHTML;
        }
    }

    stuffContainer.innerHTML = stuffHTML;
    seaContainer.innerHTML = seaHTML;
    natureContainer.innerHTML = natureHTML;
    nightContainer.innerHTML = nightHTML;
}

let cameraBgColor = "red";

function listenOnCameraClick() {
    const cameraIcon = document.getElementById("camera-icon");
    cameraIcon.addEventListener("click", changeCameraColor);
}

function changeCameraColor() {
    console.log(`Se pulsó el icono de cámara para cambiar el color del fondo a ${cameraBgColor}`);
    const cameraIcon = document.getElementById("camera-icon");

    if (cameraBgColor == "red") {
        cameraBgColor = "default";
        cameraIcon.style.backgroundColor = "red";
        return;
    }

    cameraBgColor = "red";
    cameraIcon.style.backgroundColor = "";
}


showPhotos();
listenOnPhotoFormSubmit();
listenOnCameraClick();