// tabs/culture.js

// CheckList Status သိမ်းရန် Array
let checkedItemsStatus = {};

function toggleCheck(chapterNumber, index, activeColor) {
    if (!checkedItemsStatus[chapterNumber]) {
        checkedItemsStatus[chapterNumber] = {};
    }
    const currentState = checkedItemsStatus[chapterNumber][index] || false;
    checkedItemsStatus[chapterNumber][index] = !currentState;
    
    // UI Update
    const container = document.getElementById(`check-item-${index}`);
    const koreanText = container.querySelector('.ko-text');
    const checkIcon = container.querySelector('.material-icons');
    
    if (checkedItemsStatus[chapterNumber][index]) {
        koreanText.style.color = activeColor;
        checkIcon.innerText = "check_box";
        checkIcon.style.color = activeColor;
    } else {
        koreanText.style.color = "black";
        checkIcon.innerText = "check_box_outline_blank";
        checkIcon.style.color = "lightgray";
    }
}

function renderCultureTab(chapterNumber) {
    const content = document.getElementById('inner-tab-content');
    const data = cultureData[chapterNumber];

    if (!data) {
        content.innerHTML = `<div style="padding: 20px; text-align: center; color: #757575;">이 단원의 데이터가 아직 없습니다.</div>`;
        return;
    }

    const headerColor = "#2ebcb4"; // Teal Color
    const myanmarColor = "#742817";

    let htmlString = `<div style="padding: 0 16px 80px 16px; background: #F5F5F5;">`;

    // 1. Header Section
    htmlString += `
        <div style="display: flex; align-items: center; margin-top: 24px; margin-bottom: 16px;">
            <div style="background: ${headerColor}; color: white; border-radius: 8px; padding: 6px 12px; font-weight: bold; font-size: 13px;">
                문화와 정보
            </div>
            <div style="margin-left: 12px;">
                <div style="font-size: 18px; font-weight: bold; color: #121313;">${data.titleKorean}</div>
                <div style="font-size: 13px; color: ${myanmarColor};">${data.titleEnglish}</div>
            </div>
        </div>
    `;

    // 2. Banner Image
    if (data.image) {
        htmlString += `
            <div style="margin-bottom: 16px; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <img src="${data.image}" style="width: 100%; height: auto; max-height: 250px; object-fit: cover; display: block;" onerror="this.style.display='none'">
            </div>
        `;
    }

    // 3. Content Items
    data.contentItems.forEach(item => {
        htmlString += `
            <div style="background: white; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); padding: 16px; margin-bottom: 16px;">
                <div style="font-size: 15px; font-weight: 500; color: black; line-height: 1.6;">${item.korean}</div>
                <hr style="border: 0; border-top: 1px solid #EEEEEE; margin: 12px 0;">
                <div style="font-size: 14px; color: ${myanmarColor}; line-height: 1.5;">${item.myanmar}</div>
            </div>
        `;
    });

    // 4. CheckList
    if (data.checkList && data.checkList.length > 0) {
        htmlString += `
            <div style="position: relative; margin-top: 24px; margin-bottom: 24px;">
                <div style="border: 1px solid rgba(46, 188, 180, 0.3); border-radius: 12px; background: white; padding: 35px 16px 16px 16px; margin-top: 15px;">
                    ${data.checkList.map((item, index) => {
                        const isChecked = checkedItemsStatus[chapterNumber]?.[index] || false;
                        const currentColor = isChecked ? headerColor : "black";
                        const currentIcon = isChecked ? "check_box" : "check_box_outline_blank";
                        const currentIconColor = isChecked ? headerColor : "lightgray";
                        
                        return `
                            <div id="check-item-${index}" onclick="toggleCheck(${chapterNumber}, ${index}, '${headerColor}')" style="display: flex; align-items: center; cursor: pointer; padding: 4px 0;">
                                <div style="flex: 1;">
                                    <div class="ko-text" style="font-size: 15px; font-weight: bold; color: ${currentColor}; transition: color 0.2s;">${item.korean}</div>
                                    <div style="font-size: 13px; color: ${myanmarColor}; margin-top: 2px;">${item.myanmar}</div>
                                </div>
                                <span class="material-icons" style="color: ${currentIconColor}; font-size: 24px; transition: color 0.2s;">${currentIcon}</span>
                            </div>
                            ${index < data.checkList.length - 1 ? `<hr style="border: 0; border-top: 1px solid #EEEEEE; margin: 8px 0;">` : ''}
                        `;
                    }).join('')}
                </div>
                <div style="position: absolute; top: 0; left: 0; background: ${headerColor}; padding: 6px 12px; border-radius: 0 4px 4px 0; display: flex; align-items: center;">
                    <span class="material-icons" style="color: white; font-size: 16px; margin-right: 4px;">check</span>
                    <span style="font-weight: bold; font-size: 14px; color: white;">확인해요 | စစ်ဆေးပါ</span>
                </div>
            </div>
        `;
    }

    htmlString += `</div>`;
    content.innerHTML = htmlString;
}