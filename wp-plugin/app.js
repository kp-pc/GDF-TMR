/**
 * Gokul Dairy Farm - TMR Optimizer Pro
 * Dynamic feed calculations, auto-balancing engine, and report exports.
 */

// 1. Database of Ingredients (Default Values on Dry Matter Basis)
const initialFeedLibrary = {
    "maize-silage": {
        id: "maize-silage",
        name: "Maize Silage",
        category: "roughage",
        dm: 32.0,      // Dry Matter %
        cp: 8.0,       // Crude Protein % of DM
        me: 10.8,      // Metabolizable Energy MJ/kg DM
        ca: 0.22,      // Calcium % of DM
        p: 0.18,       // Phosphorus % of DM
        ndf: 45.0,     // Neutral Detergent Fiber % of DM
        cost: 7.5,     // Cost per kg as-fed (INR)
        defaultAsFed: 12.0, // Default allocation (kg)
        maxAsFed: 30.0,
        minAsFed: 0.0
    },
    "napier": {
        id: "napier",
        name: "Napier Grass (Green)",
        category: "roughage",
        dm: 22.0,
        cp: 9.5,
        me: 8.4,
        ca: 0.42,
        p: 0.24,
        ndf: 65.0,
        cost: 3.5,
        defaultAsFed: 8.0,
        maxAsFed: 25.0,
        minAsFed: 0.0
    },
    "hydro-fodder": {
        id: "hydro-fodder",
        name: "Hydroponic Fodder (Paddy/Maize)",
        category: "roughage",
        dm: 16.0,
        cp: 14.5,
        me: 11.2,
        ca: 0.28,
        p: 0.32,
        ndf: 39.0,
        cost: 6.0,
        defaultAsFed: 4.0,
        maxAsFed: 15.0,
        minAsFed: 0.0
    },
    "paddy-straw": {
        id: "paddy-straw",
        name: "Paddy Straw (Dry)",
        category: "roughage",
        dm: 90.0,
        cp: 3.8,
        me: 5.5,
        ca: 0.35,
        p: 0.08,
        ndf: 74.0,
        cost: 4.5,
        defaultAsFed: 1.5,
        maxAsFed: 5.0,
        minAsFed: 0.2 // Minimum scratch factor
    },
    "maize-grain": {
        id: "maize-grain",
        name: "Maize Grain (Crushed)",
        category: "energy",
        dm: 88.0,
        cp: 9.0,
        me: 13.0,
        ca: 0.02,
        p: 0.28,
        ndf: 12.0,
        cost: 24.0,
        defaultAsFed: 2.5,
        maxAsFed: 6.0,
        minAsFed: 0.0
    },
    "molasses": {
        id: "molasses",
        name: "Molasses",
        category: "energy",
        dm: 75.0,
        cp: 4.0,
        me: 11.5,
        ca: 0.80,
        p: 0.08,
        ndf: 0.0,
        cost: 12.0,
        defaultAsFed: 0.5,
        maxAsFed: 2.0,
        minAsFed: 0.0
    },
    "rice-dorb": {
        id: "rice-dorb",
        name: "Rice DORB (De-oiled)",
        category: "energy",
        dm: 90.0,
        cp: 14.0,
        me: 9.5,
        ca: 0.12,
        p: 1.45,
        ndf: 42.0,
        cost: 16.0,
        defaultAsFed: 1.5,
        maxAsFed: 4.0,
        minAsFed: 0.0
    },
    "mustard-cake": {
        id: "mustard-cake",
        name: "Mustard Cake (Expeller)",
        category: "protein",
        dm: 90.0,
        cp: 36.0,
        me: 10.5,
        ca: 0.65,
        p: 0.95,
        ndf: 28.0,
        cost: 32.0,
        defaultAsFed: 1.5,
        maxAsFed: 4.0,
        minAsFed: 0.0
    },
    "soy-doc": {
        id: "soy-doc",
        name: "Soybean DOC",
        category: "protein",
        dm: 90.0,
        cp: 46.5,
        me: 12.2,
        ca: 0.32,
        p: 0.68,
        ndf: 14.0,
        cost: 48.0,
        defaultAsFed: 1.0,
        maxAsFed: 3.5,
        minAsFed: 0.0
    },
    "rice-ddgs": {
        id: "rice-ddgs",
        name: "Rice DDGS",
        category: "protein",
        dm: 91.0,
        cp: 42.0,
        me: 11.5,
        ca: 0.18,
        p: 0.55,
        ndf: 32.0,
        cost: 26.0,
        defaultAsFed: 1.0,
        maxAsFed: 3.0,
        minAsFed: 0.0
    },
    "cottonseed-cake": {
        id: "cottonseed-cake",
        name: "Cottonseed Cake",
        category: "protein",
        dm: 90.0,
        cp: 23.0,
        me: 10.0,
        ca: 0.25,
        p: 0.85,
        ndf: 44.0,
        cost: 28.0,
        defaultAsFed: 1.2,
        maxAsFed: 4.0,
        minAsFed: 0.0
    },
    "mineral-mixture": {
        id: "mineral-mixture",
        name: "Chelated Mineral Mix",
        category: "mineral",
        dm: 95.0,
        cp: 0.0,
        me: 0.0,
        ca: 22.0,
        p: 12.0,
        ndf: 0.0,
        cost: 95.0,
        defaultAsFed: 0.15,
        maxAsFed: 0.3,
        minAsFed: 0.05
    },
    "salt": {
        id: "salt",
        name: "Common Salt",
        category: "mineral",
        dm: 99.0,
        cp: 0.0,
        me: 0.0,
        ca: 0.0,
        p: 0.0,
        ndf: 0.0,
        cost: 10.0,
        defaultAsFed: 0.05,
        maxAsFed: 0.1,
        minAsFed: 0.02
    },
    "dcp": {
        id: "dcp",
        name: "Dicalcium Phosphate (DCP)",
        category: "mineral",
        dm: 98.0,
        cp: 0.0,
        me: 0.0,
        ca: 23.0,
        p: 18.0,
        ndf: 0.0,
        cost: 45.0,
        defaultAsFed: 0.08,
        maxAsFed: 0.2,
        minAsFed: 0.0
    }
};

