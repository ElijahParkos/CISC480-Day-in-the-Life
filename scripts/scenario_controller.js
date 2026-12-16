import { showConsequence } from "./consequence_popup.js";
import { showEndingSummary } from "./ending_summary.js";
import { recordChoice, getScores, popChoice } from "./choice_history.js";


// The following constants refer to the four choice buttons and back button in the html

const CHOICE_1_BTN = document.getElementById('choice1');
const CHOICE_2_BTN = document.getElementById('choice2');
const CHOICE_3_BTN = document.getElementById('choice3');
const CHOICE_4_BTN = document.getElementById('choice4');
const BACK_BTN = document.getElementById('back-btn');

// Add event listeners to the buttons

CHOICE_1_BTN.addEventListener('click', ()=>{progressScenario(0)});
CHOICE_2_BTN.addEventListener('click', ()=>{progressScenario(1)});
CHOICE_3_BTN.addEventListener('click', ()=>{progressScenario(2)});
CHOICE_4_BTN.addEventListener('click', ()=>{progressScenario(3)});
BACK_BTN.addEventListener('click', regressScenario);

const TEXTBOX = document.getElementById('textbox');


// This constant holds the filepaths to each background image (one is used for each path)

const BACKGROUNDS = {
    'Title': 'images/Title.jpg',
    'Move-In': './images/scenario1.jpg',
    'Move-Out': './images/scenario6.jpg',
    'Sunday': './images/scenario11.jpg',
    'Event': './images/scenario16.jpg'
}


const SCENARIO_PHOTO_FOLDER = './images/';

// Maps a scenario's file name to a different photo to use when that scenario has no photo of its own
const PHOTO_OVERRIDES = {
};

// Vertical position for each photo
const PHOTO_POSITIONS = {
    'scenario1': 'center 15%',
    'scenario2': 'center 58%',
    'scenario4': 'center 80px',
    'scenario6': 'center 50px',
    'scenario17': 'center 30px'
};

function getPhotoPosition(path) {
    const MATCH = path.match(/scenario(\d+)\.jpg$/);
    return (MATCH && PHOTO_POSITIONS[`scenario${MATCH[1]}`]) || 'center center';
}


// Counts photo requests so an older photo that loads late cannot replace a newer one
let backgroundRequest = 0;
// Remembers the photo currently on screen so it can be restored while the next one loads
let currentBackgroundPath = '';
function getScenarioPhotoPath(number) {
    return `${SCENARIO_PHOTO_FOLDER}scenario${number}.jpg`;
}
function setBackgroundFromList(paths, request) {
    const [path, ...rest] = paths;
    const IMG = new Image();
    IMG.onload = () => {
        if (request === backgroundRequest) {
            document.body.style.backgroundImage = `url("${path}")`;
            currentBackgroundPath = path;
            document.body.style.backgroundPosition = getPhotoPosition(path);
            document.body.style.backgroundColor = '#8f7e63';
        }
    };
    IMG.onerror = () => {
        if (rest.length > 0) setBackgroundFromList(rest, request);
    };
    IMG.src = path;
}
function showScenarioBackground(scenarioId, dayType) {
    const MATCH = scenarioId.match(/^Scenario(\d+)$/);
    if (!MATCH) {
    document.body.style.backgroundPosition = '';
    document.body.style.backgroundColor = '';
    return;
}
    const NUMBER = Number(MATCH[1]);
    const PATHS = [getScenarioPhotoPath(NUMBER)];
    const OVERRIDE = PHOTO_OVERRIDES[`scenario${NUMBER}`];
    if (OVERRIDE) PATHS.push(OVERRIDE);
    for (let n = NUMBER - 1; scenarios[`Scenario${n}`]?.Day_Type === dayType; n--) {
        PATHS.push(getScenarioPhotoPath(n));
    }
    PATHS.push(BACKGROUNDS[dayType]);
    // Puts the previous photo back right away
    if (currentBackgroundPath) document.body.style.backgroundImage = `url("${currentBackgroundPath}")`;
    backgroundRequest++;
    setBackgroundFromList(PATHS.filter(Boolean), backgroundRequest);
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
    // Replaces the day photo with this scenario's own photo
    showScenarioBackground(nextId, NEXT_SCENARIO.Day_Type);
    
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


    // Get best possible score for scenario player is currently answering

    const SCORES = getScores(CURRENT_SCENARIO);
    const BEST = SCORES.length > 0 ? Math.max(...SCORES) : 0;


    // Create a callback function for the consequence popup

    const NEXT_SCENARIO = () => {
        // Record the choice for the summary

        if (currentScenarioId !== scenarios.Start) recordChoice(CURRENT_SCENARIO, currentScenarioId, SELECTED_OPTION);

  
        // Move on to the next scenario, or the ending if there is none
        
        if (SELECTED_OPTION?.Next) showScenario(SELECTED_OPTION.Next);
        else showEndingSummary();
    };


    // Pop up the consequence if one exists for the choice you made

    showConsequence(SELECTED_OPTION?.Consequence, SELECTED_OPTION?.score, BEST, NEXT_SCENARIO);

}


// Returns the type for the path that the player is currently on
export function getDayType() {
    return scenarios[currentScenarioId].Day_Type || '';
}

// Moves the scenario backwards
// TODO: It seems like right now, the first move out image has a gap under the top, and it remains when we move back
function regressScenario() {
    const PREV_CHOICE = popChoice();

    if(!PREV_CHOICE) showScenario(scenarios.Start);
    else showScenario(PREV_CHOICE.id);
}