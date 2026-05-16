// data/exam_data.js

const examData = {
    1: {
        readingQuestions: [
            {
                id: "r1", number: "1.",
                questionKr: "다음 단어와 관계있는 것은 무엇입니까?", questionMm: "အောက်ပါစကားလုံးနှင့် သက်ဆိုင်သည်ကို ရွေးပါ",
                contentBoxText: "나라",
                correctAnswerIndex: 0,
                options: ["네팔", "남자", "30세", "회사원"]
            },
            {
                id: "r2", number: "2.",
                questionKr: "[2~3] 빈칸에 들어갈 가장 알맞은 것을 고르십시오.", questionMm: "ကွက်လပ်ဖြည့်ပါ",
                contentBoxText: "직업 : _______________",
                correctAnswerIndex: 2,
                options: ["여자", "25세", "농부", "대구시"]
            },
            {
                id: "r3", number: "3.",
                questionKr: "", questionMm: "",
                contentBoxText: "국적 : _______________",
                correctAnswerIndex: 2,
                options: ["어부", "남자", "베트남", "부산시"]
            },
            {
                id: "r4", number: "4.",
                questionKr: "[4~5] 다음 글을 읽고 내용과 같은 것을 고르십시오.", questionMm: "စာကိုဖတ်ပြီး တူညီသော အကြောင်းအရာကို ရွေးပါ",
                contentBoxText: "외국인 등록증\n990707-6******\n성명: 휘엔\n국가: 베트남\n체류자격: 비전문취업(E-9)",
                image: "images/flow_exam_c01_01.png",
                correctAnswerIndex: 0,
                options: ["베트남 사람입니다.", "생일은 5월 10일입니다.", "7월에 외국인 등록증을 받았습니다.", "서울출입국·외국인청에서 일합니다."]
            },
            {
                id: "r5", number: "5.",
                questionKr: "", questionMm: "",
                contentBoxText: "한국 사람들은 자신보다 나이가 많거나 지위가 높은 사람에게 인사할 때 허리를 굽혀 인사합니다. 자신보다 어리거나 친한 사람에게는 손을 흔들어 인사합니다. 공적인 상황에서는 주로 악수를 하며 인사합니다. 이때 자신보다 나이가 훨씬 많거나 지위가 높은 사람이라면 왼손으로 오른팔을 받치고 악수해야 합니다.",
                correctAnswerIndex: 3,
                options: ["친한 친구에게는 허리를 굽혀 인사해야 합니다.", "공적인 상황에서 인사할 때는 주로 손을 흔듭니다.", "자신보다 나이가 많은 사람과는 악수를 하지 않습니다.", "지위가 높은 사람과 악수할 때는 왼손으로 오른팔을 받칩니다."]
            }
        ],
        listeningQuestions: [
            {
                id: "l1", number: "1.",
                questionKr: "다음을 듣고 빈칸에 알맞은 것을 고르십시오.", questionMm: "နားထောင်ပြီး ကွက်လပ်ဖြည့်ပါ",
                contentBoxText: "___ 국", audio: "audio/track_32.mp3",
                correctAnswerIndex: 0,
                options: ["태", "미", "수", "조"]
            },
            {
                id: "l2", number: "2.",
                questionKr: "[2~3] 다음을 듣고 물음에 알맞은 대답을 고르십시오.", questionMm: "မေးခွန်းနှင့် သင့်လျော်သော အဖြေကို ရွေးပါ",
                audio: "audio/track_32.mp3",
                correctAnswerIndex: 0,
                options: ["네, 회사원입니다.", "네, 회사원이 있습니다.", "아니요, 회사원이 많습니다.", "아니요, 회사원이 좋습니다."]
            },
            {
                id: "l3", number: "3.",
                questionKr: "", questionMm: "",
                audio: "audio/track_32.mp3",
                correctAnswerIndex: 3,
                options: ["남자입니다.", "기술자입니다.", "서른 살입니다.", "네팔 사람입니다."]
            },
            {
                id: "l4", number: "4.",
                questionKr: "[4~5] 두 사람은 무엇에 대해 말하고 있습니까?", questionMm: "ဒီလူနှစ်ယောက် ဘာအကြောင်းပြောနေသလဲ",
                audio: "audio/track_32.mp3",
                correctAnswerIndex: 2,
                options: ["이름", "나이", "국적", "성별"]
            },
            {
                id: "l5", number: "5.",
                questionKr: "", questionMm: "",
                audio: "audio/track_32.mp3",
                correctAnswerIndex: 1,
                options: ["고향", "직업", "이름", "국적"]
            }
        ],
        listeningScript: `1. 남: 태국 (ထိုင်း)\n2. 여: 회사원입니까? (ကုမ္ပဏီဝန်ထမ်းလား။)\n3. 여: 어느 나라 사람입니까? (ဘယ်နိုင်ငံသားလဲ။)\n4. 여: 안녕하세요? 저는 네팔 사람입니다. (မင်္ဂလာပါ။ ကျွန်မကတော့ နီပေါလူမျိုးပါ။)\n   남: 안녕하세요? 저는 몽골 사람입니다. (မင်္ဂလာပါ။ ကျွန်တော်က မွန်ဂိုလီးယားလူမျိုးပါ။)\n5. 남: 어부입니까? (တံငါသည်လား။)\n   여: 아니요. 저는 농부입니다. (မဟုတ်ပါဘူး။ လယ်သမားပါ။)`
    }
};