// 2. Database of Herbal Additives (Typical dosages in grams/day)
const herbalLibrary = [
    {
        id: "shatavari",
        name: "Dry Shatavari (Asparagus)",
        doseMin: 30,
        doseMax: 50,
        unit: "g",
        desc: "Acts as a potent natural galactagogue. Stimulates prolactin hormone to boost milk secretion, improves fat percentage, and builds post-calving stamina.",
        action: "Increases Milk Yield & Fat",
        defaultDose: 40,
        cost: 280 // INR per kg
    },
    {
        id: "turmeric",
        name: "Dry Turmeric Powder",
        doseMin: 10,
        doseMax: 20,
        unit: "g",
        desc: "Excellent anti-inflammatory and antiseptic. Restricts Somatic Cell Count (SCC) to prevent clinical mastitis, and improves overall systemic immunity.",
        action: "Anti-Mastitis & Immunity",
        defaultDose: 15,
        cost: 160
    },
    {
        id: "ginger",
        name: "Dry Ginger (Sunthi)",
        doseMin: 10,
        doseMax: 15,
        unit: "g",
        desc: "Appetite stimulant and carminative. Enhances saliva secretion and improves dry matter intake in transition cows while buffering rumen pH.",
        action: "Digestion & Rumen pH buffer",
        defaultDose: 10,
        cost: 220
    },
    {
        id: "other-herbs",
        name: "Methi (Fenugreek) & Herbs Mix",
        doseMin: 20,
        doseMax: 40,
        unit: "g",
        desc: "A combination of Methi, Fennel (Saunf), and Ashwagandha. Fennel improves digestion, Methi acts as a bypass protein source, and Ashwagandha reduces stress.",
        action: "Stress Relief & Rumen Microflora",
        defaultDose: 30,
        cost: 150
    }
];

// App State
let feedLibrary = JSON.parse(JSON.stringify(initialFeedLibrary));
let activeHerbStates = {};
let currentEditingFeedId = null;

// Initialize Herb State
herbalLibrary.forEach(herb => {
    activeHerbStates[herb.id] = {
        active: true,
        dose: herb.defaultDose
    };
});

// 3. Document Elements
const elBreed = document.getElementById("cow-breed");
const elMilkingStage = document.getElementById("milking-stage");
const elBodyWeight = document.getElementById("body-weight");
const elMilkYield = document.getElementById("milk-yield");
const elMilkFat = document.getElementById("milk-fat");
const elMilkSnf = document.getElementById("milk-snf");
const elActivityLevel = document.getElementById("activity-level");

const elActualDmi = document.getElementById("actual-dmi");
const elTargetDmi = document.getElementById("target-dmi");
const elBarDmi = document.getElementById("bar-dmi");
const elMsgDmi = document.getElementById("msg-dmi");

const elActualCp = document.getElementById("actual-cp");
const elTargetCp = document.getElementById("target-cp");
const elBarCp = document.getElementById("bar-cp");
const elMsgCp = document.getElementById("msg-cp");

const elActualMe = document.getElementById("actual-me");
const elTargetMe = document.getElementById("target-me");
const elBarMe = document.getElementById("bar-me");
const elMsgMe = document.getElementById("msg-me");

const elRoughageBar = document.getElementById("ratio-roughage-bar");
const elConcentrateBar = document.getElementById("ratio-concentrate-bar");
const elMsgRatio = document.getElementById("msg-ratio");

const elValCaP = document.getElementById("val-ca-p");
const elValNdf = document.getElementById("val-ndf");
const elValCost = document.getElementById("val-cost");

const elTmrIngredientsBody = document.getElementById("tmr-ingredients-body");
const elHerbalGridContainer = document.getElementById("herbal-grid-container");
const elAlertBar = document.getElementById("alert-bar");
const elCardDmi = document.getElementById("card-dmi");
const elCardCp = document.getElementById("card-cp");
const elCardMe = document.getElementById("card-me");

// Modal Elements
const elFeedModal = document.getElementById("feed-modal");
const elModalFeedTitle = document.getElementById("modal-feed-title");
const elEditFeedDm = document.getElementById("edit-feed-dm");
const elEditFeedCp = document.getElementById("edit-feed-cp");
const elEditFeedMe = document.getElementById("edit-feed-me");
const elEditFeedNdf = document.getElementById("edit-feed-ndf");
const elEditFeedCa = document.getElementById("edit-feed-ca");
const elEditFeedP = document.getElementById("edit-feed-p");
const elEditFeedCost = document.getElementById("edit-feed-cost");
const elModalSaveBtn = document.getElementById("modal-save-btn");
const elModalCancelBtn = document.getElementById("modal-cancel-btn");
const elModalCloseBtn = document.getElementById("modal-close-btn");

// Button Elements
const elBtnAutoBalance = document.getElementById("btn-auto-balance");
const elBtnReset = document.getElementById("btn-reset");
const elBtnPrint = document.getElementById("btn-print");

// 4. Set Default Values Based on Breed Selection
function handleBreedChange() {
    const breed = elBreed.value;
    if (breed === "jersey") {
        elBodyWeight.value = 400;
        elMilkFat.value = 4.5;
        elMilkSnf.value = 8.6;
    } else if (breed === "hf") {
        elBodyWeight.value = 580;
        elMilkFat.value = 3.5;
        elMilkSnf.value = 8.3;
    } else if (breed === "cross") {
        elBodyWeight.value = 450;
        elMilkFat.value = 4.0;
        elMilkSnf.value = 8.4;
    } else if (breed === "desi") {
        elBodyWeight.value = 350;
        elMilkFat.value = 4.8;
        elMilkSnf.value = 8.7;
    }
    updateRequirements();
}

