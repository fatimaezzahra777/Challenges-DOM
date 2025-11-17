/*
Challenge 1

const ShowAllNames = () => {
    const card = document.querySelectorAll(".card")


    card.forEach((e) => {
        let nom = e.querySelector(".card-info").children[0].textContent;
        console.log(nom)
})
}


ShowAllNames()

Challenge 2

const showUniqueNationalities = () => {
  const Sdouble = {};
  const result = [];

  personnes.forEach(p => {
    if (!Sdouble[p.nationalite]) {
      Sdouble[p.nationalite] = true;
      result.push(p.nationalite);
    }
  });

  console.log(result);
};

showUniqueNationalities();



Challenge 3

function countMoroccan() {
    let i = 0
 personnes.forEach(p => {
     if(p.nationalite=="Marocaine")
         i++
    console.log(i)
})
}
countMoroccan()

Challenge 4 

const btn = document.createElement("button");
btn.classList.add("btn");
btn.textContent = "supprimer";
const yyy = document.querySelector("#cards-container")
yyy.appendChild(btn);

const person = personnes.filter( e => e.nationalite == "Tunisienne")
const names = person.map(e => `${e.nom} ${e.prenom}`)
const cards = document.querySelectorAll(".card h3");                   

const removeTunisians   = () => {
    cards.forEach(card => {
        const h3 = card.textContent.trim()
        names.map(nm => {
            if(h3 == nm){
               card.closest('.card').remove() 
            }
        })
    })

}

btn.addEventListener('click', removeTunisians



Challenge 5

const btn = document.createElement("button");
btn.classList.add("btn");
btn.textContent = "Green";
const yyy = document.querySelector("#cards-container")
yyy.appendChild(btn);

const person = personnes.filter( e => e.nationalite == "Marocaine")
const names = person.map(e => `${e.nom} ${e.prenom}`)
const cards = document.querySelectorAll(".card h3");                   

const highlightMoroccan   = () => {
    cards.forEach(card => {
        const h3 = card.textContent.trim()
        names.map(nm => {
            if(h3 == nm){
               card.style.backgroundColor = "green"
            }
        })
    })

}

btn.addEventListener('click', highlightMoroccan)


Challenge 8


function showNamesStartingWithA() {
  personnes.forEach(p => {
    if (p.prenom.startsWith("A")) {
      console.log(`${p.nom}-${p.prenom}`);
    }
  });
}
console.log(showNamesStartingWithA())


*/

