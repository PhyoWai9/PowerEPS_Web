// tabs/convo.js

// အသံဖိုင်များကို ထိန်းချုပ်ရန် Variable
let currentAudio = null;
let currentPlayingPath = null;

// 💡 Lesson Learned: <u>...</u> ကို အပြာရင့်ရောင်နှင့် Underline အလိုအလျောက် ပြောင်းပေးမည့် Function
function applyStyles(text) {
    if (!text) return "";
    return text.replace(/<u>(.*?)<\/u>/g, '<span style="color: #304FFE; text-decoration: underline; font-weight: bold;">$1</span>');
}

// အသံဖွင့်/ပိတ် Function
function toggleAudio(audioPath, iconElementId) {
    if (!audioPath) return;

    const iconEl = document.getElementById(iconElementId);

    // ဖွင့်ထားပြီးသားကို ထပ်နှိပ်လျှင် ပိတ်မည်
    if (currentAudio && currentPlayingPath === audioPath) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
        currentPlayingPath = null;
        iconEl.innerText = "headphones"; // Play icon
        return;
    }

    // အခြားတစ်ခု ဖွင့်နေလျှင် အရင်ပိတ်မည်
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        // Reset all icons
        document.querySelectorAll('.audio-btn').forEach(el => el.innerText = "headphones");
    }

    // အသစ်ဖွင့်မည်
    currentAudio = new Audio(audioPath);
    currentAudio.play();
    currentPlayingPath = audioPath;
    iconEl.innerText = "pause_circle"; // Pause icon

    // ပြီးသွားလျှင် Icon ပြန်ပြောင်းမည်
    currentAudio.onended = () => {
        iconEl.innerText = "headphones";
        currentAudio = null;
        currentPlayingPath = null;
    };
}

function renderConvoTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    const convos = convoData[chapterNumber];

    if (!convos) {
        content.innerHTML = `<div style="padding: 20px; text-align: center; color: #757575;">이 단원의 데이터가 아직 없습니다.</div>`;
        return;
    }

    let htmlString = `<div style="padding: 0 16px 80px 16px; background: white;">`;

    convos.forEach((convo, index) => {
        const primaryColor = "#7961aa"; // Compose မှ Purple အရောင်
        const audioBtnId = `audio-btn-${index}`;

        // 1. Header Section
        htmlString += `
            <div style="margin-top: 24px; display: flex; align-items: center;">
                <div style="background: ${primaryColor}; color: white; border-radius: 8px; padding: 6px 12px; font-weight: bold; font-size: 13px;">
                    ${convo.conversationName}
                </div>
                <div style="margin-left: 12px; font-size: 18px; font-weight: bold; color: ${primaryColor};">
                    စကားပြော
                </div>
                <div style="flex: 1;"></div>
                <span id="${audioBtnId}" class="material-icons audio-btn" onclick="toggleAudio('${convo.audio}', '${audioBtnId}')" 
                      style="color: ${primaryColor}; font-size: 32px; cursor: pointer;">headphones</span>
            </div>
        `;

        // 2. Image Section
        if (convo.image) {
            htmlString += `
                <div style="margin-top: 16px; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <img src="${convo.image}" style="width: 100%; height: 160px; object-fit: cover;" onerror="this.style.display='none'">
                </div>
            `;
        }

        // 3. Dialogues
        htmlString += `<div style="margin-top: 24px;">`;
        let lastSpeaker = "";
        convo.dialogues.forEach(line => {
            const showSpeaker = lastSpeaker !== line.speaker;
            htmlString += `
                <div style="display: flex; margin-bottom: 16px;">
                    <div style="width: 60px;">
                        ${showSpeaker ? `
                            <div style="font-weight: bold; font-size: 14px; color: #212121;">${line.speaker}</div>
                            <hr style="border: 0; border-top: 2px solid #212121; width: 40px; margin-top: 4px; margin-bottom: 0;">
                        ` : ''}
                    </div>
                    <div style="flex: 1; margin-left: 12px;">
                        <div style="font-size: 15px; color: #212121; line-height: 1.5;">${applyStyles(line.korean)}</div>
                        <div style="font-size: 13px; color: #A1887F; margin-top: 4px;">${applyStyles(line.myanmar)}</div>
                    </div>
                </div>
            `;
            lastSpeaker = line.speaker;
        });
        htmlString += `</div>`;

        // 4. Questions (대답해 봐요!)
        htmlString += `
            <div style="position: relative; margin-top: 32px;">
                <div style="border: 1px solid rgba(121, 97, 170, 0.5); border-radius: 12px; background: #F5F5F5; padding: 30px 16px 16px 16px; margin-top: 12px;">
                    ${convo.questions.map(q => `
                        <div style="display: flex; margin-bottom: 12px;">
                            <div style="width: 20px; height: 20px; border: 1px solid ${primaryColor}; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: bold; background: white; color: #212121;">
                                ${q.number}
                            </div>
                            <div style="margin-left: 12px;">
                                <div style="font-size: 13px; font-weight: bold; color: #212121;">${q.korean}</div>
                                <div style="font-size: 12px; color: #A0522D; margin-top: 2px;">${q.myanmar}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div style="position: absolute; top: 0; left: 24px; background: white; padding: 0 8px; font-weight: bold; font-size: 14px; color: ${primaryColor};">
                    대답해 봐요! ဖြေကြည့်ပါ!
                </div>
            </div>
        `;

        // 5. Practice Section
        if (convo.practice) {
            htmlString += `
                <div style="margin-top: 32px;">
                    <div style="display: flex; align-items: flex-start; margin-bottom: 16px;">
                        <span class="material-icons" style="color: ${primaryColor}; font-size: 20px;">edit</span>
                        <div style="margin-left: 8px;">
                            <div style="font-size: 14px; font-weight: bold; color: #212121;">${convo.practice.instruction}</div>
                            <div style="font-size: 12px; color: #A0522D; margin-top: 2px;">${convo.practice.subInstruction}</div>
                        </div>
                    </div>
                    
                    <div style="border: 1px solid #E0E0E0; border-radius: 8px; padding: 16px; text-align: center;">
                        <img src="${convo.practice.image}" style="max-width: 100%; height: 120px; object-fit: contain; margin-bottom: 16px;" onerror="this.style.display='none'">
                        
                        <div style="background: #F5F5F5; border-radius: 8px; padding: 12px; text-align: left; display: inline-block; min-width: 80%;">
                            ${convo.practice.contentItems.map(item => `
                                <div style="font-size: 13px; color: #424242; line-height: 1.6;">${applyStyles(item)}</div>
                            `).join('')}
                        </div>
                        
                        <hr style="border: 0; border-top: 1px solid #E0E0E0; margin: 16px 0;">
                        
                        <div style="text-align: left;">
                            ${convo.practice.exampleDialogue.map(line => `
                                <div style="display: flex; margin-bottom: 6px;">
                                    <div style="font-weight: bold; font-size: 13px; color: #212121; width: 30px;">${line.speaker}:</div>
                                    <div style="font-size: 13px; color: #212121;">${applyStyles(line.korean)}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        // 6. Pronunciation Section
        if (convo.pronunciation) {
            const pronAudioId = `pron-audio-${index}`;
            htmlString += `
                <div style="margin-top: 24px; background: #F5F5F5; border-radius: 12px; padding: 16px;">
                    <div style="display: flex; align-items: center; margin-bottom: 16px;">
                        <div style="background: ${primaryColor}; color: white; border-radius: 4px; padding: 4px 8px; font-size: 12px; font-weight: bold; display: flex; align-items: center;">
                            <span class="material-icons" style="font-size: 16px; margin-right: 4px;">volume_up</span> 발음 | အသံထွက်
                        </div>
                        <div style="flex: 1;"></div>
                        <span id="${pronAudioId}" class="material-icons audio-btn" onclick="toggleAudio('${convo.pronunciation.audio}', '${pronAudioId}')" 
                              style="color: ${primaryColor}; font-size: 24px; cursor: pointer;">headphones</span>
                    </div>
                    <div style="font-size: 13px; color: #212121; line-height: 1.6; margin-bottom: 8px;">
                        ${convo.pronunciation.description.replace(/‘(.*?)’/g, "<b style='color:#5E35B1;'>‘$1’</b>")}
                    </div>
                    ${convo.pronunciation.examples.map(ex => `
                        <div style="font-size: 13px; color: #5E35B1; font-weight: bold; margin-top: 4px;">${ex}</div>
                    `).join('')}
                </div>
            `;
        }

        // 7. Useful Expression Section
        if (convo.usefulExpression) {
            const usefulAudioId = `useful-audio-${index}`;
            htmlString += `
                <div style="margin-top: 24px; background: #E8EAF6; border-radius: 12px; padding: 16px;">
                    <div style="display: flex; align-items: center; margin-bottom: 16px;">
                        <div style="background: #7986CB; color: white; border-radius: 4px; padding: 4px 8px;">
                            <span class="material-icons" style="font-size: 16px;">volume_up</span>
                        </div>
                        <div style="margin-left: 8px; font-weight: bold; font-size: 14px; color: #3F51B5;">
                            ${convo.usefulExpression.title}
                        </div>
                        <div style="flex: 1;"></div>
                        <span id="${usefulAudioId}" class="material-icons audio-btn" onclick="toggleAudio('${convo.usefulExpression.audio}', '${usefulAudioId}')" 
                              style="color: #3F51B5; font-size: 24px; cursor: pointer;">headphones</span>
                    </div>
                    
                    <div style="background: white; border-radius: 8px; padding: 16px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-bottom: 16px;">
                        <div style="font-size: 20px; font-weight: bold; color: #3F51B5;">${convo.usefulExpression.expression}</div>
                        <div style="font-size: 14px; font-weight: bold; color: #FF7043; margin-top: 4px;">${convo.usefulExpression.meaning}</div>
                    </div>
                    
                    <div>
                        ${convo.usefulExpression.dialogue.map(line => {
                            const hlText = convo.usefulExpression.expression.split('(')[0].trim();
                            const formattedKo = line.korean.replace(hlText, `<span style="color: #304FFE; font-weight: bold;">${hlText}</span>`);
                            return `
                                <div style="display: flex; margin-bottom: 6px;">
                                    <div style="font-weight: bold; font-size: 14px; color: #212121; width: 30px;">${line.speaker} :</div>
                                    <div>
                                        <div style="font-size: 14px; color: #212121;">${formattedKo}</div>
                                        <div style="font-size: 12px; color: gray;">${line.myanmar}</div>
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                    
                    ${convo.usefulExpression.note ? `
                        <hr style="border: 0; border-top: 1px solid #C5CAE9; margin: 16px 0;">
                        <div style="font-size: 12px; color: #424242; line-height: 1.6;">${convo.usefulExpression.note}</div>
                    ` : ''}
                </div>
            `;
        }

        htmlString += `<hr style="border: 0; border-top: 2px solid #EEEEEE; margin: 32px 0;">`;
    });

    htmlString += `</div>`;
    content.innerHTML = htmlString;
}