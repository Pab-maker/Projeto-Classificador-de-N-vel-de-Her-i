let heroName = "Zet"
let exp = 1000
let lvlTier = ""

if (exp < 1) lvlTier = "Iniciante"
 else if (exp < 1001) lvlTier = "Ferro"
 else if (exp < 2001) lvlTier = "Bronze"
 else if (exp < 5001) lvlTier = "Prata"
 else if (exp < 7001) lvlTier = "Ouro"
 else if (exp < 8001) lvlTier = "Platina"
 else if (exp < 9001) lvlTier = "Ascendente"
 else if (exp < 10001) lvlTier = "Imortal"
 else if (exp > 10000) lvlTier = "Radiante"
console.log("O herói " + heroName + " está no nível: " + lvlTier)