fetch('data.json')
    .then(response => response.json())
    .then(data => {

        console.log(data)
        afficherRecette(data)

    })

// role : afficher les carte recette dans ma page html
//parametre : les recettes -> tableau de recettes
//return : rien car elle affiche 

function afficherRecette(tableauRecettes) {

    //récupérer les recettes une par une -> for each

    tableauRecettes.forEach(recette => {

        console.log(recette.nom)
        console.log(recette.img)
        console.log(recette.desc)
        console.log(recette.difficulte)
        console.log(recette.tempPreparation)
        console.log(recette.tempCuisson)
        console.log(recette.portions)
        console.log(recette.ingredients)

        // afficher dans la page web les recettes : 
        document.getElementById("injecter").innerHTML += `
    

            <!--Ma carte recette-->
            <div class="flex space-between card">


                <!--DIV TITRE -->
                <div class="w100">
                    <h2 class="text-color">${recette.nom}</h2>
                    <!--div pour mes 2 i est a-->
                    <div>
                        <a href="" class="text-color"><i class="ph-fill ph-heart"></i></a>
                        <a href="" class="text-color"><i class="ph-fill ph-share-fat"></i></a>
                    </div>

                </div>


                <!--COLONNE DE GAUCHE-->
                <div class="w33">
                    <!-- div avec grosse imge + sous titre -->
                    <div class="w100">
                        <img src="${recette.img[0]}"
                            alt="" class="w50">
                        <p>${recette.nom}</p>
                    </div>

                    <!--div avec trois images-->
                    <div class="flex space-around">
                        <img src="${recette.img[1]}"
                            alt="" class="w33">
                        <img src="${recette.img[2]}"
                            alt="" class="w33">
                        <img src="${recette.img[3]}"
                            alt="" class="w33">
                    </div>
                </div>


                <!--COLONNE DU MILIEU-->
                <div class="w33">
                    <!-- div temps prepa+temp cuisson+nbr parts -->
                    <div>
                        <p><i class="ph-fill ph-fork-knife"></i>4 parts</p>
                        <p><i class="ph-fill ph-fire"></i>30 min</p>
                        <p><i class="ph-fill ph-alarm"></i>30 min</p>
                    </div>

                    <!--div pour mes details de la recettes-->
                    <div>
                        <h3>Details</h3>
                        <p>
                            ${recette.desc}</p>
                    </div>

                    <!--div qui va listé mes ingrédients-->
                    <div>
                        <h3>Ingredients</h3>
                        <ul>
                            <li>
                                <p>450 g de blancs ou de cuisses de poulet désossés et sans peau</p>
                            </li>
                            <li>
                                <p>1 oignon</p>
                            </li>
                            <li>
                                <p>2 gousses d’ail</p>
                            </li>
                            <li>
                                <p>1 cuillère à soupe de gingembre râpé ou haché</p>
                            </li>
                            <li>
                                <p>2 cuillères à soupe de poudre de curry (à ajuster selon le goût)</p>
                            </li>
                            <li>
                                <p>1 boîte de tomates en dés</p>
                            </li>
                            <li>
                                <p>1 boîte de lait de coco</p>
                            </li>
                            <li>
                                <p>Sel et poivre, selon le goût</p>
                            </li>
                            <li>
                                <p>Feuilles de coriandre fraîche, hachées</p>
                            </li>
                            <li>
                                <p>Riz cuit ou pain naan, pour accompagner</p>
                            </li>
                        </ul>
                    </div>
                </div>


                <!--COLONNE DE DROITE -->
                <div class="w33">
                    <h3>Étapes</h3>
                    <ul>
                        <li>
                            <p>Émincez l'oignon, hachez l’ail, râpez ou hachez le gingembre, et découpez le poulet en
                                morceaux de taille égale.</p>
                        </li>
                        <li>
                            <p>Dans une grande poêle ou une cocotte, faites chauffer un peu d’huile. Ajoutez l’oignon et
                                faites-le revenir jusqu’à ce qu’il soit translucide. Ajoutez ensuite l’ail et le
                                gingembre, puis faites revenir 1 à 2 minutes de plus.</p>
                        </li>
                        <li>
                            <p>Ajoutez les morceaux de poulet dans la poêle et faites-les dorer de tous les côtés.</p>
                        </li>
                        <li>
                            <p>Saupoudrez le curry en poudre sur le poulet et mélangez bien pour enrober tous les
                                ingrédients. Laissez cuire 1 à 2 minutes pour faire ressortir les arômes.</p>
                        </li>
                        <li>
                            <p>Ajoutez les tomates en dés (avec leur jus) et le lait de coco. Mélangez bien. Portez à
                                ébullition, puis réduisez le feu et laissez mijoter à couvert pendant environ 20
                                minutes, ou jusqu’à ce que le poulet soit bien cuit et la sauce légèrement épaissie.</p>
                        </li>
                        <li>
                            <p>Salez et poivrez selon votre goût. Si vous aimez les plats plus épicés, vous pouvez
                                ajouter des flocons de piment ou du piment frais à ce stade.</p>
                        </li>
                        <li>
                            <p>Parsemez de coriandre fraîche hachée et servez chaud avec du riz basmati ou du pain naan.
                            </p>
                        </li>
                    </ul>
                </div>


            </div>




    `

    });
    //quand il en recupére une, il affiche le nom de la recette en console



}



