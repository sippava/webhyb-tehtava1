
export type Task = {
  id: number
  text: string
  completed: 0 | 1
}

//Elikkäs tuo export type task mahdollistaa sen, että voimme käyttää Task-tyyppiä muissa tiedostoissa, kuten Row.tsx ja App.tsx. 
//id number tarkoittaa että oltava numero ja text string tarkoittaa että se on merkkijono. 
// completed number tarkoittaa että completed on numero, joka voi olla 0 tai 1, 
// riippuen siitä onko tehtävä suoritettu vai ei.

//Tämä on sama kuin viikko4