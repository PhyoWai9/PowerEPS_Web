// data/grammar_data.js

const grammarData = {
    // Chapter 1 Grammar Data
    1: [
        {
            number: 1,
            title: "입니다, 입니까?",
            titleMm: "N ဖြစ်ပါသည်/ N လား (အလွန်ယဉ်ကျေး)",
            explanationKr: "'입니다'는 주어의 속성을 나타내는 명사와 결합하여, 격식적 상황에서 듣는 사람을 높여 말하는 문장의 서술어가 된다. '입니까?'는 '입니다'의 의문형으로 주어의 속성에 대하여 물을 때 사용한다.",
            explanationMm: "'입니다' သည် နာမ်နှင့် တွဲဖက်၍ တရားဝင်အခြေအနေများတွင် နားထောင်သူကို လေးစားသမှုဖြင့် အကြောင်းအရာတစ်ခုကို ဖော်ပြရာတွင် အသုံးပြုသည်။ '입니까?' သည် '입니다' ၏ အမေးပုံစံဖြစ်ပြီး၊ အကြောင်းအရာတစ်ခု၏ ဂုဏ်သတ္တိကို မေးမြန်းရာတွင် အသုံးပြုသည်။",
            examples: [
                { korean: "(저는) 유수프 <span style='color: #00adee; font-weight: bold;'>입니다.</span>", myanmar: "(ကျွန်တော်က) ယူဆွတ်ဖ် ဖြစ်ပါတယ်။" },
                { korean: "왕민 <span style='color: #00adee; font-weight: bold;'>입니다.</span>", myanmar: "ဝမ်မင် ဖြစ်ပါတယ်။" },
                { korean: "가: 어느 나라 사람 <span style='color: #00adee; font-weight: bold;'>입니까?</span>", myanmar: "က: ဘယ်နိုင်ငံသားလဲ။" },
                { korean: "나: (저는) 라오스 사람 <span style='color: #00adee; font-weight: bold;'>입니다.</span>", myanmar: "ခ: (ကျွန်တော်က) လာအိုလူမျိုး ဖြစ်ပါတယ်။" }
            ],
            practices: {
                p1: {
                    instructionKr: "1. [보기]와 같이 쓰고 자기소개를 해 보세요.",
                    instructionMm: "၁။ နမူနာအတိုင်း ရေးပြီး မိမိကိုယ်ကို မိတ်ဆက်ကြည့်ပါ။",
                    example: { name: "아궁", country: "동티모르", line1: "아궁입니다.", line2: "동티모르 사람입니다." }
                },
                p2: {
                    instructionKr: "2. [보기]와 같이 대화해 보세요.",
                    instructionMm: "၂။ ပုံကိုကြည့်ပြီး နမူနာအတိုင်း ပြောဆိုကြည့်ပါ။",
                    example: { image: "images/grammar_philippines.png", answer: "필리핀 사람입니다." },
                    drills: [
                        { id: 1, country: "태국", image: "images/grammar_thai.png", answer: "태국사람입니다." },
                        { id: 2, country: "미얀마", image: "images/grammar_myanmar.png", answer: "미얀마사람입니다." },
                        { id: 3, country: "캄보디아", image: "images/grammar_cambodia.png", answer: "캄보디아사람입니다." },
                        { id: 4, country: "방글라데시", image: "images/grammar_bangladesh.png", answer: "방글라데시사람입니다." }
                    ]
                }
            }
        },
        {
            number: 2,
            title: "은/는",
            titleMm: "N ကတော့",
            explanationKr: "'은/는'은 명사와 결합하여 문장의 주제나 화제를 나타낸다.",
            explanationMm: "'은/는' သည် နာမ်နှင့် တွဲဖက်၍ ဝါကျ၏ အဓိကအကြောင်းအရာ သို့မဟုတ် ခေါင်းစဉ်ကို ဖော်ပြသည်။\n\n• အသတ်သံပါလျှင် (받침 O) -> 은\n• အသတ်သံမပါလျှင် (받침 X) -> 는",
            examples: [
                { korean: "투안 <span style='color: #00adee; font-weight: bold;'>은</span> 목수입니다.", myanmar: "ထူအမ်က လက်သမားဖြစ်ပါတယ်။" },
                { korean: "진수 씨 <span style='color: #00adee; font-weight: bold;'>는</span> 회사원입니다.", myanmar: "ဂျင်ဆူက ကုမ္ပဏီဝန်ထမ်းဖြစ်ပါတယ်။" },
                { korean: "지하라 씨 <span style='color: #00adee; font-weight: bold;'>는</span> 파키스탄 사람입니다.", myanmar: "ဂျာဟာရာက ပါကစ္စတန်လူမျိုးဖြစ်ပါတယ်။" }
            ],
            practices: {
                p1: {
                    instructionKr: "1. 맞는 것에 👆 하세요.",
                    instructionMm: "၁။ မှန်ကန်သောအရာကို ရွေးချယ်ပါ။",
                    drills: [
                        { id: 1, subject: "리리", suffix: "농부입니다.", answer: "는" },
                        { id: 2, subject: "닛차난", suffix: "태국 사람입니다.", answer: "은" },
                        { id: 3, subject: "지수 씨", suffix: "학생입니다.", answer: "는" },
                        { id: 4, subject: "아궁", suffix: "동티모르 사람입니다.", answer: "은" },
                        { id: 5, subject: "카림", suffix: "어부입니다.", answer: "은" },
                        { id: 6, subject: "수피카", suffix: "간호사입니다.", answer: "는" }
                    ]
                },
                p2: {
                    instructionKr: "2. [보기]와 같이 말해 보세요.",
                    instructionMm: "၂။ နမူနာအတိုင်း ပြောဆိုကြည့်ပါ။",
                    example: { image: "images/p5_item_007.png", name: "칼로", job: "근로자", answer: "칼로는 근로자입니다." },
                    drills: [
                        { id: 1, name: "이반", job: "목수", image: "images/grammar_ivan.png", answer: "이반은목수입니다." },
                        { id: 2, name: "수루", job: "간호사", image: "images/grammar_suru.png", answer: "수루는간호사입니다." },
                        { id: 3, name: "아딧", job: "회사원", image: "images/grammar_adit.png", answer: "아딧은회사원입니다." },
                        { id: 4, name: "모니카", job: "선생님", image: "images/grammar_monica.png", answer: "모니카는선생님입니다." }
                    ]
                }
            }
        }
    ]
};