// Adjust UI visibilities based on Milking Stage selection
function handleMilkingStageChange() {
    const stage = elMilkingStage.value;
    const milkYieldGroup = document.getElementById("milk-yield-group");
    const milkSpecsGroup = document.getElementById("milk-specs-group");

    if (stage === "dry" || stage === "heifer") {
        milkYieldGroup.classList.add("hidden");
        milkSpecsGroup.classList.add("hidden");
        elMilkYield.value = 0;
    } else {
        milkYieldGroup.classList.remove("hidden");
        milkSpecsGroup.classList.remove("hidden");
        if (parseFloat(elMilkYield.value) === 0) {
            elMilkYield.value = elBreed.value === "jersey" ? 18 : 25;
        }
    }
    updateRequirements();
}

// 5. Scientific Nutrient Requirements Engine (NRC / ICAR Standard)
function calculateTargets() {
    const breed = elBreed.value;
    const stage = elMilkingStage.value;
    const bw = parseFloat(elBodyWeight.value) || 400;
    const milk = parseFloat(elMilkYield.value) || 0;
    const fat = parseFloat(elMilkFat.value) || 4.0;
    const snf = parseFloat(elMilkSnf.value) || 8.5;
    const activity = elActivityLevel.value;

    let targetDmi = 0;
    let targetCp = 0;  // in g/day
    let targetMe = 0;  // in MJ/day
    let targetCa = 0;  // in g/day
    let targetP = 0;   // in g/day

    // --- Fat Corrected Milk (4% FCM) ---
    const fcm = milk * (0.4 + 15 * (fat / 100));

    // --- 1. DRY MATTER INTAKE (DMI) TARGET ---
    if (stage === "heifer") {
        targetDmi = bw * 0.0215; // 2.15% of Body Weight
    } else if (stage === "dry") {
        targetDmi = bw * 0.019;  // 1.9% of Body Weight
    } else { // Lactating (Early, Mid, Late)
        targetDmi = (0.0185 * bw) + (0.305 * fcm);
        
        // Stage corrections for lag in appetite during early lactation
        if (stage === "early") {
            targetDmi *= 0.92; // Appetite is depressed post calving
        } else if (stage === "late") {
            targetDmi *= 1.05; // Replenishing body stores
        }
    }
    targetDmi = parseFloat(targetDmi.toFixed(2));

    // --- 2. METABOLIZABLE ENERGY (ME) TARGET ---
    // Maintenance Energy (MJ/day) = 0.5 * BW^0.75
    let maintenanceMe = 0.485 * Math.pow(bw, 0.75);
    
    // Activity Allowance
    let activityFactor = 1.0;
    if (activity === "semi") activityFactor = 1.1;
    if (activity === "grazing") activityFactor = 1.25;
    
    let activityMe = maintenanceMe * (activityFactor - 1.0);
    
    // Milk Production Energy (MJ/kg milk) = 1.63 + 0.4*Fat + 0.25*SNF
    let energyPerKgMilk = 1.63 + (0.4 * fat) + (0.25 * snf);
    let lactationMe = milk * energyPerKgMilk;

    // Pregnancy Energy (for late dry cow)
    let pregnancyMe = 0;
    if (stage === "dry") {
        pregnancyMe = 35.0; // Close-up pregnancy energy allocation
    } else if (stage === "heifer") {
        pregnancyMe = 10.0; // Growth allowance
    }

    targetMe = maintenanceMe + activityMe + lactationMe + pregnancyMe;
    targetMe = parseFloat(targetMe.toFixed(1));

    // --- 3. CRUDE PROTEIN (CP) TARGET ---
    // Maintenance CP (g/day) = 1.0 * BW
    let maintenanceCp = 0.9 * bw;

    // Milk Production CP (g/day): ~85g CP per kg milk for HF, ~95g CP per kg for Jersey
    let cpPerKgMilk = breed === "jersey" ? 95 : 88;
    let lactationCp = milk * cpPerKgMilk;

    // Growth/Pregnancy CP
    let growthPregnancyCp = 0;
    if (stage === "dry") {
        growthPregnancyCp = 350; // Late gestation fetal accretion
    } else if (stage === "heifer") {
        growthPregnancyCp = 280; // Growth accretion
    }

    targetCp = maintenanceCp + lactationCp + growthPregnancyCp;

    // Convert CP target to percent of dry matter intake
    let targetCpPercent = (targetCp / (targetDmi * 10)) || 14.5;
    targetCpPercent = parseFloat(targetCpPercent.toFixed(1));

    // Safety margins / biological ranges check
    if (targetCpPercent < 11.5) targetCpPercent = 11.5;
    if (targetCpPercent > 18.0) targetCpPercent = 18.0;

    // --- 4. CALCIUM & PHOSPHORUS TARGETS ---
    if (stage === "heifer") {
        targetCa = 28; targetP = 18;
    } else if (stage === "dry") {
        targetCa = 35; targetP = 22; // Moderate calcium to prevent hypocalcemia post-calving
    } else {
        // Maintenance + Milk yield (1.22g Ca and 0.95g P per kg milk)
        targetCa = 16 + (1.25 * milk);
        targetP = 11 + (0.92 * milk);
    }
    targetCa = parseFloat(targetCa.toFixed(1));
    targetP = parseFloat(targetP.toFixed(1));

    return {
        dmi: targetDmi,
        cpPercent: targetCpPercent,
        me: targetMe,
        ca: targetCa,
        p: targetP
    };
}

