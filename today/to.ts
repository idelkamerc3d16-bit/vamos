
//Ejercicio 2
const pepo: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function parrr(klk: number[]): number[] {
  const par = klk.filter(num => num % 2 === 0);
  return par;
}
console.log(parrr(pepo)); 

//ejercicio 13
const cosa_uno: number[] = [17,13,2,2008];
const cosa_dos: number[] = [17,16,6,2008];
const union=cosa_uno.concat(cosa_dos);
console.log(union);

//join
const hola:string[]=["hola","como vas","hace tiempo ns de ti"];

const bye: string = hola.join(" - ");
console.log(bye);

//Mayúsculas 

let te:string="odio la papa";
let may:string =te.toUpperCase() ;
console.log(may);

//TRIM
let texe:string="    tu abuela en tanga";
let second=texe.trim();
console.log(second);

let tex:string="ODIO LA PAPA";
let mayo:string =tex.toLowerCase() ;
console.log(mayo);

//repeat
const palabra :string=" ,eh eh ete coco que lo tiene loco";
const repeat =palabra.repeat(3);
console.log(repeat);





