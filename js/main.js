//On doit attendre que le DOM se charge completement avant d'executer notre code
window.addEventListener("DOMContentLoaded", () => {
    let ProduitList = JSON.parse(localStorage.getItem("produits")) || []

    const formCreatecompte = document.getElementById("formCreatecompte")
    const formLogin = document.getElementById("formLogin")
    const form = document.getElementById("form")
    const ajouterProduit = document.getElementById("ajouterProduit")
    const listProducts = document.getElementById("list-products")

    //Pour enregistrer les données dans le local
    function saveLocalStorage(){
        localStorage.setItem("produits", JSON.stringify(ProduitList))
    }

    //Formulaire de creation de compte
    if(formCreatecompte){

        formCreatecompte.addEventListener("submit", (e) => {

            e.preventDefault()

            const usernameAccount = document.getElementById("usernameAccount")
            const emailAccount = document.getElementById("emailAccount")
            const passwordAccount = document.getElementById("passwordAccount")
            const confirmPasswordAccount = document.getElementById("confirmPasswordAccount")
            const loaderAccount = document.getElementById("loaderAccount")
            const accountButton = document.getElementById("accountButton")
            const messageCreateform = document.getElementById("messageCreateform")


            messageCreateform.classList.remove("text-danger", "text-success")

            if(usernameAccount.value.trim() === "" ||
                emailAccount.value.trim() === ""  ||
                passwordAccount.value.trim() === "" ||
                confirmPasswordAccount.value.trim() === ""){

                    messageCreateform.classList.remove("d-none")
                    messageCreateform.classList.add("text-danger")
                    messageCreateform.textContent = "Veuillez rempli les champs"
                    return
                }

            
            if(passwordAccount.value !== confirmPasswordAccount.value){
                    messageCreateform.classList.remove("d-none")
                    messageCreateform.classList.add("text-danger")
                    messageCreateform.textContent = "Les mots de passe ne correspondent pas !"
                    return
            }

            localStorage.setItem("emailUser", emailAccount.value)
            localStorage.setItem("passwordUser", passwordAccount.value)

            loaderAccount.classList.remove("d-none")
            accountButton.style.display = "none"

            setTimeout(() => {
                loaderAccount.classList.remove("d-none")
                accountButton.style.display = "block"

                messageCreateform.classList.remove("d-none")
                messageCreateform.classList.add("text-success")
                messageCreateform.textContent = "Inscription reussie !"

                formCreatecompte.reset()

                window.location.replace("login.html")
            }, 1000)
        })
    }

    //Formulaire de connexion
    if(formLogin){

        formLogin.addEventListener("submit", (e) => {

            e.preventDefault()

            const email = document.getElementById("email")
            const password = document.getElementById("password")
            const loader = document.getElementById("loader")
            const buttonLogin = document.getElementById("buttonLogin")
            const message = document.getElementById("message")

            message.classList.remove("text-danger", "text-success");

            if(email.value.trim() === "" || password.value.trim() === ""){
                message.classList.remove("d-none");
                message.classList.add("text-danger");
                message.textContent = "Veuillez remplir tous les champs !";
                return;
            }


            const saveEmail = localStorage.getItem("emailUser")
            const savePassword = localStorage.getItem("passwordUser")

            if(email.value === saveEmail && password.value === savePassword){
                //Connexion reussie

                loader.classList.remove("d-none")
                buttonLogin.style.display = "none"

                setTimeout(() => {
                    loader.classList.remove("d-none")
                    buttonLogin.style.display = "block"

                    message.classList.remove("d-none");
                    message.classList.add("text-success");
                    message.textContent = "Connexion reussie!";

                    formLogin.reset()

                    window.location.replace("ajouterProduit.html")
                }, 1000)

            }else {
            message.classList.remove("d-none");
            message.classList.add("text-danger");
            message.textContent = "Email ou mot de passe incorrect !";
        }
        })
    }

    //Fonction d'affichage
    const Renderlist = () => {
        ajouterProduit.innerHTML = ""

        ProduitList.forEach(item => {

            ajouterProduit.innerHTML += `
                <div class="card h-100 overflow-hidden d-flex flex-column">
                ${item.image ? `<img src="${item.image}" class="card-img-top product-img" alt="${item.designation}">` : ""}
                <div class="card-body">
                    <span class="lead text-dark">Date d'ajout: <strong>${new Date(item.date).toLocaleDateString()}</strong></span><br>
                    <span class="lead text-dark">Designation: <strong>${item.designation}</strong></span><br>
                    <span class="lead text-dark">Type: <strong>${item.type}</strong></span><br>
                    <span class="lead text-dark">Prix: <strong>${item.prix} FCFA</strong></span><br>
                    <div class="mt-3">
                            <button type="button" class="btn btn-warning changer me-2" data-id="${item.id}">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button type="button" class="btn btn-danger supprimer" data-id="${item.id}">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                </div>
            </div>
            
            `
        })

        //Mise à jour


        //Supprimer
    }

    //Pour ajouter les produits
    if(form){

        form.addEventListener("submit", (e) => {

            e.preventDefault()

            let nom = document.getElementById("nom")
            let type = document.getElementById("type")
            let Unitprice = document.getElementById("Unitprice")
            let inputImage = document.getElementById("image")
            let loaderAjouterpdt = document.getElementById("loaderAjouterpdt")
            let btnsubmit = document.getElementById("btn-submit")
            let messagePdt = document.getElementById("messagePdt")

            messagePdt.classList.remove("text-danger", "text-success")

            if(nom.value.trim() === "" || 
            type.value === "" || 
            type.value === "Selectionnez le type" || Unitprice.value.trim() === "" || 
            isNaN(Number(Unitprice.value))) {

                 messagePdt.classList.remove("d-none");
                 messagePdt.classList.add("text-danger");
                 messagePdt.textContent = "Veuillez remplir tous les champs !";
                 return;
            }

            loaderAjouterpdt.classList.remove("d-none");
            btnsubmit.style.display = "none";

            setTimeout(() => {

                const reader = new FileReader()
                reader.onload = function() {
                    const imageData = reader.result

                    ProduitList.push({
                        id: Math.random(),
                        date: new Date(),
                        designation: nom.value.trim(),
                        type: type.value,
                        prix: Number(Unitprice.value),
                        image: imageData,
                    })

                    form.reset()
                    saveLocalStorage()
                    Renderlist()

                    loaderAjouterpdt.classList.add("d-none");
                    btnsubmit.style.display = "block";

                    messagePdt.classList.add("text-success");
                    messagePdt.textContent = "Produit ajouté avec succès !";
                }

                if(inputImage.files[0]){
                    reader.readAsDataURL(inputImage.files[0])
                }else{
                  // Pas d'image, ajouter produit sans image
                  ProduitList.push({
                    id: Math.random(),
                    date: new Date(),
                    designation: nom.value.trim(),
                    type: type.value,
                    prix: Number(Unitprice.value),
                    image: null,
                  });

                  saveLocalStorage()
                  form.reset()
                  Renderlist()

                  loaderAjouterpdt.classList.add("d-none")
                  btnsubmit.style.display = "block";

                  messagePdt.classList.add("text-success");
                  messagePdt.textContent = "Produit ajouté avec succès !";
                }

            }, 1000)

        })
    }

    //Pour afficher les produits sur la page d'acceuil
    if(listProducts){

        const Tableau = JSON.parse(localStorage.getItem("produits")) || []

        //Fonction pour mettre à jour l'affichage
        const TableAjour = (tablejs) => {

            listProducts.innerHTML = ""

            if(tablejs.length === 0){
                listProducts.innerHTML = "<p>Aucun produit disponible"
                return
            }

            tablejs.forEach((prod, index) => {
                const produitHtml = `
                    <div class="card h-100 overflow-hidden d-flex flex-column">
                ${prod.image ? `<img src="${prod.image}" class="card-img-top product-img" alt="${prod.designation}">` : ""}
                <div class="card-body flex-grow-1">
                    <span class="lead text-dark">Designation: <strong>${prod.designation}</strong></span><br>
                    <span class="lead text-dark">Type: <strong>${prod.type}</strong></span><br>
                    <span class="lead text-dark">Prix: <strong>${prod.prix} FCFA</strong></span><br>
                    <div class="card-footer bg-white border-0 d-flex justify-content-between">
                    <a href="" class="text-decoration-none btn btn-secondary btn-sm">View details <i class="bi bi-arrow-right"></i></a> 
                    <button class="btn btn-danger btn-sm"><i class="bi bi-cart4"></i></button> 
                </div>
                </div>
            </div>  
                `

                listProducts.innerHTML += produitHtml
            })
        }

        TableAjour(Tableau)
    }
    Renderlist()
})