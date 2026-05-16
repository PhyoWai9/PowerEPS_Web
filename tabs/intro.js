// tabs/intro.js

function renderIntroTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    
    // 💡 ပြင်ဆင်ချက်: intro_data.js ထဲရှိ introData object မှ Data ကို တိုက်ရိုက်ခေါ်ယူခြင်း
    const data = introData[chapterNumber];
    
    // Data မရှိသေးလျှင် (ဥပမာ - အခန်း ၂ ကို နှိပ်မိလျှင်)
    if (!data) {
        content.innerHTML = `<div style="padding: 16px; text-align: center; color: #757575;">이 단원의 데이터가 아직 없습니다.<br>(ဤအခန်းအတွက် Data မထည့်ရသေးပါ။)</div>`;
        return;
    }

    let htmlString = `<div style="padding: 0 16px 50px 16px; display: flex; flex-direction: column; gap: 24px;">`;

    // ---------------------------------------------------------
    // ၁။ ခေါင်းစဉ် (Header)
    // ---------------------------------------------------------
    const formattedNumber = String(data.chapterNumber).padStart(2, '0');
    htmlString += `
        <div style="display: flex; align-items: center;">
            <div style="background: #2A5B80; border-radius: 8px; padding: 8px 12px; color: white; font-size: 24px; font-weight: bold;">
                ${formattedNumber}
            </div>
            <div style="margin-left: 16px;">
                <div style="font-size: 22px; font-weight: bold; color: black;">${data.titleKorean}</div>
                <div style="font-size: 14px; color: #742817; font-weight: 500;">${data.titleMyanmar}</div>
            </div>
        </div>
    `;

    // ---------------------------------------------------------
    // ၂။ ဓာတ်ပုံ (Visual)
    // ---------------------------------------------------------
    if (data.image) {
        htmlString += `
            <div style="border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%;">
                <img src="${data.image}" alt="Chapter Intro" style="width: 100%; height: 220px; object-fit: cover; display: block;" onerror="this.style.display='none'">
            </div>
        `;
    }

    // ---------------------------------------------------------
    // ၃။ စကားပြော (Dialogue Bubble)
    // ---------------------------------------------------------
    if (data.conversationPreview && data.conversationPreview.length > 0) {
        htmlString += `<div>`;
        htmlString += `<div style="font-size: 14px; font-weight: bold; color: #2A5B80; margin-bottom: 12px;">စကားပြော ကြိုတင်ကြည့်ရှုခြင်း</div>`;
        
        data.conversationPreview.forEach((line, index) => {
            const isLeft = (index % 2 === 0);
            const bgColor = isLeft ? '#F5F5F5' : '#E3F2FD';
            const avatarColor = isLeft ? '#1A237E' : '#FF9800';
            const borderRadius = isLeft ? '0 12px 12px 12px' : '12px 0 12px 12px';
            const alignment = isLeft ? 'flex-start' : 'flex-end';

            const avatarHtml = `
                <div style="width: 36px; height: 36px; border-radius: 50%; background: ${avatarColor}; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: bold; flex-shrink: 0;">
                    ${line.speaker}
                </div>
            `;

            const bubbleHtml = `
                <div style="background: ${bgColor}; border-radius: ${borderRadius}; padding: 12px; max-width: 80%;">
                    <div style="font-size: 14px; font-weight: bold; color: black; margin-bottom: 2px;">${line.korean}</div>
                    <div style="font-size: 12px; color: #424242;">${line.myanmar}</div>
                </div>
            `;

            htmlString += `
                <div style="display: flex; justify-content: ${alignment}; align-items: flex-start; margin-bottom: 8px; gap: 12px;">
                    ${isLeft ? avatarHtml + bubbleHtml : bubbleHtml + avatarHtml}
                </div>
            `;
        });
        htmlString += `</div>`;
    }

    // ---------------------------------------------------------
    // ၄။ သင်ခန်းစာ အပိုင်းကဏ္ဍများ (Lesson Structure)
    // ---------------------------------------------------------
    const vocabTopicsStr = data.vocabularyTopics.join('<br><br>');
    const grammarTopicsStr = data.grammarTopics.join(', ');

    htmlString += `
        <div style="background: white; border: 1px solid #EEEEEE; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); padding: 16px;">
            <div style="display: flex; align-items: flex-start;">
                <div style="width: 4px; height: 32px; background: #FF9800; border-radius: 2px; flex-shrink: 0;"></div>
                <div style="margin-left: 12px;">
                    <div style="font-size: 11px; font-weight: bold; color: #FF9800;">문법 သဒ္ဒါ</div>
                    <div style="font-size: 14px; font-weight: 500; color: black;">${grammarTopicsStr}</div>
                </div>
            </div>
            <hr style="border: 0; border-top: 1px solid #F0F0F0; margin: 12px 0;">
            
            <div style="display: flex; align-items: flex-start;">
                <div style="width: 4px; height: 32px; background: #2196F3; border-radius: 2px; flex-shrink: 0;"></div>
                <div style="margin-left: 12px;">
                    <div style="font-size: 11px; font-weight: bold; color: #2196F3;">어휘 ဝေါဟာရ</div>
                    <div style="font-size: 14px; font-weight: 500; color: black;">${vocabTopicsStr}</div>
                </div>
            </div>
            <hr style="border: 0; border-top: 1px solid #F0F0F0; margin: 12px 0;">
            
            <div style="display: flex; align-items: flex-start;">
                <div style="width: 4px; height: 32px; background: #4CAF50; border-radius: 2px; flex-shrink: 0;"></div>
                <div style="margin-left: 12px;">
                    <div style="font-size: 11px; font-weight: bold; color: #4CAF50;">문화와 정보 ယဉ်ကျေးမှုနှင့် သတင်းအချက်အလက်</div>
                    <div style="font-size: 14px; font-weight: 500; color: black;">${data.cultureTopic}</div>
                </div>
            </div>
        </div>
    `;

    // ---------------------------------------------------------
    // ၅။ 학습 목표 (Learning Objectives)
    // ---------------------------------------------------------
    if (data.objectives && data.objectives.length > 0) {
        htmlString += `
            <div style="background: #FFF3E0; border-radius: 8px; padding: 16px;">
                <div style="display: flex; align-items: center; margin-bottom: 12px;">
                    <span class="material-icons" style="color: #E65100; font-size: 18px;">menu_book</span>
                    <span style="font-size: 14px; font-weight: bold; color: #E65100; margin-left: 8px;">학습 목표 သင်ယူမှု ရည်မှန်းချက်</span>
                </div>
        `;
        
        data.objectives.forEach(obj => {
            htmlString += `
                <div style="display: flex; align-items: flex-start; margin-bottom: 8px;">
                    <span class="material-icons" style="color: #FB8C00; font-size: 16px; margin-top: 2px;">check_circle</span>
                    <div style="margin-left: 8px;">
                        <div style="font-size: 13px; font-weight: bold; color: black;">${obj.korean}</div>
                        <div style="font-size: 12px; color: #424242;">${obj.myanmar}</div>
                    </div>
                </div>
            `;
        });
        htmlString += `</div>`;
    }

    htmlString += `</div>`; // End of main flex column

    // HTML ကို မျက်နှာပြင်ပေါ်သို့ တင်ခြင်း
    content.innerHTML = htmlString;
}