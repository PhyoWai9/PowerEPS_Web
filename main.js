// အစပိုင်းတွင် Lessons Page ကို ဖွင့်ထားမည်
document.addEventListener("DOMContentLoaded", () => {
    navigate('lessons');
});

// ==========================================
// BOTTOM NAVIGATION (အောက်ခြေ မီနူး လမ်းကြောင်းများ)
// ==========================================
function navigate(tabName) {
    // Update Bottom Nav UI
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    const headerTitle = document.getElementById('header-title');
    const headerLeft = document.getElementById('header-left');
    
    // View များကို မူလအတိုင်း ထားရှိပေးခြင်း
    document.getElementById('lesson-list-view').style.display = 'block';
    document.getElementById('chapter-detail-view').style.display = 'none';

    if (tabName === 'lessons') {
        document.querySelectorAll('.nav-item')[0].classList.add('active');
        headerTitle.innerText = "သင်ခန်းစာများ (Lessons)";
        headerLeft.innerHTML = ""; // Back button မလိုပါ
        renderLessonList();
    } else if (tabName === 'settings') {
        document.querySelectorAll('.nav-item')[1].classList.add('active');
        headerTitle.innerText = "Power EPS";
        headerLeft.innerHTML = "";
        renderSettings();
    }
}

// ==========================================
// RENDER FUNCTIONS (သင်ခန်းစာ စာရင်း UI ရေးဆွဲခြင်း)
// ==========================================

// လက်ရှိ ဖွင့်ထားသော Tab ကို မှတ်သားထားမည့် Variable
let activeTab = 'Part 1';

function renderLessonList() {
    const listView = document.getElementById('lesson-list-view');
    
    // 1. Professional Segmented Control (နေရာယူသက်သာပြီး သပ်ရပ်သော Tab ပုံစံ)
    let htmlString = `
        <div style="position: sticky; top: 0; background: #F5F5F5; margin: -16px -16px 12px -16px; padding: 12px 16px; z-index: 5;">
            <div style="display: flex; background: #E2E8ED; border-radius: 8px; padding: 4px;">
                <div onclick="switchTab('Part 1')" 
                     style="flex: 1; text-align: center; padding: 6px; font-size: 14px; border-radius: 6px; cursor: pointer; transition: 0.2s;
                            ${activeTab === 'Part 1' ? 'background: white; color: #2A5B80; font-weight: bold; box-shadow: 0 1px 3px rgba(0,0,0,0.1);' : 'color: #607D8B;'}">
                    Part 1 (1 - 30)
                </div>
                <div onclick="switchTab('Part 2')" 
                     style="flex: 1; text-align: center; padding: 6px; font-size: 14px; border-radius: 6px; cursor: pointer; transition: 0.2s;
                            ${activeTab === 'Part 2' ? 'background: white; color: #2A5B80; font-weight: bold; box-shadow: 0 1px 3px rgba(0,0,0,0.1);' : 'color: #607D8B;'}">
                    Part 2 (31 - 60)
                </div>
            </div>
        </div>
    `;

    // 2. လက်ရှိ ရွေးချယ်ထားသော Tab (Part) နှင့် ကိုက်ညီသည့် အခန်းများကိုသာ စစ်ထုတ်ခြင်း (Filter)
    const filteredChapters = chapterList.filter(chapter => chapter.part === activeTab);

    // 3. စစ်ထုတ်ထားသော အခန်းများကို Card အဖြစ် တည်ဆောက်ခြင်း
    filteredChapters.forEach(chapter => {
        let koreanText = chapter.title;
        let myanmarText = "";
        
        // ကိုရီးယားစာ နှင့် မြန်မာစာကို ကွင်းစ/ကွင်းပိတ် '()' ပေါ်မူတည်၍ ခွဲထုတ်ခြင်း
        if(chapter.title.includes("(")) {
            koreanText = chapter.title.substring(0, chapter.title.indexOf("(")).trim();
            myanmarText = chapter.title.substring(chapter.title.indexOf("(")).trim();
        }

        htmlString += `
            <div class="chapter-card" onclick="openChapter(${chapter.chapterNumber})" 
                 style="background: white; padding: 14px 16px; border-radius: 8px; margin-bottom: 10px; 
                        box-shadow: 0 1px 2px rgba(0,0,0,0.05); border-left: 4px solid #2A5B80; 
                        cursor: pointer;">
                <div style="font-size: 12px; color: #757575; font-weight: bold; margin-bottom: 4px;">Chapter ${chapter.chapterNumber}</div>
                <div style="font-size: 15px; font-weight: bold; color: #212121;">${koreanText}</div>
                <div style="font-size: 13px; color: #742817; margin-top: 4px;">${myanmarText}</div>
            </div>
        `;
    });

    listView.innerHTML = htmlString;
}

