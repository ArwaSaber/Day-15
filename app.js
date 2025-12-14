let feelingSelect = document.getElementById('feelingSelect');
let feelingOutput = document.getElementById('feelingOutput');


console.log("Emotion Explorer app loaded");
console.log("DOM elements found:", feelingSelect, feelingOutput);

let feelingsData = {
    "happiness": {
        definition: "A feeling of joy, contentment, and pleasure.",
        tips: [
            "Share your happiness with others",
            "Practice activities that bring you joy regularly",
            "Keep a gratitude journal",
            "Spend time with positive people"
        ],

        imageUrl: "https://thumbs.dreamstime.com/b/child-faith-joy-happiness-685661.jpg"
    }, 
    "sadness": {
        definition: "A natural feeling of sorrow or mild depression.",
        tips: [
            "Allow yourself to feel the sadness",
            "Talk to someone you trust",
            "Engage in gentle physical activity",
            "Express your feelings through writing or art"
        ],

        imageUrl: "https://www.malvernbh.com/wp-content/uploads/2023/06/shutterstock_1846841431-1-min-1010x673.jpg"
    },
    "anxiety": {
        definition: "Feeling of worry, nervousness, or unease.",
        tips: [
            "Practice deep breathing exercises",
            "Limit caffeine and sugar intake",
            "Create a worry journal",
            "Try mindfulness meditation"
        ],

        imageUrl: "https://images.squarespace-cdn.com/content/v1/6430477e2d419a3763e0da67/1736191668012-FBR8GXGX11CCKFZCU5OJ/Best-Type-Therapy-Treatment-Anxiety-Disorder-Symptoms.jpg"
    },
    "anger": {
        definition: "A strong feeling of annoyance, displeasure, or hostility.",
        tips: [
            "Take a timeout before reacting",
            "Exercise to release tension",
            "Practice counting to 10 slowly",
            "Express your feelings calmly"
        ],
        imageUrl: "https://www.calmclinic.com/storage/images/44/qoy04v/main/w1600.png"
    },
    "frustration": {
        definition: "Feeling of dissatisfaction, often accompanied by anxiety.",
        tips: [
            "Break tasks into smaller steps",
            "Take short breaks when stuck",
            "Adjust your expectations",
            "Focus on what you can control"
        ],
        imageUrl: "https://clipart-library.com/2024/frustration/frustration-1.jpg"
    },
    "gratitude": {
        definition: "Quality of being thankful; readiness to show appreciation.",
        tips: [
            "Keep a daily gratitude journal",
            "Express thanks to others",
            "Reflect on three good things each day",
            "Write thank-you notes"
        ],
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXaP9YhUKdnBSirf4KsBn5V_87PZCndvLP_A&s"
    },
    "excitement": {
        definition: "Feeling of great enthusiasm and eagerness.",
        tips: [
            "Channel energy into creative projects",
            "Share your excitement with others",
            "Set realistic goals",
            "Document your journey"
        ],
        imageUrl: "https://cdn.eventplanner.net/imgs/rt8784_how-to-build-excitement-for-your-attendees@2x.jpg"
    },
    "fear": {
        definition: "An unpleasant emotion caused by threat of danger, pain, or harm.",
        tips: [
            "Face fears gradually",
            "Practice relaxation techniques",
            "Talk about your fears",
            "Use positive visualization"
        ],
        imageUrl: "https://static.vecteezy.com/system/resources/previews/048/267/328/non_2x/fear-concept-frightened-young-woman-sitting-on-the-floor-and-covers-her-face-with-her-hands-from-scary-ghost-metaphor-of-fears-problems-with-mental-health-scare-dread-stress-illustration-vector.jpg"
    }
};

function updateFeelingInfo() {
    let selectedFeeling = feelingSelect.value;
    
    console.log("Selected feeling:", selectedFeeling);
    
    if (!selectedFeeling) {
        showDefaultMessage();
        return;
    }
    
    let feelingInfo = feelingsData[selectedFeeling];
    
    if (!feelingInfo) {
        console.error("No data found for feeling:", selectedFeeling);
        return;
    }
    
    updateUI(selectedFeeling, feelingInfo);
}

function showDefaultMessage() {
    feelingOutput.innerHTML = `
        <h2 class="feeling-title">Welcome to Emotion Explorer</h2>
        <div class="definition">
            <p>Please select a feeling from the dropdown menu.</p>
            <p>You will get:</p>
            <ul>
                <li>A short definition</li>
                <li>Practical tips</li>
                <li>A meaningful image</li>
            </ul>
        </div>
    `;
    console.log("Showing default message");
}

function updateUI(feelingName, feelingInfo) {

    let tipsHTML = "";
    

    for (let i = 0; i < feelingInfo.tips.length; i++) {
        tipsHTML += `<li>${feelingInfo.tips[i]}</li>`;
    }
    
    let capitalizedFeeling = feelingName.charAt(0).toUpperCase() + feelingName.slice(1);
    
    feelingOutput.innerHTML = `
        <h2 class="feeling-title">${capitalizedFeeling}</h2>
        <div class="definition">
            <p><strong>Definition:</strong> ${feelingInfo.definition}</p>
        </div>
        <div class="tips-section">
            <h3>Practical Tips:</h3>
            <ul class="tips-list">${tipsHTML}</ul>
        </div>
        <div class="image-section">
            <h3>Image:</h3>
            <img src="${feelingInfo.imageUrl}" alt="${feelingName} image" class="feeling-image">
            <p><small>Image source: Unsplash</small></p>
        </div>
    `;
    
    console.log("Feeling definition:", feelingInfo.definition);
    console.log("Image URL (REAL):", feelingInfo.imageUrl);
    console.log("Tips count:", feelingInfo.tips.length);
}

feelingSelect.addEventListener('change', updateFeelingInfo);

window.addEventListener('DOMContentLoaded', function() {
    console.log("DOM fully loaded");
    showDefaultMessage();
    
    console.log("\n=== Testing Image URLs ===");
    for (let feeling in feelingsData) {
        let url = feelingsData[feeling].imageUrl;
        console.log(`${feeling}: ${url}`);
        console.log(`  URL valid: ${isValidUrl(url)}`);
    }
});

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

console.log("\n=== JavaScript Basics Exercises ===");

function countFeelings() {
    let count = 0;
    for (let feeling in feelingsData) {
        count++;
    }
    console.log(`Total feelings available: ${count}`);
    return count;
}

function getAllFeelingNames() {
    let names = [];
    for (let feeling in feelingsData) {
        names.push(feeling);
    }
    console.log("All feeling names:", names);
    return names;
}

function addNewFeeling(name, data) {
    feelingsData[name] = data;
    console.log(`Added new feeling: ${name}`);
    
    let select = document.getElementById('feelingSelect');
    let option = document.createElement('option');
    option.value = name;
    option.textContent = name.charAt(0).toUpperCase() + name.slice(1);
    select.appendChild(option);
}

countFeelings();
getAllFeelingNames();
