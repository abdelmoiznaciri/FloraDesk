let plantsArray = []
fetch('./assets/plants.json')
    .then(response => response.json())
    .then(data => {
        plantsArray = data.plants
        console.log(plantsArray)

        const plantsContainer = document.getElementById('plantsContainer')

        console.log(plantsContainer)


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
        pNbr2.textContent = `${plantsArray.length}`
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

        affichageDesPlantes(plantsArray)

        function affichageDesPlantes(arr) {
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
            })

        }

        const btnAjouter = document.getElementById('btnAjouter')
        const formModal = document.getElementById('formModal')
        const btnSauvegarder = document.getElementById('btnSauvegarder')
        const form = document.forms['form']

        console.log(form)

        btnAjouter.addEventListener('click', event => {
            formModal.classList.remove('hidden')
        })

        const closeFormBtn = document.getElementById('closeFormBtn')

        closeFormBtn.addEventListener('click', event => {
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
        const categorieRegex = /^(Aromatique|Succulente|Plante d'intérieur|Arbre fruitier|Plante ornementale)$/
        const quantityRegex = /^\d+$/
        const priceRegex = /^\d+(\.\d+)?$/
        const wateringRegex = /^(Fréquent|Modéré|Faible)$/
        const expositionRegex = /^(Mi-ombre|Plein soleil|Ombre|Lumière indirecte)$/

        function validationRegex() {

            Name = form.nom.value
            scientificName = form.nomScientifique.value
            category = form.categorie.value
            watering = form.arrosage.value
            exposition = form.exposition.value
            quantity = form.quantity.value
            price = form.prix.value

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
                nomMessageError.textContent = 'Veuillez saisir au moins 2 caractères contenant au moins une lettre (lettres, espaces, tirets - et _ uniquement).'
            }
            if (!scientificNameRegex.test(scientificName)) {
                valid = false
                nomScMessageError.classList.remove('hidden')
                nomScMessageError.textContent = 'Veuillez saisir au moins 6 caractères contenant au moins une lettre (lettres, espaces, tirets - et _ uniquement).'
            }
            if (!categorieRegex.test(category)) {
                valid = false
                categorieMessageError.classList.remove('hidden')
                categorieMessageError.textContent = `Veuillez sélectionner une categorie valide parmi : Aromatique, Succulente, Plante d'intérieur, Arbre fruitier ou Plante ornementale.`
            }
            if (!wateringRegex.test(watering)) {
                valid = false
                arrosageMessageError.classList.remove('hidden')
                arrosageMessageError.textContent = 'Veuillez sélectionner une fréquence valide parmi : Fréquent, Modéré ou Faible.'
            }
            if (!expositionRegex.test(exposition)) {
                valid = false
                expositionMessageError.classList.remove('hidden')
                expositionMessageError.textContent = 'Veuillez choisir une exposition valide parmi : Mi-ombre, Plein soleil, Ombre ou Lumière indirecte.'
            }
            if (!quantityRegex.test(quantity)) {
                valid = false
                quantityMessageError.classList.remove('hidden')
                quantityMessageError.textContent = 'Veuillez saisir uniquement un nombre entier (chiffres sans virgule ni point).'
            }
            if (!priceRegex.test(price)) {
                valid = false
                prixMessageError.classList.remove('hidden')
                prixMessageError.textContent = 'Veuillez saisir un nombre valide en utilisant un point pour les décimales (ex. : 12.5).'
            }

            return valid
        }

        btnSauvegarder.addEventListener('click', event => {
            event.preventDefault()
            validationRegex()
            console.log(validationRegex())
            if (validationRegex() === false) {
                console.log('valid false')
            }
            if (validationRegex() === true) {
                plantsArray.push({ name: Name, scientificName, category, watering, exposition, quantity, price, image: './assets/image2.png' })
            }
            affichageDesPlantes(plantsArray)
        })
    })