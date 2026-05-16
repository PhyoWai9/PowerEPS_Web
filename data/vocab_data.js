// data/vocab_data.js
const vocabData = {
    1: [
        {
            title: "어휘 1 나라 이름 (နိုင်ငံအမည်)",
            style: "GRID",
            items: [
                { korean: "한국", myanmar: "ကိုရီးယား", image: "images/item_002.png" },
                { korean: "네팔", myanmar: "နီပေါ", image: "images/item_003.png" },
                { korean: "동티모르", myanmar: "အရှေ့တီမော", image: "images/item_004.png" },
                { korean: "라오스", myanmar: "လာအို", image: "images/item_005.png" },
                { korean: "몽골", myanmar: "မွန်ဂိုလီးယား", image: "images/item_023.png" },
                { korean: "미얀마", myanmar: "မြန်မာ", image: "images/item_024.png" },
                { korean: "방글라데시", myanmar: "ဘင်္ဂလားဒေ့ရှ်", image: "images/item_025.png" },
                { korean: "베트남", myanmar: "ဗီယက်နမ်", image: "images/item_026.png" },
                { korean: "스리랑카", myanmar: "သီရိလင်္ကာ", image: "images/item_048.png" },
                { korean: "우즈베키스탄", myanmar: "ဥဇဘက်ကစ္စတန်", image: "images/item_049.png" },
                { korean: "인도네시아", myanmar: "အင်ဒိုနီးရှား", image: "images/item_050.png" },
                { korean: "중국", myanmar: "တရုတ်", image: "images/item_051.png" },
                { korean: "캄보디아", myanmar: "ကမ္ဘောဒီးယား", image: "images/item_071.png" },
                { korean: "키르기스스탄", myanmar: "ကာဂျစ္စတန်", image: "images/item_072.png" },
                { korean: "타지키스탄", myanmar: "တာဂျစ်ကစ္စတန်", image: "images/item_073.png" },
                { korean: "태국", myanmar: "ထိုင်း", image: "images/item_074.png" },
                { korean: "파키스탄", myanmar: "ပါကစ္စတန်", image: "images/item_096.png" },
                { korean: "필리핀", myanmar: "ဖိလစ်ပိုင်", image: "images/item_097.png" }
            ],
            extraWords: [
                { korean: "어느", myanmar: "ဘယ်" },
                { korean: "사람", myanmar: "လူ" },
                { korean: "이름", myanmar: "အမည်" },
                { korean: "국적", myanmar: "နိုင်ငံသား" },
                { korean: "누구", myanmar: "ဘယ်သူ" }
            ],
            practice: {
                instructionKr: "관계있는 것끼리 연결하세요.",
                instructionMm: "ဆက်စပ်မှုရှိသည်များကို မျဉ်းဆွဲပါ/တွဲပေးပါ။",
                exercises: [
                    { id: 1, image: "images/item_071.png", answer: "캄보디아" },
                    { id: 2, image: "images/item_050.png", answer: "인도네시아" },
                    { id: 3, image: "images/item_024.png", answer: "미얀마" },
                    { id: 4, image: "images/item_003.png", answer: "네팔" },
                    { id: 5, image: "images/item_026.png", answer: "베트남" }
                ],
                options: ["네팔", "미얀마", "베트남", "캄보디아", "인도네시아"]
            }
        },
        {
            title: "어휘 2 직업명 (အလုပ်အကိုင်အမည်)",
            style: "GRID",
            items: [
                { korean: "학생", myanmar: "ကျောင်းသား", image: "images/p5_item_004.png" },
                { korean: "선생님", myanmar: "ဆရာ/ဆရာမ", image: "images/p5_item_005.png" },
                { korean: "회사원", myanmar: "ကုမ္ပဏီဝန်ထမ်း", image: "images/p5_item_006.png" },
                { korean: "근로자", myanmar: "အလုပ်သမား", image: "images/p5_item_007.png" },
                { korean: "경찰관", myanmar: "ရဲအရာရှိ", image: "images/p5_item_026.png" },
                { korean: "소방관", myanmar: "မီးသတ်သမား", image: "images/p5_item_027.png" },
                { korean: "공무원", myanmar: "အစိုးရဝန်ထမ်း", image: "images/p5_item_028.png" },
                { korean: "점원", myanmar: "အရောင်းဝန်ထမ်း", image: "images/p5_item_029.png" },
                { korean: "의사", myanmar: "ဆရာဝန်", image: "images/p5_item_045.png" },
                { korean: "간호사", myanmar: "သူနာပြု", image: "images/p5_item_046.png" },
                { korean: "요리사", myanmar: "စားဖိုမှူး", image: "images/p5_item_047.png" },
                { korean: "운전기사", myanmar: "ယာဉ်မောင်း", image: "images/p5_item_048.png" },
                { korean: "기술자", myanmar: "နည်းပညာရှင်", image: "images/p5_item_062.png" },
                { korean: "목수", myanmar: "လက်သမား", image: "images/p5_item_063.png" },
                { korean: "농부", myanmar: "တောင်သူလယ်သမား", image: "images/p5_item_064.png" },
                { korean: "어부", myanmar: "တံငါသည်", image: "images/p5_item_065.png" }
            ],
            extraWords: [
                { korean: "씨", myanmar: "မ/ကို (လေးစားမှုပြစကား)" },
                { korean: "저", myanmar: "ကျွန်တော်/ကျွန်မ" },
                { korean: "아니요", myanmar: "ဟင့်အင်း/မဟုတ်ပါ" },
                { korean: "네", myanmar: "ဟုတ်ကဲ့" }
            ],
            practice: {
                instructionKr: "관계있는 것끼리 연결하세요.",
                instructionMm: "ဆက်စပ်မှုရှိသည်များကို မျဉ်းဆွဲပါ/တွဲပေးပါ။",
                exercises: [
                    { id: 1, image: "images/p5_item_063.png", answer: "목수" },
                    { id: 2, image: "images/p5_item_006.png", answer: "회사원" },
                    { id: 3, image: "images/p5_item_065.png", answer: "어부" },
                    { id: 4, image: "images/p5_item_064.png", answer: "농부" },
                    { id: 5, image: "images/p5_item_062.png", answer: "기술자" }
                ],
                options: ["농부", "어부", "목수", "기술자", "회사원"]
            }
        }
    ]
};