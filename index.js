/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

//state 
const state = {
  FREELANCERS : [],
  averageRate: 0 
}


function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomNumber(min, max) {
  
  min = Math.ceil(min);
  max = Math.floor(max);

  
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const freelanceGenerator = () => {
  const nameIndex = getRandomInt(NAMES.length)
  const occupationIndex = getRandomInt(OCCUPATIONS.length)
  const rate = getRandomNumber(PRICE_RANGE.min , PRICE_RANGE.max)
  
  const freelancer = {
    name: NAMES[nameIndex],
    occupation: OCCUPATIONS[occupationIndex],
    rate: rate,
    
  }

  return freelancer
}

for (let i = 0 ; i < NUM_FREELANCERS; i++) {
  state.FREELANCERS.push(freelanceGenerator())
}
console.log(state)

const aveRate = () =>{
  const arr = state.FREELANCERS;
  const total = arr.reduce((sum, freelancer ) => {return sum + freelancer.rate;}, 0);
  const average = total /arr.length;
  return Math.round(average * 100 ) / 100 ;
}

state.averageRate = aveRate();

function FreelancerComponent(freelancer) {
  return `
    <li>
      <strong>${freelancer.name}</strong> &mdash;
      ${freelancer.occupation} &mdash;
      $${freelancer.rate}/hr
    </li>
  `;
}


function FreelancerListComponent(freelancers) {
  const items = freelancers.map(f => FreelancerComponent(f)).join("");
  return `<ul>${items}</ul>`;
}

function AverageRateComponent(avg) {
  return `<h2>Average Rate: $${avg}/hr</h2>`;
  
}
// === Render Function ===
function render() {
  const root = document.getElementById("root");

  root.innerHTML = ` <h1>Freelancers</h1>
    ${AverageRateComponent(state.averageRate)}
    ${FreelancerListComponent(state.FREELANCERS)}
  `;
}

render();

console.log(render)