// Update requirement labels on UI
function updateRequirements() {
    const targets = calculateTargets();
    
    elTargetDmi.textContent = targets.dmi.toFixed(2);
    elTargetCp.textContent = targets.cpPercent.toFixed(1);
    elTargetMe.textContent = targets.me.toFixed(1);

    recalculateActuals();
}

// 6. Recalculate Actual Formulation Values
function recalculateActuals() {
    const targets = calculateTargets();
    let totalAsFed = 0;
    let totalDm = 0;
    let totalCpGrams = 0;
    let totalMeMJ = 0;
    let totalCaGrams = 0;
    let totalPGrams = 0;
    let totalNdfGrams = 0;
    let totalCost = 0;
    
    let roughageDm = 0;
    let concentrateDm = 0;

    // Loop through library and pull slider values
    for (const key in feedLibrary) {
        const feed = feedLibrary[key];
        const chk = document.getElementById(`chk-${key}`);
        if (!chk || !chk.checked) continue;

        const slider = document.getElementById(`slider-${key}`);
        let asFed = 0;
        if (slider) {
            asFed = parseFloat(slider.value) || 0;
        }

        feed.asFed = asFed;
        const feedDm = asFed * (feed.dm / 100);
        
        totalAsFed += asFed;
        totalDm += feedDm;
        
        totalCpGrams += feedDm * (feed.cp / 100) * 1000;
        totalMeMJ += feedDm * feed.me;
        totalCaGrams += feedDm * (feed.ca / 100) * 1000;
        totalPGrams += feedDm * (feed.p / 100) * 1000;
        totalNdfGrams += feedDm * (feed.ndf / 100) * 1000;
        totalCost += asFed * feed.cost;

        // Categorize for R:C ratio
        if (feed.category === "roughage") {
            roughageDm += feedDm;
        } else if (feed.category === "energy" || feed.category === "protein" || feed.category === "mineral") {
            concentrateDm += feedDm;
        }

        // Update corresponding cell readouts in the table
        const readDm = document.getElementById(`read-dm-${key}`);
        const readCost = document.getElementById(`read-cost-${key}`);
        if (readDm) readDm.textContent = feedDm.toFixed(2);
        if (readCost) readCost.textContent = `₹${(asFed * feed.cost).toFixed(1)}`;
    }

    // Herb costs
    let totalHerbCost = 0;
    herbalLibrary.forEach(herb => {
        const chk = document.getElementById(`chk-${herb.id}`);
        if (chk && chk.checked) {
            const state = activeHerbStates[herb.id];
            const herbCost = (state.dose / 1000) * herb.cost;
            totalHerbCost += herbCost;
            totalCost += herbCost;
        }
    });

    // Handle empty feed case
    const actualCpPercent = totalDm > 0 ? (totalCpGrams / 10) / totalDm : 0;
    const actualNdfPercent = totalDm > 0 ? (totalNdfGrams / 10) / totalDm : 0;

    // Update Dashboard Metrics
    elActualDmi.textContent = totalDm.toFixed(2);
    elActualCp.textContent = actualCpPercent.toFixed(1);
    elActualMe.textContent = totalMeMJ.toFixed(1);

    // Progress Bar Scales & Visual Feedback
    updateProgressBar(elBarDmi, totalDm, targets.dmi, elCardDmi, elMsgDmi, "kg DMI", 0.05);
    updateProgressBar(elBarCp, actualCpPercent, targets.cpPercent, elCardCp, elMsgCp, "% CP", 0.05);
    updateProgressBar(elBarMe, totalMeMJ, targets.me, elCardMe, elMsgMe, "MJ ME", 0.05);

    // Roughage : Concentrate Ratio
    const totalRcDm = roughageDm + concentrateDm;
    if (totalRcDm > 0) {
        const roughPercent = Math.round((roughageDm / totalRcDm) * 100);
        const concPercent = 100 - roughPercent;
        
        elRoughageBar.style.width = `${roughPercent}%`;
        elRoughageBar.textContent = `Roughage: ${roughPercent}%`;
        elConcentrateBar.style.width = `${concPercent}%`;
        elConcentrateBar.textContent = `Concentrate: ${concPercent}%`;

        // Validation message for fiber health
        if (roughPercent < 45) {
            elMsgRatio.textContent = "⚠ Rumen Acidosis Risk! Add more roughage or straw (scratch factor).";
            elMsgRatio.style.color = "var(--text-danger)";
        } else if (roughPercent > 75 && targets.cpPercent > 14) {
            elMsgRatio.textContent = "⚠ High Bulk Diet! Rumen fill will limit energy intake. Increase cakes/concentrates.";
            elMsgRatio.style.color = "var(--text-warning)";
        } else {
            elMsgRatio.textContent = "✔ Rumen buffering capacity optimized.";
            elMsgRatio.style.color = "var(--text-muted)";
        }
    } else {
        elRoughageBar.style.width = "50%";
        elConcentrateBar.style.width = "50%";
        elRoughageBar.textContent = "Roughage: 0%";
        elConcentrateBar.textContent = "Concentrate: 0%";
        elMsgRatio.textContent = "Awaiting feeds.";
        elMsgRatio.style.color = "var(--text-muted)";
    }

    // Mineral Ratio & Fiber
    const caPRatio = totalPGrams > 0 ? (totalCaGrams / totalPGrams).toFixed(2) : "0.00";
    elValCaP.textContent = `${caPRatio} : 1`;
    if (totalPGrams > 0) {
        const ratioVal = totalCaGrams / totalPGrams;
        if (ratioVal < 1.3 || ratioVal > 2.5) {
            elValCaP.className = "value text-danger";
        } else {
            elValCaP.className = "value text-success";
        }
    }
    
    elValNdf.textContent = `${actualNdfPercent.toFixed(1)}%`;
    if (actualNdfPercent > 0) {
        if (actualNdfPercent < 27) {
            elValNdf.className = "value text-danger"; // Risk of bloating/acidosis
        } else if (actualNdfPercent > 48) {
            elValNdf.className = "value text-warning"; // Low digestibility
        } else {
            elValNdf.className = "value text-success";
        }
    }

    // Feed Cost
    elValCost.textContent = `₹${totalCost.toFixed(2)}`;

    // Sync reports data for print mode
    syncPrintTemplate(targets, totalDm, actualCpPercent, totalMeMJ, roughageDm, totalRcDm, caPRatio, totalCost, totalAsFed, totalHerbCost);
}

