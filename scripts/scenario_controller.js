import { showConsequence } from "./consequence_popup.js";
import { showEndingSummary } from "./ending_summary.js";
import { recordChoice } from "./choice_history.js";


// The following constants refer to the four buttons in the html

const CHOICE_1_BTN = document.getElementById('choice1');
const CHOICE_2_BTN = document.getElementById('choice2');
const CHOICE_3_BTN = document.getElementById('choice3');
const CHOICE_4_BTN = document.getElementById('choice4');

// Add event listeners to the buttons

CHOICE_1_BTN.addEventListener('click', ()=>{progressScenario(0)});
CHOICE_2_BTN.addEventListener('click', ()=>{progressScenario(1)});
CHOICE_3_BTN.addEventListener('click', ()=>{progressScenario(2)});
CHOICE_4_BTN.addEventListener('click', ()=>{progressScenario(3)});

const TEXTBOX = document.getElementById('textbox');


// This constant holds the filepaths to each background image (one is used for each path)

const BACKGROUNDS = {
    'Title': 'images/Title.jpg',
    'Move-In': './images/moveIn.jpg',
    'Move-Out': './images/moveOut.jpg',
    'Sunday': './images/sundayReset.jpg',
    'Event': './images/event.jpg'
}


// Fetches and parses the data from scenarios.json
async function fetchScenarios() {
    const DATA = await fetch('./scenarios.json');
    return await DATA.json();
}


// Stores all the data from scenarios.json

let scenarios = await fetchScenarios();


// Stores the id of the current scenario

let currentScenarioId = null;



// Updates the textbox and choice buttons to display the next scenario
function showScenario(nextId) {
    currentScenarioId = nextId;
    const NEXT_SCENARIO = scenarios[nextId];

    document.body.classList.toggle('title-screen', nextId === scenarios.Start);

    if (BACKGROUNDS[NEXT_SCENARIO.Day_Type]) {
        document.body.style.backgroundImage = `url("${BACKGROUNDS[NEXT_SCENARIO.Day_Type]}")`;
    }
    TEXTBOX.textContent = NEXT_SCENARIO.Text;
    CHOICE_1_BTN.textContent = NEXT_SCENARIO.Options[0].Text;
    CHOICE_2_BTN.textContent = NEXT_SCENARIO.Options[1].Text;
    CHOICE_3_BTN.textContent = NEXT_SCENARIO.Options[2].Text;
    CHOICE_4_BTN.textContent = NEXT_SCENARIO.Options[3].Text;
}

showScenario(scenarios.Start);


// Calls other functions to show the consequence for the scenario you chose, record that choice, and move on to the next scenario
function progressScenario(choiceIndex) {
    // Grab the object containing the current secnario and the option the player just selected

    const CURRENT_SCENARIO = scenarios[currentScenarioId];
    const SELECTED_OPTION = CURRENT_SCENARIO.Options[choiceIndex];


    // Pop up the consequence if one exists for the choice you made

    showConsequence(SELECTED_OPTION?.Consequence, SELECTED_OPTION?.score);


    // Record the choice for the summary

    if (currentScenarioId !== scenarios.Start) recordChoice(CURRENT_SCENARIO, SELECTED_OPTION);


    // Move on to the next scenario, or the ending if there is none
    
    if (SELECTED_OPTION?.Next) showScenario(SELECTED_OPTION.Next);
    else showEndingSummary();
}


// Returns the type for the path that the player is currently on
export function getDayType() {
    return scenarios[currentScenarioId].Day_Type || '';
}
