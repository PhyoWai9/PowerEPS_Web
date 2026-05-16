// tabs/grammar.js

function renderGrammarTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    const grammars = grammarData[chapterNumber];

    if (!grammars) {
        content.innerHTML = `<div style="padding: 20px; text-align: center; color: #757575;">이 단원의 데이터가 아직 없습니다.</div>`;
        return;
    }

    let htmlString = `<div style="padding: 0 16px 80px 16px; background: white;">`;

    grammars.forEach(grammar => {
        // -----------------------------------------
        // 1. Header & Explanation
        // -----------------------------------------
        htmlString += `
            <div style="margin-top: 24px;">
                <div style="display: flex; align-items: center; margin-bottom: 16px;">
                    <div style="background: #2A5B80; color: white; border-radius: 8px; padding: 6px 12px; font-weight: bold; font-size: 18px; margin-right: 12px;">
                        ${grammar.number}
                    </div>
                    <div>
                        <div style="font-size: 18px; font-weight: bold; color: #212121;">${grammar.title}</div>
                        <div style="font-size: 13px; color: #742817;">${grammar.titleMm}</div>
                    </div>
                </div>

                <div style="background: #F5F5F5; border-radius: 8px; padding: 16px;">
                    <div style="font-size: 14px; color: #212121; line-height: 1.6; margin-bottom: 8px;">${grammar.explanationKr}</div>
                    <div style="font-size: 13px; color: #742817; line-height: 1.5; white-space: pre-wrap;">${grammar.explanationMm}</div>
                    
                    <hr style="border: 0; border-top: 1px solid #E0E0E0; margin: 16px 0;">
                    
                    <div style="font-size: 14px; font-weight: bold; color: #1976D2; margin-bottom: 12px;">예 (ဥပမာ)</div>
                    ${grammar.examples.map(ex => `
                        <div style="margin-bottom: 12px;">
                            <div style="font-size: 15px; font-weight: bold; color: #212121;">${ex.korean}</div>
                            <div style="font-size: 13px; color: #742817; margin-top: 4px;">${ex.myanmar}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <hr style="border: 0; border-top: 2px solid #EEEEEE; margin: 24px 0;">
        `;

        // -----------------------------------------
        // 2. Practices Rendering
        // -----------------------------------------
        const p1 = grammar.practices.p1;
        const p2 = grammar.practices.p2;

        if (grammar.number === 1) {
            // Grammar 1 - Practice 1 (Self Intro)
            htmlString += renderInstruction(p1.instructionKr, p1.instructionMm);
            htmlString += `
                <div style="background: #FEF4EC; border: 1px solid #E0E0E0; border-radius: 8px; padding: 16px; margin-bottom: 16px;">
                    <div style="font-size: 12px; font-weight: bold; color: gray; margin-bottom: 8px;">[ 보기 ]</div>
                    <div style="font-size: 13px; color: #212121; margin-bottom: 12px;">
                        <b>• 이름 :</b> ${p1.example.name}<br>
                        <b>• 국적 :</b> ${p1.example.country}
                    </div>
                    <hr style="border: 0; border-top: 1px solid #E0E0E0; margin: 12px 0;">
                    <div style="font-size: 13px; color: #212121;">
                        안녕하세요?<br>${p1.example.line1}<br>${p1.example.line2}
                    </div>
                </div>
                <div style="background: #F3F6DE; border: 1px solid #E0E0E0; border-radius: 8px; padding: 16px;">
                    <div style="display: flex; align-items: center; margin-bottom: 8px;">
                        <b style="font-size: 13px; margin-right: 8px;">• 이름 :</b> 
                        <input type="text" style="width: 120px; padding: 4px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>
                    <div style="display: flex; align-items: center; margin-bottom: 12px;">
                        <b style="font-size: 13px; margin-right: 8px;">• 국적 :</b> 
                        <input type="text" style="width: 120px; padding: 4px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>
                    <hr style="border: 0; border-top: 1px solid #E0E0E0; margin: 12px 0;">
                    <div style="font-size: 14px; margin-bottom: 8px;">안녕하세요?</div>
                    <input type="text" style="width: 200px; padding: 6px; border: 1px solid #ccc; border-radius: 4px; margin-bottom: 8px;"><br>
                    <input type="text" style="width: 200px; padding: 6px; border: 1px solid #ccc; border-radius: 4px;">
                </div>
            `;
            
            htmlString += `<hr style="border: 0; border-top: 1px solid #EEEEEE; margin: 24px 0;">`;

            // Grammar 1 - Practice 2 (Image Drill)
            htmlString += renderInstruction(p2.instructionKr, p2.instructionMm);
            htmlString += `
                <div style="border: 1px solid #E0E0E0; border-radius: 8px; padding: 12px; margin-bottom: 16px;">
                    <div style="font-size: 12px; font-weight: bold; color: gray; margin-bottom: 8px;">[ 보기 ]</div>
                    <div style="display: flex; align-items: center;">
                        <img src="${p2.example.image}" style="width: 60px; height: 60px; object-fit: contain; border-radius: 4px; margin-right: 16px;" onerror="this.style.display='none'">
                        <div>
                            <div style="font-size: 13px;">가: 어느 나라 사람입니까?</div>
                            <div style="font-size: 13px;">나: <b style="color: #4CAF50;">${p2.example.answer}</b></div>
                        </div>
                    </div>
                </div>
            `;

            p2.drills.forEach(drill => {
                htmlString += `
                    <div style="margin-bottom: 24px;">
                        <div style="font-size: 12px; color: gray; margin-bottom: 4px;">(${drill.id})</div>
                        <img src="${drill.image}" style="width: 80px; height: 60px; object-fit: contain; border-radius: 4px; margin-bottom: 8px;" onerror="this.style.display='none'">
                        <div style="font-size: 13px; margin-bottom: 4px;">가: 어느 나라 사람입니까?</div>
                        <div style="display: flex; align-items: center;">
                            <span style="font-size: 13px; margin-right: 4px;">나:</span>
                            <input type="text" id="g1p2-input-${drill.id}" onkeyup="checkAnswer('g1p2', ${drill.id}, '${drill.answer}')" style="flex: 1; height: 30px; padding: 0 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;">
                            <span style="margin-left: 4px;">.</span>
                            <span class="material-icons" onclick="toggleAnswer('g1p2-ans-${drill.id}')" style="color: gray; margin-left: 8px; cursor: pointer;">visibility</span>
                        </div>
                        <div id="g1p2-ans-${drill.id}" style="display: none; color: #4CAF50; font-size: 12px; font-weight: bold; margin-top: 4px; margin-left: 24px;">${drill.answer.replace("사람", " 사람")}.</div>
                    </div>
                `;
            });

        } else if (grammar.number === 2) {
            // Grammar 2 - Practice 1 (Selection)
            htmlString += renderInstruction(p1.instructionKr, p1.instructionMm);
            p1.drills.forEach(drill => {
                htmlString += `
                    <div style="font-size: 14px; margin-bottom: 12px; display: flex; align-items: center;">
                        <span>(${drill.id}) ${drill.subject} ( </span>
                        <span id="g2p1-opt1-${drill.id}" onclick="selectParticle(${drill.id}, '은', '${drill.answer}')" style="cursor: pointer; padding: 0 4px;">은</span>
                        <span> / </span>
                        <span id="g2p1-opt2-${drill.id}" onclick="selectParticle(${drill.id}, '는', '${drill.answer}')" style="cursor: pointer; padding: 0 4px;">는</span>
                        <span> ) ${drill.suffix}</span>
                    </div>
                `;
            });

            htmlString += `<hr style="border: 0; border-top: 1px solid #EEEEEE; margin: 24px 0;">`;

            // Grammar 2 - Practice 2 (Cue Sentence)
            htmlString += renderInstruction(p2.instructionKr, p2.instructionMm);
            htmlString += `
                <div style="border: 1px solid #E0E0E0; border-radius: 8px; padding: 12px; margin-bottom: 16px;">
                    <div style="font-size: 12px; font-weight: bold; color: gray; margin-bottom: 8px;">[ 보기 ]</div>
                    <div style="display: flex; align-items: center;">
                        <img src="${p2.example.image}" style="width: 60px; height: 60px; object-fit: contain; border-radius: 4px; margin-right: 16px;" onerror="this.style.display='none'">
                        <div>
                            <div style="font-size: 13px;">• 이름: ${p2.example.name}</div>
                            <div style="font-size: 13px; margin-bottom: 4px;">• 직업: ${p2.example.job}</div>
                            <div style="font-size: 14px;">➡ <b style="color: #4CAF50;">${p2.example.answer}</b></div>
                        </div>
                    </div>
                </div>
            `;

            p2.drills.forEach(drill => {
                htmlString += `
                    <div style="margin-bottom: 24px;">
                        <div style="font-size: 12px; color: gray; margin-bottom: 4px;">(${drill.id})</div>
                        <div style="display: flex; align-items: center; margin-bottom: 8px;">
                            <img src="${drill.image}" style="width: 60px; height: 60px; object-fit: contain; border-radius: 4px; margin-right: 12px;" onerror="this.style.display='none'">
                            <div style="background: #E3F2FD; padding: 6px 12px; border-radius: 4px; font-size: 12px;">
                                • 이름: ${drill.name}<br>• 직업: ${drill.job}
                            </div>
                        </div>
                        <div style="display: flex; align-items: center;">
                            <span style="font-size: 14px; margin-right: 8px;">➡</span>
                            <input type="text" id="g2p2-input-${drill.id}" onkeyup="checkAnswer('g2p2', ${drill.id}, '${drill.answer}')" style="flex: 1; height: 30px; padding: 0 8px; border: 1px solid #ccc; border-radius: 4px; font-size: 14px;">
                            <span class="material-icons" onclick="toggleAnswer('g2p2-ans-${drill.id}')" style="color: gray; margin-left: 8px; cursor: pointer;">visibility</span>
                        </div>
                        <div id="g2p2-ans-${drill.id}" style="display: none; color: #4CAF50; font-size: 12px; font-weight: bold; margin-top: 4px; margin-left: 24px;">${drill.answer.replace("은", "은 ").replace("는", "는 ")}</div>
                    </div>
                `;
            });
        }
    });

    htmlString += `</div>`;
    content.innerHTML = htmlString;
}

// Helper: Title rendering
function renderInstruction(kr, mm) {
    return `
        <div style="margin-bottom: 16px;">
            <div style="font-size: 14px; font-weight: bold; color: #212121;">${kr}</div>
            <div style="font-size: 12px; color: #742817; margin-top: 2px;">${mm}</div>
        </div>
    `;
}

// ---------------------------------------------------------
// Interactive Logic Functions
// ---------------------------------------------------------

// Check Text Input Answers
function checkAnswer(drillPrefix, id, correctAnswer) {
    const inputEl = document.getElementById(`${drillPrefix}-input-${id}`);
    const userAnswer = inputEl.value.replace(/\s+/g, '').replace(/\./g, ''); // နေရာလွတ်နှင့် အစက်များကို ဖယ်ရှားစစ်ဆေးမည်
    
    if (userAnswer === "") {
        inputEl.style.borderColor = "#ccc";
        inputEl.style.color = "#212121";
    } else if (userAnswer === correctAnswer) {
        inputEl.style.borderColor = "#4CAF50";
        inputEl.style.color = "#4CAF50";
    } else {
        inputEl.style.borderColor = "#E53935";
        inputEl.style.color = "#E53935";
    }
}

// Select 은/는 Particle
function selectParticle(id, selected, correctAnswer) {
    const opt1 = document.getElementById(`g2p1-opt1-${id}`);
    const opt2 = document.getElementById(`g2p1-opt2-${id}`);
    
    // Reset defaults
    opt1.style.fontWeight = "normal"; opt1.style.color = "#212121";
    opt2.style.fontWeight = "normal"; opt2.style.color = "#212121";

    const selectedEl = selected === '은' ? opt1 : opt2;
    selectedEl.style.fontWeight = "bold";

    if (selected === correctAnswer) {
        selectedEl.style.color = "#4CAF50"; // အစိမ်း
    } else {
        selectedEl.style.color = "#E53935"; // အနီ
    }
}

// Toggle Visibility for Answers
function toggleAnswer(elementId) {
    const el = document.getElementById(elementId);
    if (el.style.display === "none") {
        el.style.display = "block";
    } else {
        el.style.display = "none";
    }
}