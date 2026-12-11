// Returns the scores of a scenario's options as an array
// Scenario is an object containing the scenario we want to grab the scores from
export function getScores(scenario) {
    return scenario?.Options
        .map((opt) => {return opt?.score;})
        .filter((s) => {return typeof s === 'number';});
}


// These variables keep track of choices and scores throughout the game

export const CHOICE_HISTORY = [];
let earnedPoints = 0;
let bestPossible = 0;
let worstPossible = 0;


// Tracks choices in CHOICE_HISTORY
// Current_scenario is an object containing the scenario that was shown when the choice was made
// Selected_option is an object containing the option that is being recorded
export function recordChoice(current_scenario, currentScenarioId, selected_option) {
    const QUESTION = current_scenario?.Text;
    const CHOICE = selected_option?.Text;
    const SELECTED_SCORE = selected_option?.score;
    const SCORES = getScores(current_scenario);
    const BEST = Math.max(...SCORES);
    const WORST = Math.min(...SCORES);
    const CONSEQUENCE = selected_option?.Consequence;
    CHOICE_HISTORY.push({
        question: QUESTION,
        choice: CHOICE,
        score: SELECTED_SCORE,
        best: BEST,
        worst: WORST,
        consequence: CONSEQUENCE || '',
        id: currentScenarioId
    });


    // Update the variables which keep track of score totals

    earnedPoints += SELECTED_SCORE;
    bestPossible += BEST;
    worstPossible += WORST;
}

// Removes the most recent choice from the history and returns it
export function popChoice() {
    const CHOICE = CHOICE_HISTORY.pop();
    if(CHOICE) {
        earnedPoints -= CHOICE.score;
        bestPossible -= CHOICE.best;
        worstPossible -= CHOICE.worst;
    }

    return CHOICE;
}


// Returns the percentage of points you obtained
export function getPercent() {
    if (bestPossible === worstPossible) return 100;
    return Math.round((earnedPoints - worstPossible) / (bestPossible - worstPossible) * 100);
}


// Returns a rank based on player's sustainability percentage
export function getRank() {
    if (bestPossible === 0) return '';
    const percent = getPercent();


    // Cutoffs split 0-100% into thirds, adjust as needed

    if (percent >= 67) return `Very Sustainable (${percent}%)`;
    if (percent >= 34) return `Somewhat Sustainable (${percent}%)`;
    return `Not Very Sustainable (${percent}%)`;
}


// Returns a comment based on player's sustainability percentage
export function getComment() {
    if (bestPossible === 0) return '';
    const percent = getPercent();


    // Cutoffs split 0-100% into thirds, adjust as needed

    if (percent >= 67) return 'Great job acting sustainably!';
    if (percent >= 34) return 'Keep up the good work, and keep learning about sustainable actions you can take in your day!';
    return 'Your actions could be more sustainable, so keep learning about sustainable actions you can take in your day!';
}