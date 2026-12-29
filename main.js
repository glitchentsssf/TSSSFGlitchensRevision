const nameInput = document.getElementById("name");
import { cardsList } from './cardslist.js'

//We get the total number of cards in the database and display it to the user
let cardCount = document.getElementById("card-count");
let shownCards = cardsList.length;
cardCount.textContent = shownCards;

//Get the dialog box, open button for desktop, open button for mobile, and the close button inside the dialog box
const dialog = document.getElementById("dialog-box");
const openButtonMobile = document.getElementById("open-syntax-mobile");
const openButtonDesktop = document.getElementById("open-syntax-desktop");
const closeButton = document.getElementById("close");

//Add listener to the open button on mobile
openButtonMobile.addEventListener("click", () => {
  dialog.showModal();
  //Make it so the user can't scroll the main page while in the dialog box
  document.body.classList.add("no-scroll");
  dialog.scrollTop = 0;
});

//Add listener to the open button on desktop
openButtonDesktop.addEventListener("click", () => {
  dialog.showModal();
  document.body.classList.add("no-scroll");
  //Make it so the user can't scroll the main page while in the dialog box
  dialog.scrollTop = 0;
});

//Add listener to the dialog box close button
dialog.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
});

// Add lister to the dialog box that removes the inability to scroll the main page once the dialog box is closed
closeButton.addEventListener("click", () => {
  dialog.close();
});

//Add listener to the dialog box so if the user clicks outside of it it closes
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
        dialog.close();
    }
});


//Get the mobile menu, button to open the mobile menu, and the links in the mobile menu
const mobileMenu = document.getElementById("mobile-menu");
const mobileMenuButton = document.getElementById("menu-button");
const mobileMenuButtons = document.getElementById("menu-links");

//Add listener to the open menu button on mobile so that when it's clicked the mobile menu links are shown
mobileMenuButton.addEventListener("click", () => {
  mobileMenu.classList.toggle("mobile-menu-open");
  mobileMenuButtons.classList.toggle("hidden");
  
});


/*
//Tool for me during the development. Current number of imported cards divided by the total number of cards I need to import and then display it as a percentage
let numerator = document.getElementById("card-percent-numerator");
numerator.textContent = cardsList.length;
let denominator = document.getElementById("card-percent-denominator");
denominator.textContent = 1026;
let percentage = document.getElementById("percent-done");
percentage.textContent = ((cardsList.length / 1026)*100).toFixed(2);
*/

//Create the cardsContainer div
const cardsContainer = document.getElementById("cards-container");
//We then loop through the cardsList and create a div for each card, then we append that div to the cardsContainer
for (let i = 0; i < cardsList.length; i++) {

  //Create the div tag
  const cardItem = document.createElement("div");
  cardItem.id = ("card-" + String(i));

  //Our current card we are putting into the div
  const card = cardsList[i];

  //Insert the link
  const cardLink = document.createElement("a");
  cardLink.href = card.Link;
  cardLink.target = "_blank";
  cardItem.appendChild(cardLink);

  //Insert the img
  const cardImage = document.createElement("img");
  cardImage.src = card.Image;
  cardImage.loading = "lazy";
  cardImage.alt = cardsList[i].Name;
  cardLink.appendChild(cardImage);

  //Add the class card-item for styling later
  cardItem.classList.add("card-item");

  //Lastly append the card to the cardsContainer
  cardsContainer.appendChild(cardItem);
}

function parseQuery(query) {
    query = query.toLowerCase();

    const terms = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < query.length; i++) {
        const char = query[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        }
        else if (/\s/.test(char) && !inQuotes) {
            if (current.length > 0) {
                terms.push(current === "or" ? "OR" : current);
                current = "";
            }
        }
        else {
            current += char;
        }
    }

    if (current.length > 0) {
        terms.push(current === "or" && !inQuotes ? "OR" : current);
    }

    return terms;
}