// Utility to handle bar color coding
function updateProgressBar(barEl, actual, target, cardEl, msgEl, label, tolerancePercent) {
    if (target === 0) {
        barEl.style.width = "0%";
        barEl.className = "progress-bar";
        msgEl.textContent = "Awaiting configuration.";
        return;
    }

    const ratio = actual / target;
    const widthVal = Math.min(ratio * 100, 100);
    barEl.style.width = `${widthVal}%`;

    const diff = ratio - 1.0;
    if (Math.abs(diff) <= tolerancePercent) {
        barEl.className = "progress-bar correct";
        msgEl.textContent = `✔ Balanced: Meets daily requirements (within ±${tolerancePercent * 100}%).`;
        msgEl.style.color = "var(--text-success)";
    } else if (diff < -tolerancePercent) {
        barEl.className = "progress-bar low";
        msgEl.textContent = `⚠ Deficiency: Under target by ${Math.abs(diff * 100).toFixed(0)}%. Add feeds.`;
        msgEl.style.color = "var(--text-warning)";
    } else {
        barEl.className = "progress-bar high";
        msgEl.textContent = `⚠ Overfed: Over target by ${(diff * 100).toFixed(0)}%. Feed waste / risk.`;
        msgEl.style.color = "var(--text-danger)";
    }
}

// 7. Inject Feeds to Formulation Table Dynamically
function renderFormulationTable() {
    elTmrIngredientsBody.innerHTML = "";

    for (const key in feedLibrary) {
        const feed = feedLibrary[key];
        const chk = document.getElementById(`chk-${key}`);
        if (!chk || !chk.checked) continue;

        const row = document.createElement("tr");
        row.id = `row-${key}`;
        row.innerHTML = `
            <td>
                <div style="font-weight: 500;">${feed.name}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: capitalize;">${feed.category}</div>
            </td>
            <td>
                <div class="slider-control-group">
                    <input type="range" id="slider-${key}" min="${feed.minAsFed}" max="${feed.maxAsFed}" step="0.1" value="${feed.asFed !== undefined ? feed.asFed : feed.defaultAsFed}">
                    <input type="number" id="num-${key}" min="${feed.minAsFed}" max="${feed.maxAsFed}" step="0.1" value="${feed.asFed !== undefined ? feed.asFed : feed.defaultAsFed}">
                </div>
            </td>
            <td><span id="read-dm-${key}">0.00</span> kg</td>
            <td style="font-weight: 500;"><span id="read-cost-${key}">₹0.0</span></td>
            <td>
                <div style="font-size: 0.75rem; color: var(--text-muted);">
                    DM: ${feed.dm}% | CP: ${feed.cp}% | ME: ${feed.me} MJ/kg
                </div>
            </td>
            <td>
                <button class="btn-icon-sm" onclick="openEditModal('${key}')" title="Edit nutritional specs">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                </button>
            </td>
        `;
        elTmrIngredientsBody.appendChild(row);

        // Bind Sliders and Inputs together
        const slider = row.querySelector(`#slider-${key}`);
        const num = row.querySelector(`#num-${key}`);

        slider.addEventListener("input", (e) => {
            num.value = parseFloat(e.target.value).toFixed(1);
            recalculateActuals();
        });

        num.addEventListener("change", (e) => {
            let val = parseFloat(e.target.value) || 0;
            if (val < feed.minAsFed) val = feed.minAsFed;
            if (val > feed.maxAsFed) val = feed.maxAsFed;
            e.target.value = val.toFixed(1);
            slider.value = val;
            recalculateActuals();
        });
    }

    recalculateActuals();
}

// 8. Inject Herbal Section Dynamically
function renderHerbalCards() {
    elHerbalGridContainer.innerHTML = "";
    
    herbalLibrary.forEach(herb => {
        const chkToggle = document.getElementById(`chk-${herb.id}`);
        const isChecked = chkToggle ? chkToggle.checked : true;
        const state = activeHerbStates[herb.id];

        const card = document.createElement("div");
        card.className = `herb-card ${isChecked ? "active" : "hidden"}`;
        card.id = `herb-card-${herb.id}`;
        card.innerHTML = `
            <div class="herb-header">
                <h4>${herb.name}</h4>
                <div style="font-size: 0.75rem; font-weight: bold; color: var(--text-muted);">${herb.action}</div>
            </div>
            <p class="herb-desc">${herb.desc}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 10px;">
                <span class="herb-dose">Dose: ${state.dose}${herb.unit}/day</span>
                <div class="slider-control-group" style="width: 50%;">
                    <input type="range" id="slider-herb-${herb.id}" min="${herb.doseMin}" max="${herb.doseMax}" step="1" value="${state.dose}">
                </div>
            </div>
            <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
                Estimated cost: ₹${((state.dose / 1000) * herb.cost).toFixed(2)}/day (₹${herb.cost}/kg)
            </div>
        `;
        elHerbalGridContainer.appendChild(card);

        const range = card.querySelector(`#slider-herb-${herb.id}`);
        range.addEventListener("input", (e) => {
            const val = parseInt(e.target.value) || herb.defaultDose;
            activeHerbStates[herb.id].dose = val;
            card.querySelector(".herb-dose").textContent = `Dose: ${val}${herb.unit}/day`;
            recalculateActuals();
        });
    });
}

