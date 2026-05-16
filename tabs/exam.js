// tabs/exam.js

// Exam State & Audio
let examAnswersState = {}; // { qId: selectedIndex }
let currentExamAudio = null;
let currentExamPlayingPath = null;

// 💡 Lesson Learned: <u>...</u> ကို နက်ပြာရောင်, Bold, Underline ပြောင်းမည့် Function
function applyExamStyles(text) {
    if (!text) return "";
    return text.replace(/<u>(.*?)<\/u>/g, '<span style="color: #05315D; font-weight: bold; text-decoration: underline;">$1</span>');
}

// Audio Logic
function toggleExamAudio(audioPath, iconElementId) {
    if (!audioPath) return;
    const iconEl = document.getElementById(iconElementId);

    if (currentExamAudio && currentExamPlayingPath === audioPath) {
        currentExamAudio.pause();
        currentExamAudio.currentTime = 0;
        currentExamAudio = null;
        currentExamPlayingPath = null;
        iconEl.innerText = "play_circle";
        return;
    }
    if (currentExamAudio) {
        currentExamAudio.pause();
        currentExamAudio.currentTime = 0;
        document.querySelectorAll('.exam-audio-btn').forEach(el => el.innerText = "play_circle");
    }

    currentExamAudio = new Audio(audioPath);
    currentExamAudio.play();
    currentExamPlayingPath = audioPath;
    iconEl.innerText = "pause_circle";

    currentExamAudio.onended = () => {
        iconEl.innerText = "play_circle";
        currentExamAudio = null;
        currentExamPlayingPath = null;
    };
}

// Option Selection Logic
function selectExamOption(qId, selectedIdx, correctIdx) {
    // ဖြေပြီးသားဆို ထပ်မရွေးနိုင်ပါ
    if (examAnswersState[qId] !== undefined) return;
    
    examAnswersState[qId] = selectedIdx;
    
    // UI Update
    const optionsContainers = document.querySelectorAll(`.exam-opt-${qId}`);
    optionsContainers.forEach((el, idx) => {
        const textEl = el.querySelector('span');
        
        if (idx === correctIdx) {
            // အဖြေမှန်လျှင် (အမြဲတမ်း အစိမ်းရောင်ပြမည်)
            el.style.backgroundColor = "#C8E6C9";
            textEl.style.color = "#2E7D32";
            textEl.style.fontWeight = "bold";
        } else if (idx === selectedIdx && idx !== correctIdx) {
            // ရွေးတာမှားလျှင် (အနီရောင်ပြမည်)
            el.style.backgroundColor = "#FFFFCDD2";
        }
        el.style.cursor = "default";
    });
}

function renderExamTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    const data = examData[chapterNumber];

    if (!data) {
        content.innerHTML = `<div style="padding: 20px; text-align: center; color: #757575;">이 단원의 데이터가 아직 없습니다.</div>`;
        return;
    }

    // Reset States
    examAnswersState = {};
    if (currentExamAudio) { currentExamAudio.pause(); currentExamAudio = null; }

    let htmlString = `<div style="padding: 0 16px 80px 16px; background: white;">`;

    // Helper: Render Section Header
    const renderHeader = (title, icon, bgColor) => `
        <div style="background: ${bgColor}; color: white; padding: 12px; border-radius: 4px 4px 0 0; display: flex; align-items: center; margin-top: 24px; margin-bottom: 16px;">
            <span class="material-icons" style="margin-right: 8px;">${icon}</span>
            <span style="font-weight: bold; font-size: 18px;">${title}</span>
            <div style="flex: 1;"></div>
            <span style="font-weight: 800; font-size: 18px;">EPS-TOPIK</span>
        </div>
    `;

    // Helper: Render Questions
    const renderQuestions = (questions, isListening) => {
        let qHtml = "";
        questions.forEach(q => {
            const hasAudio = isListening && q.audio;
            const audioBtnId = `exam-audio-${q.id}`;
            const optionNumbers = ["①", "②", "③", "④"];
            
            // Check if options are long
            const isLongText = q.options.some(opt => opt.length > 20);
            const gridStyle = isLongText ? "grid-template-columns: 1fr;" : "grid-template-columns: 1fr 1fr;";

            qHtml += `
                <div style="margin-bottom: 32px;">
                    <div style="display: flex; align-items: flex-start; margin-bottom: 12px;">
                        <div style="font-weight: bold; font-size: 16px; color: #212121; margin-right: 8px; min-width: 20px;">${q.number}</div>
                        <div style="flex: 1;">
                            ${q.questionKr ? `<div style="font-weight: bold; font-size: 14px; color: #212121;">${applyExamStyles(q.questionKr)}</div>` : ''}
                            ${q.questionMm ? `<div style="font-size: 13px; color: #742817; margin-top: 2px;">${applyExamStyles(q.questionMm)}</div>` : ''}
                        </div>
                        ${hasAudio ? `
                            <span id="${audioBtnId}" class="material-icons exam-audio-btn" onclick="toggleExamAudio('${q.audio}', '${audioBtnId}')" 
                                  style="color: #8BC34A; font-size: 36px; cursor: pointer; margin-left: 8px;">play_circle</span>
                        ` : ''}
                    </div>

                    ${(q.contentBoxText || q.image) ? `
                        <div style="border: 1px solid #E0E0E0; border-radius: 4px; padding: 16px; margin-bottom: 12px; text-align: center;">
                            ${q.image ? `<img src="${q.image}" style="max-width: 100%; height: auto; margin-bottom: 8px;" onerror="this.style.display='none'">` : ''}
                            ${q.contentBoxText ? `<div style="font-weight: bold; font-size: 16px; color: #212121;">${applyExamStyles(q.contentBoxText).replace(/\n/g, '<br>')}</div>` : ''}
                        </div>
                    ` : ''}

                    <div style="display: grid; ${gridStyle} gap: 8px;">
                        ${q.options.map((opt, idx) => `
                            <div class="exam-opt-${q.id}" onclick="selectExamOption('${q.id}', ${idx}, ${q.correctAnswerIndex})" 
                                 style="padding: 12px; border-radius: 4px; cursor: pointer; transition: 0.2s;">
                                <span style="font-size: 14px; color: #212121;">${optionNumbers[idx]} ${applyExamStyles(opt)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        });
        return qHtml;
    };

    // Rendering READING
    if (data.readingQuestions && data.readingQuestions.length > 0) {
        htmlString += renderHeader("읽기 READING", "menu_book", "#E91E63");
        htmlString += renderQuestions(data.readingQuestions, false);
    }

    // Rendering LISTENING
    if (data.listeningQuestions && data.listeningQuestions.length > 0) {
        htmlString += renderHeader("듣기 LISTENING", "headphones", "#8BC34A");
        htmlString += renderQuestions(data.listeningQuestions, true);

        // Listening Script Parsing
        if (data.listeningScript) {
            htmlString += `
                <div style="border: 1px solid #E0E0E0; border-radius: 8px; padding: 16px; margin-top: 24px; background: white;">
                    <div style="background: #F5F5F5; display: inline-block; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 12px; margin-bottom: 12px;">듣기대본 (အသံဖိုင် စာသား)</div>
                    <div>
                        ${data.listeningScript.split('\n').map(line => {
                            const krLine = line.includes('(') ? line.split('(')[0].trim() : line;
                            const mmLine = line.includes('(') ? line.substring(line.indexOf('(') + 1, line.indexOf(')')) : "";
                            return `
                                <div style="margin-bottom: 8px;">
                                    <div style="font-size: 13px; color: #212121; font-weight: 500;">${krLine}</div>
                                    ${mmLine ? `<div style="font-size: 12px; color: #742817;">${mmLine}</div>` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
    }

    htmlString += `</div>`;
    content.innerHTML = htmlString;
}