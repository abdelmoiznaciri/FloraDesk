const form = document.forms['form']
let plantsArray = []
fetch('./assets/plants.json')
    .then(response => response.json())
    .then(data => {
        plantsArray = data.plants

        //------------------------------------------------------------------------------------AFFICHAGE SECTION-------------------------------------------------------------------------

        function unitsNumber() {
            let somme = 0
            plantsArray.forEach(plant => {
                somme = somme + plant.quantity
            })
            return somme
        }

        function valeurInvenataire() {
            let somme = plantsArray.reduce((acc, plant) => acc + (plant.price * plant.quantity), 0)
            return somme
        }

        function reference() {
            let plantsplusThen0 = plantsArray.filter(plant => plant.quantity > 0)
            let reference = plantsplusThen0.length
            return reference
        }

        const statistiqueBoard = document.getElementById('statistiqueBoard')

        const nbrReferencielleDiv = document.createElement('div')
        nbrReferencielleDiv.classList = 'h-[168px] flex flex-col gap-3 pt-7.5 pl-9 bg-white w-full sm:w-[245px] rounded-xl border border-gray-200'
        statistiqueBoard.appendChild(nbrReferencielleDiv)

        const pNbr1 = document.createElement('p')
        pNbr1.classList = 'font-extrabold text-sm text-[#7C887E]'
        pNbr1.textContent = 'Indicateur ✨'
        nbrReferencielleDiv.appendChild(pNbr1)

        const pNbr2 = document.createElement('p')
        pNbr2.classList = 'font-bold text-3xl'
        pNbr2.textContent = `${reference()}`
        nbrReferencielleDiv.appendChild(pNbr2)

        const pNbr3 = document.createElement('p')
        pNbr3.classList = 'font-extrabold text-[#7C887E]'
        pNbr3.textContent = 'Références végétales'
        nbrReferencielleDiv.appendChild(pNbr3)

        const unitsEnStockDiv = document.createElement('div')
        unitsEnStockDiv.classList = 'h-[168px] flex flex-col gap-3 pt-7.5 pl-9 bg-white w-full sm:w-[245px] rounded-xl border border-gray-200'
        statistiqueBoard.appendChild(unitsEnStockDiv)

        const unitspNbr1 = document.createElement('p')
        unitspNbr1.classList = 'font-extrabold text-sm text-[#7C887E]'
        unitspNbr1.textContent = 'Indicateur ✨'
        unitsEnStockDiv.appendChild(unitspNbr1)

        const unitspNbr2 = document.createElement('p')
        unitspNbr2.classList = 'font-bold text-3xl'
        unitspNbr2.textContent = `${unitsNumber()} Unités`
        unitsEnStockDiv.appendChild(unitspNbr2)

        const unitspNbr3 = document.createElement('p')
        unitspNbr3.classList = 'font-extrabold text-[#7C887E]'
        unitspNbr3.textContent = 'Unités en stock'
        unitsEnStockDiv.appendChild(unitspNbr3)

        const valeurInventaireDiv = document.createElement('div')
        valeurInventaireDiv.classList = 'h-[168px] flex flex-col gap-3 pt-7.5 pl-9 bg-white w-full sm:w-[245px] rounded-xl border border-gray-200'
        statistiqueBoard.appendChild(valeurInventaireDiv)

        const valInventairep1 = document.createElement('p')
        valInventairep1.classList = 'font-extrabold text-sm text-[#7C887E]'
        valInventairep1.textContent = 'Indicateur ✨'
        valeurInventaireDiv.appendChild(valInventairep1)

        const valInventairep2 = document.createElement('p')
        valInventairep2.classList = 'font-bold text-3xl'
        valInventairep2.textContent = `${valeurInvenataire()} DH`
        valeurInventaireDiv.appendChild(valInventairep2)

        const valInventairep3 = document.createElement('p')
        valInventairep3.classList = 'font-extrabold text-[#7C887E]'
        valInventairep3.textContent = 'Valeur de l’inventaire'
        valeurInventaireDiv.appendChild(valInventairep3)

        const plantsContainer = document.getElementById('plantsContainer')


        // ------AFFICHAGE DYNAMIQUE----------

        function affichageDesPlantes(arr) {

            plantsContainer.replaceChildren()
            arr.forEach(plant => {

                const article = document.createElement('article')
                article.classList = 'bg-white rounded-xl border border-gray-200 shadow-sm p-4 w-full max-w-sm'
                plantsContainer.appendChild(article)

                const div1 = document.createElement('div')
                div1.classList = 'flex items-center justify-between mb-4'
                article.appendChild(div1)

                const spanCategorie = document.createElement('span')
                spanCategorie.textContent = `${plant.category}`
                if (plant.category === `Plante d'intérieur`) {
                    spanCategorie.classList = 'bg-[#2D5A27] text-gray-200 text-xs font-medium px-3 py-1 rounded-full'
                }
                if (plant.category === `Aromatique`) {
                    spanCategorie.classList = 'bg-[#7D9D74] text-white text-xs font-medium px-3 py-1 rounded-full'
                }
                if (plant.category === `Arbre fruitier`) {
                    spanCategorie.classList = 'bg-[#D96B27] text-white text-xs font-medium px-3 py-1 rounded-full'
                }
                if (plant.category === `Succulente`) {
                    spanCategorie.classList = 'bg-[#4F8A8B] text-white text-xs font-medium px-3 py-1 rounded-full'
                }
                if (plant.category === `Plante ornementale`) {
                    spanCategorie.classList = 'bg-[#E06D7E] text-white text-xs font-medium px-3 py-1 rounded-full'
                }
                div1.appendChild(spanCategorie)

                const spanStock = document.createElement('span')
                if (plant.quantity <= 5) {
                    spanStock.classList = 'bg-red-300 text-red-900 text-xs font-medium px-3 py-1 rounded-full'
                    spanStock.textContent = `🛑 Stock critique`
                    article.classList.remove('bg-white')
                    article.classList.add('bg-red-100')
                }
                if (plant.quantity > 5) {
                    spanStock.classList = 'bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full'
                    spanStock.textContent = `Stock comfortable`
                }
                div1.appendChild(spanStock)

                const div2 = document.createElement('div')
                div2.classList = 'flex gap-4'
                article.appendChild(div2)

                const imagePlant = document.createElement('img')
                imagePlant.src = `${plant.image}`
                imagePlant.alt = `${plant.name} image`
                imagePlant.classList = 'w-24 h-32 rounded-lg'
                div2.appendChild(imagePlant)

                const div2div = document.createElement('div')
                div2div.classList = 'flex flex-col gap-2'
                div2.appendChild(div2div)

                const plantName = document.createElement('h2')
                plantName.classList = 'text-lg font-semibold text-gray-800'
                plantName.textContent = `${plant.name}`
                div2div.appendChild(plantName)

                const plantScientificName = document.createElement('p')
                plantScientificName.classList = 'text-sm text-gray-500'
                plantScientificName.textContent = `${plant.scientificName}`
                div2div.appendChild(plantScientificName)

                const wateringExpositionDiv = document.createElement('div')
                wateringExpositionDiv.classList = 'flex flex-wrap gap-1'
                div2div.appendChild(wateringExpositionDiv)

                const wateringSpan = document.createElement('span')
                wateringSpan.classList = 'bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded'
                wateringSpan.textContent = `${plant.watering}`
                wateringExpositionDiv.appendChild(wateringSpan)

                const expositionSpan = document.createElement('span')
                expositionSpan.classList = 'bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded'
                expositionSpan.textContent = `${plant.exposition}`
                wateringExpositionDiv.appendChild(expositionSpan)

                const div3 = document.createElement('div')
                div3.classList = 'border-t border-gray-300 mt-4 pt-3'
                article.appendChild(div3)

                const prixQuantityDiv = document.createElement('div')
                prixQuantityDiv.classList = 'flex justify-between items-center mb-3'
                div3.appendChild(prixQuantityDiv)

                const quantitySpan = document.createElement('span')
                quantitySpan.classList = 'text-sm font-medium text-[#262B28]'
                quantitySpan.textContent = `Plantes quantitées : ${plant.quantity}`
                prixQuantityDiv.appendChild(quantitySpan)

                const prixSpan = document.createElement('span')
                prixSpan.classList = 'text-sm font-medium text-emerald-600'
                prixSpan.textContent = `Plantes prix : ${plant.price} DH`
                prixQuantityDiv.appendChild(prixSpan)

                const buttonsDiv = document.createElement('div')
                buttonsDiv.classList = 'flex flex-col gap-2'
                buttonsDiv.id = 'buttonsDiv'
                div3.appendChild(buttonsDiv)

                const modifierBtn = document.createElement('button')
                modifierBtn.classList = 'modifierBtn w-full bg-gray-500 hover:bg-gray-800 text-white py-2 rounded-lg text-sm font-medium transition'
                modifierBtn.textContent = 'Modifier'
                modifierBtn.dataset.id = `${plant.id}`
                buttonsDiv.appendChild(modifierBtn)

                const supprimerBtn = document.createElement('button')
                supprimerBtn.classList = 'supprimerBtn w-full bg-red-700 hover:bg-red-900 text-white py-2 rounded-lg text-sm font-medium transition'
                supprimerBtn.textContent = 'Supprimer'
                supprimerBtn.dataset.id = `${plant.id}`
                buttonsDiv.appendChild(supprimerBtn)

            })
        }

        affichageDesPlantes(plantsArray)

        //---------------------------------------------------------------------------------------------------------------------------------------------------------------------------

        //------------------------------------------------------------------------------------SEARCH SECTION-------------------------------------------------------------------------

        const planteSearch = document.getElementById('planteSearch')
        const plantSearchNotFound = document.getElementById('plantSearchNotFound')

        planteSearch.addEventListener('input', () => {

            let searchedPlant = plantsArray.filter(plant => {
                if (plant.name.trim().toLowerCase().includes(planteSearch.value.trim().toLowerCase())) {
                    return plant.name
                }
                if (plant.scientificName.trim().toLowerCase().includes(planteSearch.value.trim().toLowerCase())) {
                    return plant.scientificName
                }
            })

            if (searchedPlant.length === 0) plantSearchNotFound.classList.remove('hidden')

            if (searchedPlant.length !== 0) plantSearchNotFound.classList.add('hidden')

            affichageDesPlantes(searchedPlant)
        })

        const categoriePlanteFilter = document.getElementById('categoriePlanteFilter')
        let selectedCategorie = ''

        categoriePlanteFilter.addEventListener('change', () => {
            selectedCategorie = plantsArray.filter(plant => plant.category.trim().toLowerCase().includes(categoriePlanteFilter.value.trim().toLowerCase()))
            affichageDesPlantes(selectedCategorie)
        })

        const planteFilter = document.getElementById('planteFilter')

        planteFilter.addEventListener('change', () => {

            if (planteFilter.value === '') {
                affichageDesPlantes(plantsArray)
            }

            if (planteFilter.value === '(A-Z)') {
                let A_Z_Choice = plantsArray.toSorted((a, b) => a.name.localeCompare(b.name))
                affichageDesPlantes(A_Z_Choice)
            }

            if (planteFilter.value === '(Z-A)') {
                let Z_A_Choice = plantsArray.toSorted((a, b) => b.name.localeCompare(a.name))
                affichageDesPlantes(Z_A_Choice)
            }

            if (planteFilter.value === 'Quantité Croissant') {
                let QuantitécroissantChoice = plantsArray.toSorted((a, b) => a.quantity - b.quantity)
                affichageDesPlantes(QuantitécroissantChoice)
            }

            if (planteFilter.value === 'Quantité Décroissant') {
                let QuantitédecroissantChoice = plantsArray.toSorted((a, b) => b.quantity - a.quantity)
                affichageDesPlantes(QuantitédecroissantChoice)
            }

            if (planteFilter.value === 'Prix Croissant') {
                let PrixcroissantChoice = plantsArray.toSorted((a, b) => a.price - b.price)
                affichageDesPlantes(PrixcroissantChoice)
            }

            if (planteFilter.value === 'Prix Décroissant') {
                let PrixdecroissantChoice = plantsArray.toSorted((a, b) => b.price - a.price)
                affichageDesPlantes(PrixdecroissantChoice)
            }

            if (planteFilter.value === '(A-Z)' && selectedCategorie != '') {
                let A_Z_Choice = selectedCategorie.toSorted((a, b) => a.name.localeCompare(b.name))
                affichageDesPlantes(A_Z_Choice)
            }

            if (planteFilter.value === '(Z-A)' && selectedCategorie != '') {
                let Z_A_Choice = selectedCategorie.toSorted((a, b) => b.name.localeCompare(a.name))
                affichageDesPlantes(Z_A_Choice)
            }

            if (planteFilter.value === 'Quantité Croissant' && selectedCategorie != '') {
                let QuantitécroissantChoice = selectedCategorie.toSorted((a, b) => a.quantity - b.quantity)
                affichageDesPlantes(QuantitécroissantChoice)
            }

            if (planteFilter.value === 'Quantité Décroissant' && selectedCategorie != '') {
                let QuantitédecroissantChoice = selectedCategorie.toSorted((a, b) => b.quantity - a.quantity)
                affichageDesPlantes(QuantitédecroissantChoice)
            }

            if (planteFilter.value === 'Prix Croissant' && selectedCategorie != '') {
                let PrixcroissantChoice = selectedCategorie.toSorted((a, b) => a.price - b.price)
                affichageDesPlantes(PrixcroissantChoice)
            }

            if (planteFilter.value === 'Prix Décroissant' && selectedCategorie != '') {
                let PrixdecroissantChoice = selectedCategorie.toSorted((a, b) => b.price - a.price)
                affichageDesPlantes(PrixdecroissantChoice)
            }
        })

        //---------------------------------------------------------------------------------------------------------------------------------------------------------------------

        //------------------------------------------------------------------------------------CREATE SECTION-------------------------------------------------------------------------


        const btnAjouter = document.getElementById('btnAjouter')
        const formModal = document.getElementById('formModal')
        const btnSauvegarder = document.getElementById('btnSauvegarder')

        btnAjouter.addEventListener('click', () => {
            formModal.classList.remove('hidden')
        })

        const closeFormBtn = document.getElementById('closeFormBtn')

        closeFormBtn.addEventListener('click', () => {
            formModal.classList.add('hidden')
        })

        const nomMessageError = document.getElementById('nomMessageError')
        const nomScMessageError = document.getElementById('nomScMessageError')
        const categorieMessageError = document.getElementById('categorieMessageError')
        const arrosageMessageError = document.getElementById('arrosageMessageError')
        const expositionMessageError = document.getElementById('expositionMessageError')
        const quantityMessageError = document.getElementById('quantityMessageError')
        const prixMessageError = document.getElementById('prixMessageError')

        const nameRegex = /^(?=.*[a-zA-ZÀ-ÿœŒæÆ])[a-zA-ZÀ-ÿœŒæÆ _-]{2,}$/
        const scientificNameRegex = /^(?=.*[a-zA-ZÀ-ÿœŒæÆ])[a-zA-ZÀ-ÿœŒæÆ _-]{6,}$/
        const quantityRegex = /^\d+$/
        const priceRegex = /^\d+(\.\d+)?$/

        // ------Regex Validation----------

        function validationRegex(Name, scientificName, category, watering, exposition, quantity, price) {

            let valid = true

            const messagesError = [
                nomMessageError,
                nomScMessageError,
                categorieMessageError,
                arrosageMessageError,
                expositionMessageError,
                quantityMessageError,
                prixMessageError
            ]

            messagesError.forEach(message => {
                message.classList.add('hidden')
                message.textContent = ''
            })

            if (!nameRegex.test(Name)) {
                valid = false
                nomMessageError.classList.remove('hidden')
                nomMessageError.textContent = 'Veuillez saisir au moins 2 caractères contenant (lettres, espaces, tirets - et _ uniquement).'
            }

            if (!scientificNameRegex.test(scientificName)) {
                valid = false
                nomScMessageError.classList.remove('hidden')
                nomScMessageError.textContent = 'Veuillez saisir au moins 6 caractères contenant (lettres, espaces, tirets - et _ uniquement).'
            }

            if (category === '') {
                valid = false
                categorieMessageError.classList.remove('hidden')
                categorieMessageError.textContent = 'Veuillez choisir un choix.'
            }

            if (watering === '') {
                valid = false
                arrosageMessageError.classList.remove('hidden')
                arrosageMessageError.textContent = 'Veuillez choisir un choix.'
            }

            if (exposition === '') {
                valid = false
                expositionMessageError.classList.remove('hidden')
                expositionMessageError.textContent = 'Veuillez choisir un choix.'
            }

            if (!quantityRegex.test(quantity)) {
                valid = false
                quantityMessageError.classList.remove('hidden')
                quantityMessageError.textContent = 'Veuillez saisirun nombre entier positif (chiffres sans virgule ni point).'
            }

            if (!priceRegex.test(price)) {
                valid = false
                prixMessageError.classList.remove('hidden')
                prixMessageError.textContent = 'Veuillez saisir un nombre positif.'
            }

            return valid
        }



        btnSauvegarder.addEventListener('click', event => {

            let Name = form.nom.value
            let scientificName = form.nomScientifique.value
            let category = form.categorieSelect.value
            let watering = form.arrosageSelect.value
            let exposition = form.expositionSelect.value
            let quantity = form.quantity.value.trim()
            let price = form.prix.value.trim()

            event.preventDefault()

            if (validationRegex(Name, scientificName, category, watering, exposition, quantity, price) === true && form.plantid.value == '') {
                plantsArray.push({ id: Date.now(), name: Name, scientificName, category, watering, exposition, quantity: Number(quantity), price: Number(price), image: "assets/plant.jpg" })
                
                reference()
                pNbr2.textContent = `${reference()}`
                
                unitsNumber()
                unitspNbr2.textContent = `${unitsNumber()} Unités`
                
                valeurInvenataire()
                valInventairep2.textContent = `${valeurInvenataire()} DH`
                
                formModal.classList.add('hidden')

            }

            affichageDesPlantes(plantsArray)

        })


        //------------------------------------------------------------------------------------MODIFICATION ET SUPPRESSION SECTION-------------------------------------------------------------------------

        plantsContainer.addEventListener('click', event => {
            let btn = event.target

            if (btn.classList.contains('modifierBtn')) {
                Swal.fire({
                    title: "Êtes-vous sûr(e)",
                    text: "Voulez-vous changer cela ?",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#009205",
                    cancelButtonColor: "#707070",
                    cancelButtonText: "Non, j'ai changé d'avis.",
                    confirmButtonText: "Oui, changer-le !"
                }).then((result) => {
                    if (result.isConfirmed) {
                        modifierPlante(btn)
                    }
                });

            }

            if (btn.classList.contains('supprimerBtn')) {
                Swal.fire({
                    title: "Êtes-vous sûr(e)",
                    text: "Vous ne pourrez pas revenir en arrière !",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#009205",
                    cancelButtonColor: "#707070",
                    cancelButtonText: "Non, j'ai changé d'avis.",
                    confirmButtonText: "Oui, supprime-le !"
                }).then((result) => {
                    if (result.isConfirmed) {
                        supprimerPlante(btn)
                        Swal.fire({
                            title: "Supprimé !",
                            text: "Supprimé avec succès.",
                            icon: "success"
                        });
                    }
                });
            }
        })

        // ---------SUPPRIMER FUNCTION----------

        function supprimerPlante(btn) {

            plantsArray.splice(plantsArray.findIndex(plant => plant.id === btn.dataset.id), 1)

            reference()
            pNbr2.textContent = `${reference()}`
            unitsNumber()
            unitspNbr2.textContent = `${unitsNumber()} Unités`
            valeurInvenataire()
            valInventairep2.textContent = `${valeurInvenataire()} DH`

            affichageDesPlantes(plantsArray)
        }

        //----------MODIFICATION FUNCTION---------

        function modifierPlante(btn) {

            let plant = plantsArray.find(plant => plant.id == btn.dataset.id)

            formModal.classList.remove('hidden')

            form.nom.value = plant.name
            form.nomScientifique.value = plant.scientificName
            form.categorieSelect.value = plant.category
            form.expositionSelect.value = plant.exposition
            form.arrosageSelect.value = plant.watering
            form.quantity.value = plant.quantity
            form.prix.value = plant.price

            form.plantid.value = plant.id

            btnSauvegarder.addEventListener('click', event => {

                event.preventDefault()

                let Name = form.nom.value
                let scientificName = form.nomScientifique.value
                let category = form.categorieSelect.value
                let watering = form.arrosageSelect.value
                let exposition = form.expositionSelect.value
                let quantity = Number(form.quantity.value)
                let price = Number(form.prix.value)

                if (validationRegex(Name, scientificName, category, watering, exposition, quantity, price) === true && form.plantid.value != '') {

                    plant = plantsArray.find(plant => plant.id == form.plantid.value)

                    plant.name = Name
                    plant.scientificName = scientificName
                    plant.category = category
                    plant.exposition = exposition
                    plant.watering = watering
                    plant.quantity = quantity
                    plant.price = price
                    plant.image = plant.image

                    form.plantid.value = ''

                    reference()
                    pNbr2.textContent = `${reference()}`
                    unitsNumber()
                    unitspNbr2.textContent = `${unitsNumber()} Unités`
                    valeurInvenataire()
                    valInventairep2.textContent = `${valeurInvenataire()} DH`

                    formModal.classList.add('hidden')

                    Swal.fire({
                        title: "Modification effectuée avec succès !",
                        text: "Modifié avec succès.",
                        confirmButtonColor: "#009205",
                        icon: "success"
                    });

                }

                affichageDesPlantes(plantsArray)

            })
        }

        const weatherSearch = document.getElementById('weatherSearch')
        const meteoWidget = document.getElementById('meteoWidget')
        const meteoNotFound = document.getElementById('meteoNotFound')
        const villeMeteoInfo = document.getElementById('villeMeteoInfo')
        const weatherSearchButton = document.getElementById('weatherSearchButton')
        const villeRechercher = document.getElementById('villeRechercher')
        const degrerCelecius = document.getElementById('degrerCelecius')
        const loaderSpinner = document.getElementById('loaderSpinner')
        const windInfo = document.getElementById('windInfo')
        const precipitationInfo = document.getElementById('precipitationInfo')

        weatherSearchButton.addEventListener('click', () => {

            loaderSpinner.classList.remove('hidden')
            villeMeteoInfo.classList.add('hidden')

            fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${weatherSearch.value}&count=1&language=en&format=json`)
                .then(response => response.json())
                .then(data => {
                    console.log(data)
                    let cityName = data.results[0].name
                    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&hourly=temperature_2m,wind_speed_10m,precipitation,is_day,rain,relative_humidity_2m,weather_code&timezone=auto`)
                        .then(response => response.json())
                        .then(data => {
                            console.log(data)
                            const currentDate = new Date().toISOString().slice(0, 13)
                            console.log(data.hourly.time.findIndex(time => time.includes(currentDate)))
                            console.log(data.hourly.temperature_2m[data.hourly.time.findIndex(time => time.includes(currentDate))])

                            meteoNotFound.classList.add('hidden')
                            villeMeteoInfo.classList.remove('hidden')

                            villeRechercher.textContent = `📍 ${cityName}`
                            degrerCelecius.textContent = `${data.hourly.temperature_2m[data.hourly.time.findIndex(time => time.includes(currentDate))]}°`
                            windInfo.textContent = `${data.hourly.wind_speed_10m[data.hourly.time.findIndex(time => time.includes(currentDate))]} KM/H`
                            precipitationInfo.textContent = `${data.hourly.precipitation[data.hourly.time.findIndex(time => time.includes(currentDate))]} MM`

                        })
                }

                )
                .catch(error => {

                    meteoNotFound.classList.remove('hidden')
                    villeMeteoInfo.classList.add('hidden')

                })
                .finally(() => {
                    loaderSpinner.classList.add('hidden')
                })

        })
    })
    .catch(error => plantsNotFound.classList.remove('hidden'))