// Handle Checkbox Toggles for Ingredients list
function handleIngredientToggle(e) {
    const key = e.target.id.replace("chk-", "");
    
    // If it's a herb, toggle the card visibility
    const isHerb = herbalLibrary.some(h => h.id === key);
    if (isHerb) {
        const card = document.getElementById(`herb-card-${key}`);
        if (card) {
            if (e.target.checked) {
                card.classList.remove("hidden");
                card.classList.add("active");
            } else {
                card.classList.add("hidden");
                card.classList.remove("active");
            }
        }
    } else {
        renderFormulationTable();
    }
    recalculateActuals();
}

// 9. Automated Feed Balancing Engine (AI Heuristic Solver)
function autoBalanceRation() {
    const targets = calculateTargets();
    
    // Gather active ingredients
    const activeFeeds = [];
    for (const key in feedLibrary) {
        const chk = document.getElementById(`chk-${key}`);
        if (chk && chk.checked) {
            activeFeeds.push(feedLibrary[key]);
        }
    }

    if (activeFeeds.length === 0) {
        showAlert("Please select at least 2 ingredients from the library sidebar to balance.", "error");
        return;
    }

    showAlert("Running biological TMR optimizer... Balancing CP and energy levels.", "success");

    // Initialize all feeds to simple base values
    activeFeeds.forEach(feed => {
        feed.tempAsFed = (feed.defaultAsFed + feed.minAsFed) / 2;
    });

    let bestSolution = null;
    let minError = Infinity;

    // Heuristic Gradient Adjustment Loop
    const iterations = 500;
    const learningRate = 0.05;

    for (let i = 0; i < iterations; i++) {
        // Compute current metrics
        let totalDm = 0;
        let totalCpGrams = 0;
        let totalMeMJ = 0;
        let totalCaGrams = 0;
        let totalPGrams = 0;
        let roughageDm = 0;

        activeFeeds.forEach(feed => {
            const feedDm = feed.tempAsFed * (feed.dm / 100);
            totalDm += feedDm;
            totalCpGrams += feedDm * (feed.cp / 100) * 1000;
            totalMeMJ += feedDm * feed.me;
            totalCaGrams += feedDm * (feed.ca / 100) * 1000;
            totalPGrams += feedDm * (feed.p / 100) * 1000;
            if (feed.category === "roughage") roughageDm += feedDm;
        });

        const actualCpPercent = totalDm > 0 ? (totalCpGrams / 10) / totalDm : 0;

        // Calculate Errors relative to targets
        const dmiErr = targets.dmi - totalDm;
        const cpErr = targets.cpPercent - actualCpPercent;
        const meErr = targets.me - totalMeMJ;

        // Loss function (minimize sum of squared errors)
        const loss = (dmiErr * dmiErr) + (cpErr * cpErr * 2.0) + (meErr * meErr * 0.1);

        if (loss < minError) {
            minError = loss;
            bestSolution = activeFeeds.map(f => ({ id: f.id, asFed: f.tempAsFed }));
        }

        // Adjust each feed based on category and current gaps
        activeFeeds.forEach(feed => {
            let adjustment = 0;

            // 1. General volume correction (DMI)
            if (dmiErr > 0) {
                adjustment += learningRate * (feed.dm / 100);
            } else {
                adjustment -= learningRate * (feed.dm / 100);
            }

            // 2. Crude Protein adjustment
            if (cpErr > 0) { // Need more protein
                if (feed.category === "protein") {
                    adjustment += learningRate * (feed.cp / 20);
                } else if (feed.category === "roughage" && feed.cp < 7) {
                    adjustment -= learningRate * 0.5; // Reduce straw
                }
            } else { // Excess protein
                if (feed.category === "protein") {
                    adjustment -= learningRate * (feed.cp / 20);
                }
            }

            // 3. Energy adjustment
            if (meErr > 0) { // Need more energy
                if (feed.category === "energy") {
                    adjustment += learningRate * (feed.me / 5);
                } else if (feed.id === "paddy-straw") {
                    adjustment -= learningRate * 0.3; // straw is low energy, reduce bulk
                }
            } else { // Excess energy
                if (feed.category === "energy") {
                    adjustment -= learningRate * (feed.me / 10);
                }
            }

            // Apply adjustment and clamp within limits
            feed.tempAsFed += adjustment;
            if (feed.tempAsFed < feed.minAsFed) feed.tempAsFed = feed.minAsFed;
            if (feed.tempAsFed > feed.maxAsFed) feed.tempAsFed = feed.maxAsFed;

            // Specialized limits for additives
            if (feed.category === "mineral") {
                // Minerals, Salt, DCP should scale strictly with DMI
                const mineralTarget = totalDm * (feed.id === "mineral-mixture" ? 0.015 : feed.id === "salt" ? 0.005 : 0.008);
                feed.tempAsFed = mineralTarget / (feed.dm / 100);
                if (feed.tempAsFed < feed.minAsFed) feed.tempAsFed = feed.minAsFed;
                if (feed.tempAsFed > feed.maxAsFed) feed.tempAsFed = feed.maxAsFed;
            }
        });
    }

    // Apply Best Solution back to real state
    if (bestSolution) {
        bestSolution.forEach(sol => {
            const feed = feedLibrary[sol.id];
            feed.asFed = sol.asFed;

            // Update UI elements
            const slider = document.getElementById(`slider-${sol.id}`);
            const num = document.getElementById(`num-${sol.id}`);
            if (slider) slider.value = sol.asFed.toFixed(1);
            if (num) num.value = sol.asFed.toFixed(1);
        });

        recalculateActuals();
        showAlert("TMR Auto-Balanced successfully! Nutrient values are optimized to match requirements.", "success");
    }
}

