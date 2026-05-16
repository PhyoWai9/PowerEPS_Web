// data/convo_data.js

const convoData = {
    1: [
        {
            conversationName: "대화 1",
            trackName: "Track 28",
            audio: "audio/track_01.mp3", // 💡 audio folder ထဲတွင် ထည့်ရန်
            image: "images/conv_c1_001.png",
            dialogues: [
                { speaker: "아궁", korean: "안녕하세요? 아궁입니다.", myanmar: "မင်္ဂလာပါ။ အာဂွန်ဖြစ်ပါတယ်။" },
                { speaker: "아궁", korean: "동티모르 사람입니다.", myanmar: "အရှေ့တီမောနိုင်ငံသား ဖြစ်ပါတယ်။" },
                { speaker: "마두", korean: "안녕하세요? 마두입니다.", myanmar: "မင်္ဂလာပါ။ မာဒူဖြစ်ပါတယ်။" },
                { speaker: "아궁", korean: "어느 나라 사람입니까?", myanmar: "ဘယ်နိုင်ငံသားလဲ?" },
                { speaker: "마두", korean: "네팔 사람입니다.", myanmar: "နီပေါနိုင်ငံသား ဖြစ်ပါတယ်။" }
            ],
            questions: [
                { number: "1", korean: "아궁은 어느 나라 사람입니까?", myanmar: "အာဂွန်က ဘယ်နိုင်ငံသားလဲ?" },
                { number: "2", korean: "마두는 어느 나라 사람입니까?", myanmar: "မာဒူက ဘယ်နိုင်ငံသားလဲ?" }
            ],
            practice: {
                instruction: "제시된 표현을 활용하여 대화해 보세요.",
                subInstruction: "ပေးထားသော အသုံးအနှုန်းများကို အသုံးပြု၍ စကားပြောလေ့ကျင့်ကြည့်ပါ။",
                image: "images/convo_practice_1.png",
                contentItems: [
                    "• 프엉, 베트남 사람",
                    "• <u>다린두</u>, <u>스리랑카 사람</u>"
                ],
                exampleDialogue: [
                    { speaker: "가", korean: "누구입니까?", myanmar: "ဘယ်သူလဲ?" },
                    { speaker: "나", korean: "<u>프엉</u>입니다.", myanmar: "ဖူအငေါ် ဖြစ်ပါတယ်။" },
                    { speaker: "가", korean: "어느 나라 사람입니까?", myanmar: "ဘယ်နိုင်ငံသားလဲ?" },
                    { speaker: "나", korean: "<u>베트남 사람</u>입니다.", myanmar: "ဗီယက်နမ်နိုင်ငံသား ဖြစ်ပါတယ်။" }
                ]
            },
            pronunciation: {
                trackNumber: "29",
                audio: "audio/track_29.mp3",
                description: "‘ㅏ’ ကို အသံထွက်ရာတွင် ပါးစပ်ကို ကျယ်ကျယ်ဖွင့်ပြီး၊ ‘ㅓ’ ကို ‘ㅏ’ ထက် ပါးစပ်ကို အနည်းငယ် လျှော့ဖွင့်ပြီး အသံထွက်ရသည်။ ‘ㅗ’ ကို ‘ㅓ’ ထက် ပါးစပ်ကို ပိုပိတ်ပြီး နှုတ်ခမ်းကို ရှေ့သို့ ဝိုင်းအောင်ထုတ်၍ အသံထွက်ရသည်။",
                examples: [
                    "(1) 아 : 어 : 오",
                    "(2) 아기 (ကလေး) : 어제 (မနေ့က) : 오리 (ဘဲ)"
                ]
            }
        },
        {
            conversationName: "대화 2",
            trackName: "Track 30",
            audio: "audio/track_02.mp3",
            image: "images/conv_c1_002.png",
            dialogues: [
                { speaker: "닛차난", korean: "안녕하세요? 저는 닛차난입니다.", myanmar: "မင်္ဂလာပါ။ ကျွန်မ နစ်ချာနန် ဖြစ်ပါတယ်။" },
                { speaker: "닛차난", korean: "태국 사람입니다.", myanmar: "ထိုင်းလူမျိုး ဖြစ်ပါတယ်။" },
                { speaker: "칼로", korean: "안녕하세요? 저는 칼로입니다.", myanmar: "မင်္ဂလာပါ။ ကျွန်တော် ကာလို ဖြစ်ပါတယ်။" },
                { speaker: "칼로", korean: "필리핀 사람입니다.", myanmar: "ဖိလစ်ပိုင်လူမျိုး ဖြစ်ပါတယ်။" },
                { speaker: "닛차난", korean: "칼로 씨는 학생입니까?", myanmar: "ကာလိုက ကျောင်းသားလား?" },
                { speaker: "칼로", korean: "아니요. 저는 근로자입니다.", myanmar: "မဟုတ်ပါဘူး။ ကျွန်တော်က အလုပ်သမားပါ။" }
            ],
            questions: [
                { number: "1", korean: "닛차난은 어느 나라 사람입니까?", myanmar: "နစ်ချာနန်က ဘယ်နိုင်ငံသားလဲ?" },
                { number: "2", korean: "칼로는 학생입니까?", myanmar: "ကာလိုက ကျောင်းသားလား?" }
            ],
            practice: {
                instruction: "제시된 표현을 활용하여 대화해 보세요.",
                subInstruction: "ပေးထားသော အသုံးအနှုန်းများကို အသုံးပြု၍ စကားပြောလေ့ကျင့်ကြည့်ပါ။",
                image: "images/convo_practice_2.png",
                contentItems: [
                    "• 리리, 중국,<br>&nbsp;&nbsp;&nbsp;회사원X, 학생 O",
                    "• <u>바트</u>, <u>몽골</u>,<br>&nbsp;&nbsp;&nbsp;<u>학생</u> X, <u>근로자</u> O"
                ],
                exampleDialogue: [
                    { speaker: "가", korean: "<u>리리 씨</u>, <u>리리 씨</u>는 <u>중국</u> 사람입니까?", myanmar: "လီလီ၊ လီလီက တရုတ်လူမျိုးလား?" },
                    { speaker: "나", korean: "네, 저는 <u>중국</u> 사람입니다.", myanmar: "ဟုတ်ကဲ့၊ ကျွန်မက တရုတ်လူမျိုး ဖြစ်ပါတယ်။" },
                    { speaker: "가", korean: "<u>리리 씨</u>는 <u>회사원</u>입니까?", myanmar: "လီလီက ကုမ္ပဏီဝန်ထမ်းလား?" },
                    { speaker: "나", korean: "아니요, 저는 <u>학생</u>입니다.", myanmar: "ဟင့်အင်း၊ ကျွန်မက ကျောင်းသူပါ။" }
                ]
            },
            usefulExpression: {
                title: "유용한 표현 | USEFUL EXPRESSION",
                expression: "잘 부탁드립니다.",
                meaning: "(ရှေ့ဆက်ပြီး) ကူညီပေးပါဦး။",
                audio: "audio/track_31.mp3",
                dialogue: [
                    { speaker: "가", korean: "안녕하세요? 처음 뵙겠습니다.", myanmar: "မင်္ဂလာပါ။ တွေ့ရတာ ဝမ်းသာပါတယ်။" },
                    { speaker: "나", korean: "안녕하세요? 잘 부탁드립니다.", myanmar: "မင်္ဂလာပါ။ (ရှေ့ဆက်ပြီး) ကူညီပေးပါဦး။" }
                ],
                note: "※ '잘 부탁드립니다' အတွက် အင်္ဂလိပ်လို တိုက်ရိုက်အဓိပ္ပါယ်မရှိပါ။ သို့သော် ပထမဆုံးအကြိမ် တွေ့ဆုံမိတ်ဆက်ချိန်တွင် ယေဘုယျအားဖြင့် အသုံးပြုလေ့ရှိပါသည်။ စာသားအရ 'ကူညီစောင့်ရှောက်ပေးပါရန် တောင်းဆိုပါသည်' ဟု အဓိပ္ပါယ်ရသော်လည်း သဘာဝကျသော ဘာသာပြန်ဆိုမှုမှာ 'ရှေ့ဆက်ပြီး ကူညီပေးပါဦး / အတူတကွ အလုပ်လုပ်ရန် မျှော်လင့်ပါသည်' ဟု ဖြစ်ပါသည်။"
            }
        }
    ]
};