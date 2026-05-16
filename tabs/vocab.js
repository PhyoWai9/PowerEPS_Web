// tabs/vocab.js

// Matching Game အတွက် လက်ရှိရွေးထားသော State များ
let selectedLeftId = null;
let matchedIds = new Set();

function renderVocabTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    const sections = vocabData[chapterNumber];

    if (!sections) {
        content.innerHTML = `<div style="padding: 20px; text-align: center; color: #757575;">Data Not Found</div>`;
        return;
    }

    let htmlString = `<div style="padding: 0 16px 80px 16px; background: #F5F5F5;">`;

    sections.forEach((section, sIndex) => {
        // Title parsing
        const cleanTitle = section.title.replace(/어휘 \d+/g, "").trim();
        const krTitle = cleanTitle.includes("(") ? cleanTitle.split("(")[0].trim() : cleanTitle;
        const mmTitle = cleanTitle.includes("(") ? cleanTitle.split("(")[1].replace(")", "").trim() : "";

        // 1. Section Header
        htmlString += `
            <div style="display: flex; align-items: center; margin-top: 24px; margin-bottom: 16px;">
                <div style="width: 32px; height: 32px; background: #2A5B80; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; margin-right: 12px;">
                    ${sIndex + 1}
                </div>
                <div>
                    <div style="font-size: 18px; font-weight: bold; color: #212121;">${krTitle}</div>
                    <div style="font-size: 14px; color: #742817;">${mmTitle}</div>
                </div>
            </div>
        `;

        // 2. Vocabulary Grid (2 items per row)
        htmlString += `<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">`;
        section.items.forEach(item => {
            htmlString += `
                <div class="vocab-card" onclick="speakKr('${item.korean}')" 
                     style="background: white; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; align-items: center; text-align: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1); cursor: pointer;">
                    <img src="${item.image}" style="width: 80px; height: 80px; object-fit: contain; margin-bottom: 8px;" onerror="this.src='https://via.placeholder.com/80?text=No+Img'">
                    <div style="font-weight: bold; color: #212121; font-size: 15px;">${item.korean}</div>
                    <div style="color: #742817; font-size: 13px;">${item.myanmar}</div>
                </div>
            `;
        });
        htmlString += `</div>`;

        // 3. Extra Vocab Box
        if (section.extraWords) {
            htmlString += `
                <div style="background: #E3F2FD; border-radius: 8px; padding: 12px; margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
                    ${section.extraWords.map(w => `
                        <div onclick="speakKr('${w.korean}')" style="text-align: center; padding: 4px 8px; cursor: pointer; border-right: 1px solid #BBDEFB;">
                            <div style="font-weight: bold; font-size: 14px;">${w.korean}</div>
                            <div style="font-size: 11px; color: #616161;">${w.myanmar}</div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        // 4. Matching Practice Section
        if (section.practice) {
            htmlString += `
                <div style="margin-top: 32px;">
                    <div style="font-size: 14px; font-weight: bold; color: #2A5B80; border-left: 4px solid #2A5B80; padding-left: 8px; margin-bottom: 16px;">
                        ${section.practice.instructionKr}<br>
                        <span style="font-weight: normal; color: #742817;">${section.practice.instructionMm}</span>
                    </div>
                    <div id="matching-game-${sIndex}" style="display: flex; gap: 16px;">
                        <div style="flex: 1; display: flex; flex-direction: column; gap: 12px;">
                            ${section.practice.exercises.map(ex => `
                                <div id="left-${sIndex}-${ex.id}" onclick="handleMatchSelect(${sIndex}, ${ex.id}, true)"
                                     style="height: 70px; background: white; border: 2px solid #E0E0E0; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: pointer; position: relative;">
                                    <span style="position: absolute; left: 8px; font-size: 12px; font-weight: bold;">(${ex.id})</span>
                                    <img src="${ex.image}" style="width: 50px; height: 50px; object-fit: contain;">
                                    <span class="check-icon" style="display: none; position: absolute; right: 8px; color: #4CAF50;">✔</span>
                                </div>
                            `).join('')}
                        </div>
                        <div style="flex: 1; display: flex; flex-direction: column; gap: 12px;">
                            ${section.practice.options.map((opt, i) => `
                                <div id="right-${sIndex}-${opt}" onclick="handleMatchSelect(${sIndex}, '${opt}', false)"
                                     style="height: 70px; background: white; border: 1px solid #E0E0E0; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; cursor: pointer;">
                                    ${opt}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        htmlString += `<hr style="margin: 32px 0; border: 0; border-top: 1px solid #E0E0E0;">`;
    });

    htmlString += `</div>`;
    content.innerHTML = htmlString;
}

// အသံထွက်ရန် Function
function speakKr(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    window.speechSynthesis.speak(utterance);
}

// Matching Game Logic
function handleMatchSelect(sectionIdx, val, isLeft) {
    const section = vocabData[1][sectionIdx]; // Chapter 1 fixed for now

    if (isLeft) {
        // ဘယ်ဘက်ကို ရွေးလိုက်လျှင် Highlight လုပ်မည်
        if (matchedIds.has(val)) return;
        
        // Reset Previous selection
        if (selectedLeftId) {
            document.getElementById(`left-${sectionIdx}-${selectedLeftId}`).style.borderColor = "#E0E0E0";
        }
        
        selectedLeftId = val;
        document.getElementById(`left-${sectionIdx}-${val}`).style.borderColor = "#1976D2";
    } else {
        // ညာဘက်ကို ရွေးလိုက်လျှင်
        if (!selectedLeftId) return;

        const correctItem = section.practice.exercises.find(ex => ex.id === selectedLeftId);
        const leftEl = document.getElementById(`left-${sectionIdx}-${selectedLeftId}`);
        const rightEl = document.getElementById(`right-${sectionIdx}-${val}`);

        if (correctItem.answer === val) {
            // မှန်ကန်လျှင် (Green)
            matchedIds.add(selectedLeftId);
            leftEl.style.borderColor = "#4CAF50";
            leftEl.querySelector('.check-icon').style.display = "block";
            rightEl.style.borderColor = "#4CAF50";
            rightEl.style.background = "#E8F5E9";
            selectedLeftId = null;
        } else {
            // မှားယွင်းလျှင် (Red Feedback)
            leftEl.style.borderColor = "#E53935";
            rightEl.style.borderColor = "#E53935";
            rightEl.style.background = "#FFEBEE";
            setTimeout(() => {
                if (!matchedIds.has(selectedLeftId)) leftEl.style.borderColor = "#E0E0E0";
                rightEl.style.borderColor = "#E0E0E0";
                rightEl.style.background = "white";
            }, 1000);
        }
    }
}