// Reset ration weights back to default values
function resetRation() {
    for (const key in feedLibrary) {
        const feed = feedLibrary[key];
        feed.asFed = feed.defaultAsFed;
        const slider = document.getElementById(`slider-${key}`);
        const num = document.getElementById(`num-${key}`);
        if (slider) slider.value = feed.defaultAsFed;
        if (num) num.value = feed.defaultAsFed;
    }
    recalculateActuals();
    showAlert("Ration weights reset to initial guideline defaults.", "warning");
}

// Alert Bar Display
function showAlert(message, type) {
    elAlertBar.textContent = message;
    elAlertBar.className = `alert-bar ${type}`;
    
    // Auto fade after 5 seconds
    setTimeout(() => {
        elAlertBar.classList.add("hidden");
    }, 5000);
}

// 10. Edit Feed Specifications (Modal Handling)
function openEditModal(feedId) {
    const feed = feedLibrary[feedId];
    currentEditingFeedId = feedId;
    
    elModalFeedTitle.textContent = `Edit Specification: ${feed.name}`;
    elEditFeedDm.value = feed.dm;
    elEditFeedCp.value = feed.cp;
    elEditFeedMe.value = feed.me;
    elEditFeedNdf.value = feed.ndf;
    elEditFeedCa.value = feed.ca;
    elEditFeedP.value = feed.p;
    elEditFeedCost.value = feed.cost;
    
    elFeedModal.classList.remove("hidden");
}

function saveFeedSpecs() {
    if (!currentEditingFeedId) return;
    const feed = feedLibrary[currentEditingFeedId];
    
    feed.dm = parseFloat(elEditFeedDm.value) || feed.dm;
    feed.cp = parseFloat(elEditFeedCp.value) || feed.cp;
    feed.me = parseFloat(elEditFeedMe.value) || feed.me;
    feed.ndf = parseFloat(elEditFeedNdf.value) || feed.ndf;
    feed.ca = parseFloat(elEditFeedCa.value) || feed.ca;
    feed.p = parseFloat(elEditFeedP.value) || feed.p;
    feed.cost = parseFloat(elEditFeedCost.value) || feed.cost;
    
    elFeedModal.classList.add("hidden");
    showAlert(`Successfully saved customized nutrient specs for ${feed.name}.`, "success");
    
    // Render the table to show updated nutrient descriptions
    renderFormulationTable();
}

function closeEditModal() {
    elFeedModal.classList.add("hidden");
    currentEditingFeedId = null;
}