// Part 1 နှင့် Part 2 အပြောင်းအလဲ လုပ်မည့် Function
function switchTab(tabName) {
    if (activeTab !== tabName) {
        activeTab = tabName;
        renderLessonList(); // UI ကို အသစ်ပြန်ဆွဲမည်
    }
}

// ==========================================
// CHAPTER DETAIL LOGIC (အခန်းတွင်း ဝင်ခြင်း/ထွက်ခြင်း)
// ==========================================

let currentChapterNumber = 0;

function openChapter(chapterNumber) {
    currentChapterNumber = chapterNumber;
    
    // 1. View များကို အဖွင့်/အပိတ် လုပ်ခြင်း
    document.getElementById('lesson-list-view').style.display = 'none';
    document.getElementById('chapter-detail-view').style.display = 'block';
    
    // 2. Header ကို ပြင်ခြင်း (Back Button ထည့်မည်)
    const headerTitle = document.getElementById('header-title');
    const headerLeft = document.getElementById('header-left');
    
    headerTitle.innerText = `Chapter ${chapterNumber}`;
    headerLeft.innerHTML = `<span class="material-icons" onclick="closeChapter()" style="padding: 8px; cursor: pointer;">arrow_back</span>`;
    
    // 3. ပထမဆုံး Tab ဖြစ်သော 'မိတ်ဆက် (intro)' ကို ပုံသေဖွင့်ပေးမည်
    const firstTab = document.querySelector('.inner-tab');
    if(firstTab) {
        switchInnerTab('intro', firstTab);
    }
}

function closeChapter() {
    // 1. View များကို မူလအတိုင်း ပြန်ထားခြင်း
    document.getElementById('lesson-list-view').style.display = 'block';
    document.getElementById('chapter-detail-view').style.display = 'none';
    
    // 2. Header ပြန်ပြင်ခြင်း
    const headerTitle = document.getElementById('header-title');
    const headerLeft = document.getElementById('header-left');
    
    headerTitle.innerText = "သင်ခန်းစာများ (Lessons)";
    headerLeft.innerHTML = "";
}

// Inner Tab ၅ ခုကို အပြောင်းအလဲလုပ်မည့် Function
function switchInnerTab(tabId, element) {
    // Active class များကို ဖြုတ်/တပ် လုပ်ခြင်း
    document.querySelectorAll('.inner-tab').forEach(tab => tab.classList.remove('active'));
    if(element) element.classList.add('active');
    
    // Click လုပ်လိုက်သော Tab ကို အလယ်ရောက်အောင် Scroll ဆွဲပေးခြင်း
    if(element) {
        element.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    
    // Content ပြသခြင်း
   // Content ပြသခြင်း (main.js ထဲက switchInnerTab function အတွင်း)
    if (tabId === 'intro') {
        renderIntroTab(currentChapterNumber); // 👈 intro.js ထဲက function ကို လှမ်းခေါ်မည်
    } else if (tabId === 'vocab') {
        renderVocabTab(currentChapterNumber); // 👈 vocab.js 
    } else if (tabId === 'grammar') {
        renderGrammarTab(currentChapterNumber); // 👈 grammar.js
    } else if (tabId === 'convo') {
        renderConvoTab(currentChapterNumber); // 👈 convo.js
    } else if (tabId === 'culture') {
        renderCultureTab(currentChapterNumber); // 👈 culture.js
    }
    else if (tabId === 'exam') {
        renderExamTab(currentChapterNumber); // 👈 exam.js
    }
}

// ==========================================
// SETTINGS PAGE
// ==========================================
function renderSettings() {
    const listView = document.getElementById('lesson-list-view');
    listView.innerHTML = `<div style="padding: 24px; text-align: center; color: #757575;"><h2>Settings</h2><p>Coming Soon...</p></div>`;
}