//Event for when the ENTER key is pressed
nameInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
    const intitalSearch = nameInput.value.toLowerCase();
    const terms = [];
    let current = "";
    let inQuotes = false;
    let wasQuoted = false;

    for (let i = 0; i < intitalSearch.length; i++) {
        const char = intitalSearch[i];

        if (char === '"') {
            inQuotes = !inQuotes;
            wasQuoted = true;
        }
        else if (/\s/.test(char) && !inQuotes) {
            if (current.length > 0) {
                terms.push(current === "or" && !wasQuoted ? "OR" : current);
                current = "";
                wasQuoted = false;
            }
        }
        else {
            current += char;
        }
    }

    if (current.length > 0) {
        terms.push(current === "or" && !wasQuoted ? "OR" : current);
    }
      //We take the input from the user and lowercase it to make matching case easier
      let searchTerms = terms;
        //We default to our current card being index 0 just to initialize it
        let currentCard = document.getElementById("card-0");
        //Same reasoning for individualSearchTerms and notOperator. Just needs initialized first
        //Reset the number of shown cards to the total number of cards in the database
        shownCards = cardsList.length;
        //If the user has not input any search terms, we reveal all the cards
        if(searchTerms == ""){
          for(let i = 0; i < cardsList.length; i++){
              currentCard = document.getElementById("card-" + String(i));
              if((currentCard.classList.contains("hidden"))){
                currentCard.classList.toggle("hidden");
              }
            }
        }
        else{
          //Firstly we reveal all the cards so we can hide the ones we don't want later
          for(let i = 0; i < cardsList.length; i++){
                currentCard = document.getElementById("card-" + String(i));
                if((currentCard.classList.contains("hidden"))){
                  currentCard.classList.toggle("hidden");
                }
              }
          //We split the search into seperate terms so we search each one individually. The OR operator is " / " and the AND operator is " | ". We split by the AND operator first, then the OR operator
          let orOperator = false;
          //Loop through the search terms and check if the current card matches any of the criteria. If it does not, we hide it
          for(let k = 0; k < searchTerms.length; k++){
            //Splits our current search term and then checks each part of that array
            //If the user did not use the OR operator, this will just be an array of length 1
            let individualSearchTerms = searchTerms[k];
            if(individualSearchTerms == "OR"){
                  orOperator = true;
                  continue;
            }
            for(let i = 0; i < cardsList.length; i++){
              //Our current card we are checking against the search terms
              let currentCard = document.getElementById("card-" + String(i));
              //Initialize foundCriteria to false, so we assume that we are not going to find any matches and also initialize notOperator to false becuase we assume they are doing a normal search
              let foundCriteria = false;
              let notOperator = false;
              let tempSearchTerm = individualSearchTerms;
              let checkNot = tempSearchTerm.substring(1, -1);
              if(checkNot == "-"){
                tempSearchTerm = individualSearchTerms[0].substring(1, individualSearchTerms[0].length);
                notOperator = true;
              }
              //Type
              if((tempSearchTerm.indexOf("type:") == 0 || tempSearchTerm.indexOf("t:") == 0)){
                if(tempSearchTerm.indexOf("type:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(5);
                }
                else if(tempSearchTerm.indexOf("t:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Type.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Type.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Gender
              else if((cardsList[i].Type.toLowerCase() == "pony" || cardsList[i].Type.toLowerCase() == "start") && (tempSearchTerm.indexOf("gender:") == 0 || tempSearchTerm.indexOf("g:") == 0)){
                if(tempSearchTerm.indexOf("gender:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(7);
                }
                else if(tempSearchTerm.indexOf("g:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Gender.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Gender.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Species
              //Excludes Ships and Goals becuase they don't have a Species
              else if((cardsList[i].Type.toLowerCase() == "pony" || cardsList[i].Type.toLowerCase() == "start") && (tempSearchTerm.indexOf("species:") == 0 || tempSearchTerm.indexOf("s:") == 0)){
                if(tempSearchTerm.indexOf("species:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(8);
                }
                else if(tempSearchTerm.indexOf("s:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Species.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Species.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Timeline
              //Excludes Ships and Goals becuase they don't have a Timeline
              else if((cardsList[i].Type.toLowerCase() == "pony" || cardsList[i].Type.toLowerCase() == "start") && (tempSearchTerm.indexOf("timeline:") == 0 || tempSearchTerm.indexOf("tl:") == 0)){
                if(tempSearchTerm.indexOf("timeline:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(9);
                }
                else if(tempSearchTerm.indexOf("tl:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(3);
                }
                if(cardsList[i].Timeline.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Timeline.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Keywords
              //Excludes Goals becuase they don't have keywords
              else if((!(cardsList[i].Type.toLowerCase() == "goal")) && (tempSearchTerm.indexOf("keyword:") == 0 || tempSearchTerm.indexOf("k:") == 0)){
                if(tempSearchTerm.indexOf("keyword:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(8);
                }
                else if(tempSearchTerm.indexOf("k:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Keywords.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Keywords.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Number of Keywords
              //Excludes Goals becuase they don't have keywords
              else if((!(cardsList[i].Type.toLowerCase() == "goal")) && (tempSearchTerm.indexOf("number of keywords:") == 0 || tempSearchTerm.indexOf("numk:") == 0)){
                let splitNumKeywords = "";
                if(!(cardsList[i].Keywords == "(None)")){
                  splitNumKeywords = cardsList[i].Keywords.split(",");
                }
                if(tempSearchTerm.indexOf("number of keywords:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(19);
                }
                else if(tempSearchTerm.indexOf("numk:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(5);
                }
                if(tempSearchTerm.indexOf("<") == 0){
                  tempSearchTerm = tempSearchTerm.substring(1);
                  if(splitNumKeywords.length < parseInt(tempSearchTerm) && notOperator == false){
                    foundCriteria = true;
                  }
                  else if(!(splitNumKeywords.length < parseInt(tempSearchTerm)) && notOperator == true){
                    foundCriteria = true;
                  }
                }
                else if(tempSearchTerm.indexOf(">") == 0){
                  tempSearchTerm = tempSearchTerm.substring(1);
                  if(splitNumKeywords.length > parseInt(tempSearchTerm) && notOperator == false){
                    foundCriteria = true;
                  }
                  else if(!(splitNumKeywords.length > parseInt(tempSearchTerm)) && notOperator == true){
                    foundCriteria = true;
                  }  
                }
                else if((splitNumKeywords.length == parseInt(tempSearchTerm)) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!(splitNumKeywords.length == parseInt(tempSearchTerm)) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Is a Background Pony
              //Non-Mane 6, Non-OC Ponies with 2 or fewer keywords
              //Excludes Goals becuase they don't have keywords
              else if((!(cardsList[i].Type.toLowerCase() == "goal")) && (tempSearchTerm.indexOf("is:background-pony") == 0)){
                let splitNumKeywords = "";
                if(!(cardsList[i].Keywords == "(None)")){
                  splitNumKeywords = cardsList[i].Keywords.split(",");
                }
                if((!cardsList[i].Keywords.toLowerCase().includes("oc") && !cardsList[i].Keywords.toLowerCase().includes("mane 6")) && notOperator == false && ((cardsList[i].Type.toLowerCase() == "pony") || (cardsList[i].Type.toLowerCase() == "start"))){
                  if(notOperator == false){
                    foundCriteria = true;
                  }
                }
                else if(!(!cardsList[i].Keywords.toLowerCase().includes("oc") && !cardsList[i].Keywords.toLowerCase().includes("mane 6")) && notOperator == true && ((cardsList[i].Type.toLowerCase() == "pony") || (cardsList[i].Type.toLowerCase() == "start"))){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Points
              //Limits it to Goals becuase they are the only cards that have points
              else if(cardsList[i].Type.toLowerCase() == "goal" && (tempSearchTerm.indexOf("points:") == 0 || tempSearchTerm.indexOf("pt:") == 0)){
                if(tempSearchTerm.indexOf("points:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(9);
                }
                else if(tempSearchTerm.indexOf("pt:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(3);
                }
                if(cardsList[i].Points.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Points.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Multiple Ponies
              //Excludes Ships and Goals becuase they don't have any Ponies
              else if((cardsList[i].Type.toLowerCase() == "pony" || cardsList[i].Type.toLowerCase() == "start") && (tempSearchTerm.indexOf("multiple ponies:") == 0 || tempSearchTerm.indexOf("mp:") == 0)){
                if(tempSearchTerm.indexOf("multiple ponies:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(15);
                }
                else if(tempSearchTerm.indexOf("mp:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(3);
                }
                if(cardsList[i].MultiplePonies.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].MultiplePonies.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Character
              //Excludes Ships and Goals becuase they don't have any Ponies
              else if((cardsList[i].Type.toLowerCase() == "pony" || cardsList[i].Type.toLowerCase() == "start") && (tempSearchTerm.indexOf("character:") == 0 || tempSearchTerm.indexOf("ch:") == 0)){
                console.log(cardsList[i].Character.toLowerCase());
                console.log(cardsList[i]);
                if(tempSearchTerm.indexOf("character:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(10);
                }
                else if(tempSearchTerm.indexOf("ch:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(3);
                }
                if(cardsList[i].Character.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!(cardsList[i].Character.toLowerCase().includes(tempSearchTerm)) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Power
               //Excludes Goals becuase they don't have powers
              else if(!(cardsList[i].Type.toLowerCase() == "goal") &&(tempSearchTerm.indexOf("power:") == 0 || tempSearchTerm.indexOf("p:") == 0)){
                  if(tempSearchTerm.indexOf("power:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(6);
                }
                 else if(tempSearchTerm.indexOf("p:") == 0){
                   tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Power.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Power.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Requirements
              //Limits it to Goals becuase they are the only cards that have requirements
              else if((cardsList[i].Type.toLowerCase() == "goal") && (tempSearchTerm.indexOf("requirements:") == 0 || tempSearchTerm.indexOf("rq:") == 0)){
                if(tempSearchTerm.indexOf("requirements:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(12);
                }
                else if(tempSearchTerm.indexOf("rq:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(3);
                }
                if(cardsList[i].Requirements.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Requirements.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Flavor
              else if(tempSearchTerm.indexOf("flavor:") == 0 || tempSearchTerm.indexOf("f:") == 0){
                if(tempSearchTerm.indexOf("flavor:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(7);
                }
                else if(tempSearchTerm.indexOf("f:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(2);
                }
                if(cardsList[i].Flavor.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Flavor.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Is an Offical Expansion
              //Displays cards made by Horrible People Games
              else if((tempSearchTerm.indexOf("is:official") == 0)){
                if(cardsList[i].Set.toLowerCase().includes("core deck") || cardsList[i].Set.toLowerCase().includes("extra credit") || cardsList[i].Set.toLowerCase().includes("ponyville university") || cardsList[i].Set.toLowerCase().includes("no holds barred") || cardsList[i].Set.toLowerCase().includes("2014 con exclusives") || cardsList[i].Set.toLowerCase().includes("2015 con exclusives") || cardsList[i].Set.toLowerCase().includes("2015 workshop cards") || cardsList[i].Set.toLowerCase().includes("adventure pack") || cardsList[i].Set.toLowerCase().includes("dungeon delvers") || cardsList[i].Set.toLowerCase().includes("fluffle puff pack") || cardsList[i].Set.toLowerCase().includes("gracious givers set 1") || cardsList[i].Set.toLowerCase().includes("fluffle puff pack") || cardsList[i].Set.toLowerCase().includes("gracious givers set 2") || cardsList[i].Set.toLowerCase().includes("gracious givers set 2") || cardsList[i].Set.toLowerCase().includes("hearth's warming") || cardsList[i].Set.toLowerCase().includes("new new core") || cardsList[i].Set.toLowerCase().includes("the mean six") || cardsList[i].Set.toLowerCase().includes("weeaboo paradaisu") || cardsList[i].Set.toLowerCase().includes("so long and thanks") || cardsList[i].Set.toLowerCase().includes("the box expansion")){
                  if(notOperator == false)
                  foundCriteria = true;
                }
                else if(notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Set
              else if(tempSearchTerm.indexOf("set:") == 0){
                tempSearchTerm = tempSearchTerm.substring(4);
                if(cardsList[i].Set.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                  foundCriteria = true;
                }
                else if(!cardsList[i].Set.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                  foundCriteria = true;
                }
                tempSearchTerm = individualSearchTerms[0];
              }
              //Art
                else if(tempSearchTerm.indexOf("art:") == 0){
                  tempSearchTerm = tempSearchTerm.substring(4);
                  if(cardsList[i].Art.toLowerCase().includes(tempSearchTerm) && notOperator == false){
                    foundCriteria = true;
                  }
                  else if(!cardsList[i].Art.toLowerCase().includes(tempSearchTerm) && notOperator == true){
                    foundCriteria = true;
                  }
                  tempSearchTerm = individualSearchTerms[0];
                }
                //Name
                else if(foundCriteria == false){
                  if(notOperator == false && cardsList[i].Name.toLowerCase().includes(tempSearchTerm)){
                    foundCriteria = true;
                    }
                  else if(notOperator ==  true && !cardsList[i].Name.toLowerCase().includes(tempSearchTerm)){
                    foundCriteria = true;
                    }
                }   
              if(foundCriteria == false && !(currentCard.classList.contains("hidden")) && orOperator == false){
                currentCard.classList.toggle("hidden");
                shownCards--;
              }
              else if(foundCriteria == true && (currentCard.classList.contains("hidden")) && orOperator == true){
                currentCard.classList.toggle("hidden");
                shownCards++;
              }
            }
            orOperator = false
          }
        }
      cardCount.textContent = shownCards;
    }
  }
)