// 11. Sync Print Report Layout Values
function syncPrintTemplate(targets, actualDm, actualCp, actualMe, roughageDm, totalRcDm, caPRatio, totalCost, totalAsFed, totalHerbCost) {
    const stageMap = {
        "early": "Early Lactation (1-100 Days)",
        "mid": "Mid Lactation (101-200 Days)",
        "late": "Late Lactation (201-305 Days)",
        "dry": "Dry Cow / Close-up Transition",
        "heifer": "Growing Heifer (8-21 Months)"
    };

    const breedMap = {
        "jersey": "Jersey Dairy Cow",
        "hf": "Holstein Friesian (HF)",
        "cross": "Crossbred Dairy Cattle",
        "desi": "Indigenous / Desi Cow"
    };

    // Meta details
    document.getElementById("print-breed").textContent = breedMap[elBreed.value] || "-";
    document.getElementById("print-stage").textContent = stageMap[elMilkingStage.value] || "-";
    document.getElementById("print-weight").textContent = elBodyWeight.value || "-";
    document.getElementById("print-yield").textContent = elMilkingStage.value === "dry" || elMilkingStage.value === "heifer" ? "0" : elMilkYield.value;
    document.getElementById("print-fat").textContent = elMilkFat.value || "-";
    document.getElementById("print-snf").textContent = elMilkSnf.value || "-";
    document.getElementById("print-date").textContent = new Date().toLocaleDateString("en-IN");

    // Targets vs Actuals
    document.getElementById("print-target-dmi").textContent = targets.dmi.toFixed(2);
    document.getElementById("print-actual-dmi").textContent = actualDm.toFixed(2);
    document.getElementById("print-status-dmi").textContent = getPrintStatus(actualDm, targets.dmi, 0.05);

    document.getElementById("print-target-cp").textContent = targets.cpPercent.toFixed(1);
    document.getElementById("print-actual-cp").textContent = actualCp.toFixed(1);
    document.getElementById("print-status-cp").textContent = getPrintStatus(actualCp, targets.cpPercent, 0.05);

    document.getElementById("print-target-me").textContent = targets.me.toFixed(1);
    document.getElementById("print-actual-me").textContent = actualMe.toFixed(1);
    document.getElementById("print-status-me").textContent = getPrintStatus(actualMe, targets.me, 0.05);

    const actualRoughagePercent = totalRcDm > 0 ? (roughageDm / totalRcDm * 100).toFixed(1) : "0.0";
    document.getElementById("print-actual-roughage").textContent = actualRoughagePercent;
    const roughStatus = parseFloat(actualRoughagePercent) < 45 ? "Acidosis Risk" : parseFloat(actualRoughagePercent) > 75 ? "Bulky Diet" : "Balanced";
    document.getElementById("print-status-roughage").textContent = roughStatus;

    document.getElementById("print-actual-ca-p").textContent = caPRatio;
    const caPStatus = (parseFloat(caPRatio) >= 1.3 && parseFloat(caPRatio) <= 2.5) ? "Balanced" : "Unbalanced";
    document.getElementById("print-status-ca-p").textContent = caPStatus;

    // Mixing Feed Matrix Rows
    const mixingRows = document.getElementById("print-mixing-rows");
    mixingRows.innerHTML = "";

    // Forages/Cakes/Supplements Rows
    for (const key in feedLibrary) {
        const feed = feedLibrary[key];
        const chk = document.getElementById(`chk-${key}`);
        if (!chk || !chk.checked || !feed.asFed) continue;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${feed.name}</strong></td>
            <td>${feed.asFed.toFixed(2)} kg</td>
            <td>${(feed.asFed * 10).toFixed(1)} kg</td>
            <td>${(feed.asFed * (feed.dm / 100)).toFixed(2)} kg</td>
            <td>₹${(feed.asFed * feed.cost).toFixed(1)}</td>
        `;
        mixingRows.appendChild(row);
    }

    // Herbs Rows
    herbalLibrary.forEach(herb => {
        const chk = document.getElementById(`chk-${herb.id}`);
        if (chk && chk.checked) {
            const state = activeHerbStates[herb.id];
            const cost = (state.dose / 1000) * herb.cost;
            const row = document.createElement("tr");
            row.innerHTML = `
                <td><em>${herb.name} (Herbal Additive)</em></td>
                <td>${state.dose} g</td>
                <td>${(state.dose * 10 / 1000).toFixed(2)} kg</td>
                <td>${(state.dose * 0.9 / 1000).toFixed(2)} kg</td>
                <td>₹${cost.toFixed(1)}</td>
            `;
            mixingRows.appendChild(row);
        }
    });

    // Totals Row Summary
    document.getElementById("print-total-asfed").textContent = `${totalAsFed.toFixed(2)} kg`;
    document.getElementById("print-total-batch").textContent = `${(totalAsFed * 10).toFixed(1)} kg`;
    document.getElementById("print-total-dm").textContent = `${actualDm.toFixed(2)} kg`;
    document.getElementById("print-total-cost").textContent = `₹${totalCost.toFixed(2)}`;
}

function getPrintStatus(actual, target, tolerance) {
    const diff = (actual / target) - 1.0;
    if (Math.abs(diff) <= tolerance) return "Optimal";
    if (diff < -tolerance) return `Deficit (-${Math.abs(diff * 100).toFixed(0)}%)`;
    return `Excess (+${(diff * 100).toFixed(0)}%)`;
}

// 12. Event Listeners Initialization
window.addEventListener("DOMContentLoaded", () => {
    // Breed and Stage Listeners
    elBreed.addEventListener("change", handleBreedChange);
    elMilkingStage.addEventListener("change", handleMilkingStageChange);
    
    // Re-calculations on inputs
    [elBodyWeight, elMilkYield, elMilkFat, elMilkSnf, elActivityLevel].forEach(el => {
        el.addEventListener("input", updateRequirements);
    });

    // Handle checkboxes for library lists
    const allCheckboxes = document.querySelectorAll('.ingredient-toggles input[type="checkbox"]');
    allCheckboxes.forEach(chk => {
        chk.addEventListener("change", handleIngredientToggle);
    });

    // Action Buttons
    elBtnAutoBalance.addEventListener("click", autoBalanceRation);
    elBtnReset.addEventListener("click", resetRation);
    elBtnPrint.addEventListener("click", () => window.print());

    // Modal Control Bindings
    elModalSaveBtn.addEventListener("click", saveFeedSpecs);
    elModalCancelBtn.addEventListener("click", closeEditModal);
    elModalCloseBtn.addEventListener("click", closeEditModal);

    // Initial Renders
    renderFormulationTable();
    renderHerbalCards();
    updateRequirements();

    // WordPress Profile Integration
    if (typeof tmrConfig !== 'undefined') {
        const userStatus = document.getElementById('tmr-user-status');
        const btnSave = document.getElementById('btn-save-profile');
        const btnReset = document.getElementById('btn-reset-profile');
        const btnLogin = document.getElementById('btn-login-prompt');
        
        if (tmrConfig.userId == "0") {
            // Not logged in
            if(userStatus) userStatus.textContent = "Viewing defaults. Log in to save profiles.";
            if(btnLogin) btnLogin.style.display = 'inline-block';
        } else {
            // Logged in
            if(userStatus) userStatus.textContent = "Loading your profile...";
            
            fetch(tmrConfig.restUrl, {
                method: 'GET',
                headers: { 'X-WP-Nonce': tmrConfig.nonce }
            })
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success' && data.library) {
                    feedLibrary = data.library;
                    if (data.is_custom) {
                        if(userStatus) userStatus.textContent = "Custom profile loaded.";
                        if(btnReset) btnReset.style.display = 'inline-block';
                    } else {
                        if(userStatus) userStatus.textContent = "Global defaults loaded.";
                    }
                    renderFormulationTable();
                    recalculateActuals();
                }
            })
            .catch(err => {
                console.error(err);
                if(userStatus) userStatus.textContent = "Error loading profile.";
            });

            if(btnSave) {
                btnSave.style.display = 'inline-block';
                btnSave.textContent = tmrConfig.isAdmin ? "Save Global Defaults" : "Save My Profile";
                
                btnSave.addEventListener('click', () => {
                    btnSave.disabled = true;
                    btnSave.textContent = "Saving...";
                    fetch(tmrConfig.restUrl, {
                        method: 'POST',
                        headers: {
                            'X-WP-Nonce': tmrConfig.nonce,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            library: feedLibrary,
                            is_global: tmrConfig.isAdmin
                        })
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.status === 'success') {
                            if(userStatus) userStatus.textContent = data.message;
                            if (!tmrConfig.isAdmin && btnReset) btnReset.style.display = 'inline-block';
                        }
                    })
                    .finally(() => {
                        btnSave.disabled = false;
                        btnSave.textContent = tmrConfig.isAdmin ? "Save Global Defaults" : "Save My Profile";
                    });
                });
            }

            if(btnReset) {
                btnReset.addEventListener('click', () => {
                    feedLibrary = JSON.parse(JSON.stringify(initialFeedLibrary));
                    renderFormulationTable();
                    recalculateActuals();
                    if(btnSave) btnSave.click();
                });
            }
        }
    }
});
