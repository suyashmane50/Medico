// taluka-village.js - Sindhudurg Taluka and Village Data
console.log("Taluka-Village JS loaded successfully!");

const sindhudurgData = {
    "Malvan": [
        "Malvan Town", "Mithbav", "Devbag", "Chivla", "Kharviwadi",
        "Sawantwadi", "Achra", "Mithamumbari", "Kudal", "Vengurla"
    ],
    "Kankavli": [
        "Kankavli Town", "Kudal", "Sawantwadi", "Dodamarg", "Shirgaon",
        "Khalchi Devli", "Kudase", "Sangave", "Kalse", "Balgude"
    ],
    "Kudal": [
        "Kudal Town", "Mangaon", "Mithamumbari", "Nardave", "Mochemad",
        "Khalchi Devli", "Kudase", "Sangave", "Kalse", "Balgude"
    ],
    "Vengurla": [
        "Vengurla Town", "Mochemad", "Mithbav", "Achra", "Shiroda",
        "Kudal", "Mangaon", "Nardave", "Kudase", "Sangave"
    ],
    "Sawantwadi": [
        "Sawantwadi Town", "Dodamarg", "Shirgaon", "Kudal", "Mangaon",
        "Nardave", "Mochemad", "Khalchi Devli", "Kudase", "Sangave"
    ],
    "Dodamarg": [
        "Dodamarg Town", "Shirgaon", "Kudal", "Mangaon", "Nardave",
        "Mochemad", "Khalchi Devli", "Kudase", "Sangave", "Kalse"
    ],
    "Devgad": [
        "Devgad Town", "Nandgaon", "Taramumbari", "Vijaydurg", "Nivti",
        "Achra", "Mithbav", "Kudal", "Mangaon", "Nardave"
    ],
    "Vaibhavwadi": [
        "Vaibhavwadi Town", "Kudal", "Mangaon", "Nardave", "Mochemad",
        "Khalchi Devli", "Kudase", "Sangave", "Kalse", "Balgude"
    ]
};

// Function to populate villages based on selected taluka
function populateVillages() {
    console.log("populateVillages function called");
    
    const talukaSelect = document.getElementById('taluka');
    const villageSelect = document.getElementById('village');
    const selectedTaluka = talukaSelect.value;
    
    console.log("Selected Taluka:", selectedTaluka);
    
    // Clear existing village options
    villageSelect.innerHTML = '<option value="">Select your Village</option>';
    
    if (selectedTaluka && sindhudurgData[selectedTaluka]) {
        console.log("Found villages for taluka:", sindhudurgData[selectedTaluka]);
        
        // Add villages for selected taluka
        sindhudurgData[selectedTaluka].forEach(village => {
            const option = document.createElement('option');
            option.value = village.toLowerCase().replace(/\s+/g, '-');
            option.textContent = village;
            villageSelect.appendChild(option);
        });
        
        // Show village field
        const villageField = document.getElementById('villageField');
        villageField.classList.remove('hidden');
        console.log("Village field should be visible now");
        
    } else {
        console.log("No taluka selected or taluka not found");
        // Hide village field if no taluka selected
        document.getElementById('villageField').classList.add('hidden');
    }
}

// Function to initialize taluka-village functionality
function initTalukaVillage() {
    console.log("Initializing taluka-village functionality");
    
    const talukaSelect = document.getElementById('taluka');
    const villageField = document.getElementById('villageField');
    
    console.log("Taluka select element:", talukaSelect);
    console.log("Village field element:", villageField);
    
    if (talukaSelect) {
        talukaSelect.addEventListener('change', populateVillages);
        console.log("Event listener added to taluka select");
    } else {
        console.error("Taluka select element not found!");
    }
}

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTalukaVillage);
} else {
    initTalukaVillage();
}