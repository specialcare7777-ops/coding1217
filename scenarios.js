// =====================================================================
// scenarios.js — 환자 응대 시뮬레이션의 내용 파일
// 이 파일만 고치면 대사, 보기, 점수가 바뀝니다. index.html은 건드리지 마세요.
// =====================================================================
//
// [수정 방법]
// 1. 대사 바꾸기
//    큰따옴표(" ") 안의 글자만 고치세요. 큰따옴표를 지우거나 줄 끝의 쉼표(,)를
//    지우면 앱이 열리지 않습니다. 대사 안에 따옴표가 필요하면 ' ' 또는 「 」를 쓰세요.
//
// 2. 보기 추가하기
//    choices: [ ... ] 안의 { ... } 덩어리 하나가 보기 하나입니다.
//    덩어리 하나를 통째로 복사해서 바로 아래에 붙이고, 덩어리 사이에 쉼표(,)를 넣으세요.
//    보기는 장면마다 3~4개가 좋습니다.
//
// 3. 시나리오 새로 만들기
//    { id: "s1", ... } 시나리오 하나를 통째로 복사해 SCENARIOS 맨 끝에 붙이세요.
//    id는 겹치지 않게 바꾸세요(예: "s7").
//
// [항목 설명]
//    unit              단원 이름 (시나리오 선택 화면에서 묶는 기준)
//    difficulty        난이도 1~3 (카드에 ★로 표시)
//    patient           환자 이름, 나이, 캐릭터 이모지
//      faces           환자 얼굴 그림 (angry: 화난 얼굴, happy: 웃는 얼굴). images/faces 폴더의 파일 이름.
//                      화남·불만·보통(흐리게)은 angry 그림, 만족·매우 만족은 happy 그림을 씁니다.
//                      faces 줄을 지우면 이모지로 표시됩니다.
//    startSatisfaction 시작 만족도 (0~100)
//    mood / reactionMood  환자 표정: angry(화남) upset(불만) neutral(보통) happy(만족) veryhappy(매우 만족)
//    score             만족도 증감 (좋은 응대 +15~+25 / 애매한 응대 -5~+5 / 나쁜 응대 -15~-30)
//    kind              good(좋은 응대) soso(애매한 응대) bad(나쁜 응대). 화면에는 나오지 않고 검토용입니다.
//    basis             교재 근거 (쪽수는 교재 인쇄 쪽수). 화면에는 나오지 않습니다.
//
// [점수와 등급]  만족도 80 이상 ★★★ 상 / 50~79 ★★ 중 / 49 이하 ★ 하
//               만족도가 0이 되면 '환자가 화를 내며 돌아갔습니다'로 끝납니다(등급 하).
// =====================================================================

const SETTINGS = {
  lockOrder: false,     // true로 바꾸면 앞 시나리오를 끝까지 풀어야 다음 시나리오가 열림
  shuffleChoices: true  // 보기 순서 무작위
};

const SCENARIOS = [

  // ───────────────────────────────────────────────────────────
  // ① 학습3 — 왜 이렇게 오래 걸려요!
  // ───────────────────────────────────────────────────────────
  {
    id: "s1",
    unit: "학습3 대기 환자 관리하기",
    title: "왜 이렇게 오래 걸려요!",
    difficulty: 3,
    patient: { name: "강민호", age: 45, emoji: "👨",
      faces: { angry: "images/faces/s1-angry.jpg", happy: "images/faces/s1-happy.jpg" } },
    place: "내과 접수 데스크 앞 대기실",
    situation: "접수한 지 한 시간이 넘도록 진료를 받지 못한 환자가 접수 데스크로 와서 언성을 높입니다.",
    myRole: "접수 담당 병원 코디네이터",
    startSatisfaction: 20,
    scenes: [
      {
        patientLine: "접수한 지 한 시간이 넘었어요! 대체 언제 진료 보는 거예요?!",
        mood: "angry",
        basis: "교재 47쪽 대기 시간 안내, 12쪽 완전한 문장·변명은 짧게",
        choices: [
          { kind: "good", score: 15,
            text: "강민호 님, 오래 기다리시게 해서 정말 죄송합니다. 지금 바로 대기 순서를 확인해 드리겠습니다.",
            reaction: "그래요, 빨리 좀 확인해 줘요. 고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "죄송합니다. 오늘 환자분들이 좀 많으셔서요.",
            reaction: "환자 많은 게 내 탓이에요?", reactionMood: "angry" },
          { kind: "bad", score: -15,
            text: "순서대로 진료하고 있어요. 기다리세요.",
            reaction: "기다리라고요? 한 시간을 기다렸는데!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "아까 접수할 때는 30분이면 된다고 했잖아요. 거짓말한 거예요?",
        mood: "angry",
        basis: "교재 47쪽 ③ 예상 대기 시간이 길어질 경우 다시 안내, 46쪽 정확하게 안내",
        choices: [
          { kind: "good", score: 15,
            text: "처음 안내해 드린 시간보다 길어져서 죄송합니다. 확인해 보니 앞에 두 분이 계셔서 약 15분 더 걸릴 예정입니다.",
            reaction: "15분이요? 그렇게 정확히 알려 주니 좀 낫네요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "곧 들어가실 거예요. 조금만 더 기다려 주세요.",
            reaction: "'곧'이 언제냐고요.", reactionMood: "angry" },
          { kind: "bad", score: -20,
            text: "제가 말씀드린 게 아니라 다른 직원이 안내한 거예요.",
            reaction: "누가 했든 이 병원에서 한 말이잖아요!", reactionMood: "angry" },
          { kind: "bad", score: -25,
            text: "진료가 원래 예정대로 안 되는 거 아시잖아요.",
            reaction: "그걸 왜 나한테 따져요!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "(대기실 사람들을 향해) 다들 들어 보세요, 이 병원 엉망이에요!",
        mood: "angry",
        basis: "교재 44쪽 흥분한 고객 — 삼변주의 ② 장소를 바꾼다",
        choices: [
          { kind: "good", score: 15,
            text: "강민호 님, 제가 좀 더 편안한 곳으로 모시겠습니다. 상담실에서 자세히 말씀 나누시겠습니까?",
            reaction: "그래요, 조용한 데서 얘기합시다.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "고객님, 목소리를 조금만 낮춰 주시겠습니까? 다른 분들이 계셔서요.",
            reaction: "지금 내가 시끄럽다는 거예요?", reactionMood: "angry" },
          { kind: "bad", score: -25,
            text: "여기서 이러시면 안 돼요! 다른 환자분들께 피해가 되잖아요.",
            reaction: "피해는 내가 보고 있다고요!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "(자리에 앉으며) 하... 오늘 회사에 반차까지 내고 왔단 말이에요.",
        mood: "upset",
        basis: "교재 44쪽 삼변주의 ③ 시기를 바꾼다(잠시 시간을 둠), 55쪽 (2) '제가 음료 한잔 준비해 오겠습니다'",
        choices: [
          { kind: "good", score: 15,
            text: "바쁘신 중에 시간 내서 오셨는데 많이 답답하셨겠습니다. 제가 따뜻한 차 한 잔 준비해 오겠습니다.",
            reaction: "(차를 받아 들며) 고맙네요. 마음이 좀 풀리네요.", reactionMood: "happy" },
          { kind: "soso", score: 5,
            text: "네, 진료 순서가 되면 바로 불러 드리겠습니다.",
            reaction: "...네.", reactionMood: "upset" },
          { kind: "bad", score: -20,
            text: "다들 바쁘신 건 마찬가지예요.",
            reaction: "지금 나한테 훈계하는 거예요?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "이제 진짜 제 차례 맞아요?",
        mood: "neutral",
        basis: "교재 11~12쪽 눈맞춤·완전한 문장, 62쪽 표 4-1 '감사합니다'",
        choices: [
          { kind: "good", score: 15,
            text: "(눈을 맞추며) 네, 강민호 님 바로 다음 순서입니다. 오래 기다려 주셔서 감사합니다.",
            reaction: "그래요, 신경 써 줘서 고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "네, 아마 그럴 거예요.",
            reaction: "아마요? 확실하게 좀 알려 줘요.", reactionMood: "upset" },
          { kind: "bad", score: -15,
            text: "(대답 없이 모니터만 본다)",
            reaction: "또 무시하네.", reactionMood: "angry" }
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // ② 학습3 — 엄마, 주사 무서워!
  // ───────────────────────────────────────────────────────────
  {
    id: "s2",
    unit: "학습3 대기 환자 관리하기",
    title: "엄마, 주사 무서워!",
    difficulty: 1,
    patient: { name: "김하윤", age: 7, emoji: "👧",
      faces: { angry: "images/faces/s2-angry.jpg", happy: "images/faces/s2-happy.jpg" } },
    place: "소아청소년과 대기실",
    situation: "예방접종을 하러 온 7세 하윤이가 주사가 무섭다며 울먹입니다. 보호자(어머니)는 아이를 달래느라 지쳐 있습니다. 환자 표정은 보호자의 마음을 나타냅니다.",
    myRole: "대기실 담당 병원 코디네이터",
    startSatisfaction: 40,
    scenes: [
      {
        patientLine: "(아이가 울먹이며) 엄마, 주사 무서워! 집에 갈래!",
        mood: "upset",
        basis: "교재 41쪽 10세 미만 어린이 — 외모나 의복 칭찬으로 대화를 시작",
        choices: [
          { kind: "good", score: 15,
            text: "(무릎을 굽혀 눈높이를 맞추고) 우와, 하윤이 오늘 토끼 머리핀 했네? 정말 예쁘다!",
            reaction: "어머, 하윤아 예쁘대~ (아이가 울음을 멈춘다)", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "하윤아, 울지 마. 금방 끝나.",
            reaction: "(아이가 계속 칭얼댄다) 하윤아, 뚝...", reactionMood: "upset" },
          { kind: "bad", score: -20,
            text: "어머니, 다른 환자분들도 계시니 아이 좀 조용히 시켜 주세요.",
            reaction: "애가 무서워서 그러는 걸 어떡해요!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "얼마나 기다려야 해요? 애가 오래는 못 기다려서요.",
        mood: "neutral",
        basis: "교재 46쪽 예상 대기 시간 정확하게 안내, 39쪽 ④·47쪽 ④ 대기실 이용물 안내, 41쪽 장난감·동화책",
        choices: [
          { kind: "good", score: 15,
            text: "앞에 세 명이 있어서 약 20분 정도 기다리실 것 같습니다. 기다리시는 동안 저쪽 놀이 공간과 동화책을 이용하실 수 있습니다.",
            reaction: "아, 다행이다. 하윤아, 저기 가 볼까?", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "조금만 기다리시면 됩니다.",
            reaction: "조금이 얼마나요...?", reactionMood: "neutral" },
          { kind: "bad", score: -20,
            text: "저도 잘 모르겠어요. 순서 되면 불러 드릴게요.",
            reaction: "모르면 누가 알아요?", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(아이가 캐릭터 인형을 내밀며) 이거 내 친구야!",
        mood: "neutral",
        basis: "교재 41쪽 유행하는 게임이나 장난감을 화제로 어린이가 대화에 참여, 43쪽 어린이 동반 고객 — 어린이에 대한 관심을 보호자 자신에 대한 관심으로 여김",
        choices: [
          { kind: "good", score: 15,
            text: "와, 멋진 친구네! 이름이 뭐야? 이 친구도 하윤이처럼 씩씩하게 기다릴 수 있을까?",
            reaction: "하윤이가 신났네요. 고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 5,
            text: "(서류를 보며) 응, 예쁘다.",
            reaction: "(아이가 시무룩해진다)", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "인형은 진료실에 가지고 들어가면 안 돼요.",
            reaction: "(아이가 다시 울먹인다) 아휴...", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "그런데 오늘 주사를 몇 대 맞는 거예요?",
        mood: "neutral",
        basis: "교재 12쪽 '절대 그럴 리 없어요'보다 '제가 다시 한 번 확인해 드리겠습니다', 56쪽 ⑦ 치료에 대한 궁금한 점은 간호사에게 문의",
        choices: [
          { kind: "good", score: 15,
            text: "제가 바로 확인해 드리겠습니다. (확인 후) 오늘은 한 번만 맞으면 됩니다. 접종 전에 간호사 선생님이 한 번 더 설명해 드릴 거예요.",
            reaction: "한 번이래, 하윤아! 할 수 있지?", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "아마 한 대일 거예요.",
            reaction: "아마요? 확실하지 않은 거예요?", reactionMood: "neutral" },
          { kind: "bad", score: -20,
            text: "그건 저 말고 간호사한테 물어보세요.",
            reaction: "물어볼 수도 있지, 왜 그렇게 말해요?", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(진료실 문이 열린다) 이제 하윤이 차례예요?",
        mood: "happy",
        basis: "교재 5쪽 일어서서 인사하기, 58쪽 (2) 손가락을 모으고 손바닥 전체를 펴서 방향 제시",
        choices: [
          { kind: "good", score: 15,
            text: "(일어서서) 네, 하윤이 차례예요. 하윤이 오늘 정말 씩씩하게 잘 기다렸어요! 어머니, 진료실은 이쪽입니다. (손바닥을 펴서 방향을 가리킨다)",
            reaction: "하윤아, 칭찬받았네! 감사합니다~", reactionMood: "veryhappy" },
          { kind: "soso", score: -5,
            text: "(자리에 앉은 채) 하윤이 들어가세요~",
            reaction: "네... (어느 방인지 두리번거린다)", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "김하윤! 2번 진료실! (큰 소리로 이름만 부른다)",
            reaction: "(아이가 깜짝 놀란다) 어머, 애 놀라잖아요.", reactionMood: "upset" }
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // ③ 학습3 — 빨리빨리 해 주세요!
  // ───────────────────────────────────────────────────────────
  {
    id: "s3",
    unit: "학습3 대기 환자 관리하기",
    title: "빨리빨리 해 주세요!",
    difficulty: 2,
    patient: { name: "최영수", age: 56, emoji: "👨‍💼",
      faces: { angry: "images/faces/s3-angry.jpg", happy: "images/faces/s3-happy.jpg" } },
    place: "정형외과 접수 데스크",
    situation: "점심시간을 쪼개 진료를 받으러 온 환자입니다. 접수하자마자 빨리 해 달라며 재촉합니다.",
    myRole: "접수 담당 병원 코디네이터",
    startSatisfaction: 30,
    scenes: [
      {
        patientLine: "접수했으면 빨리 좀 불러 줘요. 나 바빠요!",
        mood: "upset",
        basis: "교재 45쪽 (8) 성급한 고객 — 말은 시원시원하게, 행동은 빨리빨리, 46쪽 예상 대기 시간 정확하게 안내",
        choices: [
          { kind: "good", score: 15,
            text: "네, 최영수 님! 바로 확인하겠습니다. 앞에 두 분 계시고, 약 10분 뒤에 들어가실 수 있습니다.",
            reaction: "10분? 시원시원해서 좋네요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "음... 잠시만요. 제가 한번 볼게요... 어디 보자...",
            reaction: "아이고, 답답하네.", reactionMood: "upset" },
          { kind: "bad", score: -20,
            text: "다른 분들도 다 기다리고 계세요.",
            reaction: "그걸 몰라서 하는 소리예요?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "10분 지났는데 왜 안 불러요? 빨리 진료실에 얘기 좀 해 봐요!",
        mood: "upset",
        basis: "교재 45쪽 성급한 고객 — 늦어질 것 같을 때는 일방적으로 사과, 47쪽 ③ 예상 대기 시간이 길어지면 다시 안내, 46쪽 진료실 상황을 파악하고 안내",
        choices: [
          { kind: "good", score: 15,
            text: "늦어져서 죄송합니다! 바로 진료실 상황을 확인하고 오겠습니다. (확인 후) 앞 환자분 진료가 길어져서 5분 정도 더 걸린다고 합니다.",
            reaction: "5분이요? 그 정도면 기다리죠. 확인해 줘서 고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "죄송합니다. 조금만 더 기다려 주시겠습니까?",
            reaction: "그러니까 얼마나 더요?", reactionMood: "upset" },
          { kind: "bad", score: -25,
            text: "진료실에 그렇게 말씀드릴 수는 없어요. 원래 그렇게 안 돼요.",
            reaction: "원래 안 된다니, 그게 무슨 말이에요!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "아니, 내가 오늘 오후에 중요한 회의가 있다니까!",
        mood: "upset",
        basis: "교재 45쪽 성급한 고객 — 일단 치켜세우고 일방적으로 사과하면서 다독거림",
        choices: [
          { kind: "good", score: 15,
            text: "바쁘신 중에도 건강 챙기러 오신 것 정말 대단하십니다. 기다리시게 해서 죄송합니다. 순서가 되는 대로 바로 말씀드리겠습니다.",
            reaction: "...허허, 뭐 그렇게까지야.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "네네, 알겠습니다.",
            reaction: "건성으로 대답하네.", reactionMood: "upset" },
          { kind: "bad", score: -20,
            text: "회의가 있으시면 다음에 예약하고 오시는 게 나을 것 같은데요.",
            reaction: "지금 나가라는 거예요?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "그럼 진료 끝나고 수납은 금방 되는 거죠?",
        mood: "neutral",
        basis: "교재 36쪽 (2) 원스톱(one-stop) 서비스로 대기 시간 줄이기, 12쪽 부정적이거나 단정적인 용어는 줄인다",
        choices: [
          { kind: "good", score: 15,
            text: "네! 진료 끝나시면 바로 수납 창구로 오세요. 미리 준비해 두었다가 바로 처리해 드리겠습니다.",
            reaction: "오, 그거 좋네요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "수납은 보통 금방 돼요.",
            reaction: "보통이라... 알았어요.", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "그건 그때 가 봐야 알아요.",
            reaction: "또 기다리라는 거네.", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "이제 들어가도 돼요?",
        mood: "neutral",
        basis: "교재 5쪽 일어서서 인사하기, 57쪽 행선지를 말해 준다, 58쪽 (2) 손바닥을 펴서 방향 제시",
        choices: [
          { kind: "good", score: 15,
            text: "(일어서서) 네, 최영수 님 들어가시면 됩니다. 3번 진료실은 이쪽입니다! 기다려 주셔서 감사합니다.",
            reaction: "빠르네! 고마워요.", reactionMood: "veryhappy" },
          { kind: "soso", score: 0,
            text: "(앉은 채 고개만 돌려) 네, 들어가세요.",
            reaction: "어디로 들어가요?", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "최영수 님~ (진료실 번호를 말하지 않는다)",
            reaction: "어느 방이냐고요! 바쁘다니까.", reactionMood: "upset" }
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // ④ 학습4 — 진료 끝, 이제 집에 가도 되죠?
  // ※ 수면 내시경 주의 사항의 의학 내용은 선생님 검토가 필요합니다.
  // ───────────────────────────────────────────────────────────
  {
    id: "s4",
    unit: "학습4 환자 배웅하기",
    title: "진료 끝, 이제 집에 가도 되죠?",
    difficulty: 2,
    patient: { name: "정수진", age: 34, emoji: "👩",
      faces: { angry: "images/faces/s4-angry.jpg", happy: "images/faces/s4-happy.jpg" } },
    place: "내시경실 회복실 앞",
    situation: "수면 위내시경 검사를 마치고 회복실에서 깨어난 환자가 서둘러 집에 가려고 합니다.",
    myRole: "검사 후 안내 담당 병원 코디네이터",
    startSatisfaction: 40,
    scenes: [
      {
        patientLine: "이제 다 끝났죠? 집에 가도 되나요?",
        mood: "neutral",
        basis: "교재 53쪽 진료가 끝나면 주의 사항을 말씀드리고 협조에 감사 인사, 56쪽 ① 진료 후 주의 사항을 설명",
        choices: [
          { kind: "good", score: 15,
            text: "네, 정수진 님 검사 잘 마치셨습니다. 협조해 주셔서 감사합니다. 귀가하시기 전에 꼭 지키셔야 할 주의 사항을 먼저 설명해 드리겠습니다.",
            reaction: "아, 네. 잘 들을게요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "네, 가셔도 돼요. 주의 사항은 이 종이에 다 적혀 있어요. (종이만 건넨다)",
            reaction: "...이거 다 읽어야 해요?", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "네, 수납하시고 가시면 됩니다.",
            reaction: "주의할 건 없어요? 처음이라 잘 모르는데...", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "괜찮아요, 차 가지고 왔어요. 제가 운전해서 가면 돼요.",
        mood: "neutral",
        basis: "교재 56쪽 ② 주의 사항 중에 중요 부분을 집중해서 설명 [수면 내시경 당일 운전 금지 — 교사 검토]",
        choices: [
          { kind: "good", score: 25,
            text: "정수진 님, 이 부분은 꼭 기억해 주셔야 합니다. 수면 마취 약 때문에 오늘은 운전하시면 위험합니다. 보호자분께 연락드리거나 대중교통을 이용해 주시겠습니까?",
            reaction: "아, 그렇구나. 알려 주셔서 다행이에요. 남편한테 연락해 볼게요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "운전은 안 하시는 게 좋긴 한데요...",
            reaction: "조금 쉬었다 가면 괜찮겠죠?", reactionMood: "neutral" },
          { kind: "bad", score: -25,
            text: "네, 조심히 운전해서 가세요.",
            reaction: "(간호사가 달려와 운전하면 안 된다고 말린다) 왜 아무도 말을 안 해 줬어요?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "식사는 언제부터 해도 돼요?",
        mood: "neutral",
        basis: "교재 56쪽 ⑥ 궁금한 점은 이해하도록 자세히 설명, ⑦ 치료에 대한 궁금한 점은 간호사에게 문의 [식사 시작 시간 — 교사 검토]",
        choices: [
          { kind: "good", score: 15,
            text: "검사 내용에 따라 다를 수 있어서, 간호사 선생님께 바로 확인해 드리겠습니다. (확인 후) 1시간 뒤부터 물을 드시고, 식사는 죽처럼 부드러운 음식부터 드시면 된다고 합니다.",
            reaction: "직접 확인해 주시니 안심되네요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "보통 저녁부터 드시면 돼요.",
            reaction: "보통이요? 저도 그런 거예요?", reactionMood: "neutral" },
          { kind: "bad", score: -20,
            text: "그건 제 담당이 아니라서 잘 모르겠어요.",
            reaction: "그럼 누구한테 물어봐요?", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(설명을 다 듣고 가방을 챙긴다)",
        mood: "neutral",
        basis: "교재 56쪽 ③ 불편한 점이나 궁금한 점이 있었는지 문의해서 파악, 54쪽 ④ 진료 후에 환자의 의견을 받는다",
        choices: [
          { kind: "good", score: 15,
            text: "오늘 검사받으시면서 불편하셨던 점이나 더 궁금하신 점은 없으셨습니까?",
            reaction: "회복실이 조금 추웠는데, 다른 건 다 괜찮았어요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "다른 건 없으시죠?",
            reaction: "네... 뭐.", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "(아무것도 묻지 않고) 수납은 저쪽입니다.",
            reaction: "...네.", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "그럼 이제 가 볼게요.",
        mood: "neutral",
        basis: "교재 53쪽 가능하면 서면 자료 전달, 언제든지 상담할 수 있다는 것을 알림, 56쪽 ⑧ 이해했는지 확인, 61쪽 45도 감사 인사. ['아까 설명했잖아요' 표현은 교재 외(PRD)]",
        choices: [
          { kind: "good", score: 15,
            text: "말씀드린 주의 사항은 이 안내문에 표시해 두었습니다. 특히 오늘 운전하지 않기, 꼭 기억해 주세요. 이상이 있으시면 언제든 이 번호로 연락 주십시오. (45도로 인사하며) 감사합니다.",
            reaction: "꼼꼼하게 알려 주셔서 고마워요!", reactionMood: "veryhappy" },
          { kind: "soso", score: 5,
            text: "네, 안녕히 가세요. 궁금한 거 있으면 전화 주세요.",
            reaction: "네, 수고하세요.", reactionMood: "happy" },
          { kind: "bad", score: -20,
            text: "아까 다 설명했으니까 아시죠? 안녕히 가세요.",
            reaction: "...한 번 더 물어보면 안 되나요?", reactionMood: "upset" }
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // ⑤ 학습4 — 수납 창구의 불만 고객
  // ───────────────────────────────────────────────────────────
  {
    id: "s5",
    unit: "학습4 환자 배웅하기",
    title: "수납 창구의 불만 고객",
    difficulty: 3,
    patient: { name: "박동철", age: 63, emoji: "👴",
      faces: { angry: "images/faces/s5-angry.jpg", happy: "images/faces/s5-happy.jpg" } },
    place: "수납 창구",
    situation: "진료를 마친 환자가 진료비가 생각보다 많이 나왔다며 수납 창구에서 언성을 높입니다.",
    myRole: "수납 담당 병원 코디네이터",
    startSatisfaction: 25,
    scenes: [
      {
        patientLine: "아니, 진료 5분 받았는데 돈이 왜 이렇게 많이 나와요?!",
        mood: "angry",
        basis: "교재 56쪽 ④-1 불만 사항을 끝까지 들어준다(경청하기), 54쪽 3. 귀 기울여 주는 진심 어린 태도",
        choices: [
          { kind: "good", score: 15,
            text: "박동철 님, 많이 놀라셨겠습니다. 어떤 부분이 궁금하신지 말씀해 주시겠습니까?",
            reaction: "그래요, 차근차근 들어 볼게요. 검사비가 들어간 거예요?", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "검사비가 포함된 거예요. 영수증 보시면 나와요.",
            reaction: "영수증 볼 줄 몰라서 묻는 거예요?", reactionMood: "angry" },
          { kind: "bad", score: -15,
            text: "저희가 정한 게 아니라서요. 원래 그래요.",
            reaction: "뭐 이런 병원이 다 있어!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "검사한다는 말은 들었는데 이렇게 비싼 줄은 몰랐죠.",
        mood: "upset",
        basis: "교재 56쪽 ④-2 사실을 인정하고 마음을 담아서 진심으로 사과, 12쪽 변명은 단순하고 핵심적인 말만",
        choices: [
          { kind: "good", score: 15,
            text: "미리 자세히 안내해 드리지 못해 정말 죄송합니다. 지금 진료비 내역을 하나씩 설명해 드리겠습니다.",
            reaction: "그래요, 사과해 주니 좀 낫네요. 설명해 줘요.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "죄송합니다. 검사비가 원래 좀 비싸서요.",
            reaction: "원래 비싸면 미리 말을 해 줘야지.", reactionMood: "upset" },
          { kind: "bad", score: -15,
            text: "죄송합니다. 그래도 내셔야 해요.",
            reaction: "사과가 그게 다예요?", reactionMood: "angry" },
          { kind: "bad", score: -20,
            text: "(말없이 영수증을 내민다)",
            reaction: "사람 말을 듣는 거예요, 마는 거예요?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "그럼 이 검사비는 대체 뭐예요?",
        mood: "upset",
        basis: "교재 56쪽 ⑥ 궁금한 점은 이해하도록 자세히 설명, 43쪽 (7) 말로 설득하려 하지 말고 객관적인 자료로 응대, 23쪽 ④ 환자는 치료비 걱정을 한다",
        choices: [
          { kind: "good", score: 15,
            text: "네, 내역서를 보시면서 하나씩 말씀드리겠습니다. 이 항목은 오늘 받으신 혈액 검사 비용이고, 이 항목이 진찰료입니다. 더 궁금하신 부분이 있으십니까?",
            reaction: "음... 그렇게 나눠서 보니까 좀 알겠네.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "검사비는 검사하는 데 드는 비용이에요.",
            reaction: "그걸 누가 몰라요?", reactionMood: "upset" },
          { kind: "bad", score: -20,
            text: "그건 의사 선생님한테 물어보세요.",
            reaction: "돈 받는 건 여기서 하면서!", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "(목소리가 커지며) 그래도 미리 말을 해 줬어야지! 다들 이런 일 당해 봐야 알아!",
        mood: "angry",
        basis: "교재 55쪽 6. 불만 고객 4단계 응대 기법 (1) 장소를 바꾼다 — '제가 좀 더 편안한 곳으로 모시겠습니다.'",
        choices: [
          { kind: "good", score: 15,
            text: "박동철 님, 제가 좀 더 편안한 곳으로 모시겠습니다. 상담실에서 차근차근 말씀 나누시겠습니까?",
            reaction: "그래요, 그럽시다. 신경 써 줘서 고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "고객님, 목소리를 조금만 낮춰 주시겠습니까?",
            reaction: "내가 지금 목소리 크게 생겼어요?", reactionMood: "angry" },
          { kind: "bad", score: -25,
            text: "여기서 소리 지르시면 다른 분들께 피해가 됩니다!",
            reaction: "뭐라고요? 지금 나를 가르치는 거야?", reactionMood: "angry" }
        ]
      },
      {
        patientLine: "(상담실에 앉으며) 휴... 내가 너무 흥분했나 보네.",
        mood: "neutral",
        basis: "교재 55쪽 (2) 분위기를 바꾼다 — '제가 음료 한잔 준비해 오겠습니다', 56쪽 ⑤ 신속한 문제 해결과 대안 제시, 만족 여부 확인",
        choices: [
          { kind: "good", score: 15,
            text: "아닙니다. 충분히 당황하실 만했습니다. 제가 음료 한 잔 준비해 오겠습니다. (음료를 드리며) 앞으로는 검사 전에 예상 비용을 먼저 안내해 드리도록 하겠습니다. 오늘 설명은 충분하셨습니까?",
            reaction: "그래요, 그렇게만 해 주면 됐어요.", reactionMood: "happy" },
          { kind: "soso", score: 5,
            text: "네, 이해해 주셔서 감사합니다. 바로 수납 도와드릴까요?",
            reaction: "...그래요, 계산합시다.", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "네, 다음부터는 검사 전에 미리 물어보세요.",
            reaction: "결국 내 탓이라는 거네.", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "그럼 계산하고 갈게요.",
        mood: "happy",
        basis: "교재 61쪽 45도 인사(정중한 인사) — 감사의 표현을 전할 때, 사과할 때, 62쪽 표 4-1 '죄송합니다·감사합니다 45도'",
        choices: [
          { kind: "good", score: 15,
            text: "(45도로 정중히 인사하며) 오늘 불편을 드려 죄송했습니다. 이해해 주셔서 감사합니다.",
            reaction: "허허, 덕분에 기분 좋게 가네.", reactionMood: "veryhappy" },
          { kind: "soso", score: -5,
            text: "(고개만 살짝 숙이며) 감사합니다.",
            reaction: "...네.", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "(벌써 다음 사람을 보며) 네, 다음 분!",
            reaction: "끝까지 이러네.", reactionMood: "upset" }
        ]
      }
    ]
  },

  // ───────────────────────────────────────────────────────────
  // ⑥ 학습4 — 안녕히 가십시오
  // ───────────────────────────────────────────────────────────
  {
    id: "s6",
    unit: "학습4 환자 배웅하기",
    title: "안녕히 가십시오",
    difficulty: 1,
    patient: { name: "이순자", age: 72, emoji: "👵",
      faces: { angry: "images/faces/s6-angry.jpg", happy: "images/faces/s6-happy.jpg" } },
    place: "3층 외래 진료실 앞 → 엘리베이터 → 1층 현관",
    situation: "진료와 수납을 모두 마친 할머니가 귀가하려고 합니다. 걸음이 조금 느리십니다.",
    myRole: "외래 안내 담당 병원 코디네이터",
    startSatisfaction: 40,
    scenes: [
      {
        patientLine: "이제 다 끝났지요? 엘리베이터가 어디였더라...",
        mood: "neutral",
        basis: "교재 57쪽 고객 안내 기본자세 ① 행선지를 말해 준다 ② 왼쪽 또는 오른쪽에서 두세 걸음 앞서는 사선 보행, 58쪽 (2) 손바닥 전체를 펴서 방향 제시",
        choices: [
          { kind: "good", score: 15,
            text: "네, 이순자 님. 엘리베이터까지 제가 모셔다 드리겠습니다. 이쪽입니다. (손바닥을 펴서 방향을 가리키고 비스듬히 두세 걸음 앞서 걷는다)",
            reaction: "아이고, 고마워라.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "(손가락으로 가리키며) 저쪽 끝으로 가시면 돼요.",
            reaction: "저쪽... 어디라고?", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "(앉은 채 모니터를 보며) 복도 따라 쭉 가시면 있어요.",
            reaction: "...알았어요.", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(천천히 걸으며) 내가 걸음이 느려서 미안해요.",
        mood: "neutral",
        basis: "교재 58쪽 (1) 기본자세 ⑤ 5~6보 걸을 때마다 한 번씩 고객에게 시선을 주고 걸음을 유지, (2) 방향 제시 ⑥ 안내할 때의 행동은 너무 느리거나 빠르지 않게",
        choices: [
          { kind: "good", score: 15,
            text: "괜찮습니다. 천천히 오세요. (몇 걸음마다 돌아보며 할머니 걸음에 맞춘다)",
            reaction: "젊은 사람이 참 싹싹하네.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "네~ (앞만 보고 걷다가 가끔 멈춰 기다린다)",
            reaction: "(조금 서두르며 따라간다)", reactionMood: "neutral" },
          { kind: "bad", score: -20,
            text: "조금만 빨리 와 주시겠어요? 다음 환자분이 계셔서요.",
            reaction: "아이고, 내가 짐이구먼...", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(엘리베이터 문이 열린다)",
        mood: "neutral",
        basis: "교재 59쪽 (5) ① 엘리베이터를 탈 때에는 밖에서 열림 버튼을 누르고 환자가 먼저 타도록 한다, ⑤ 노인이 먼저 타고 내릴 수 있도록 배려. ※ 안에서 열림 버튼을 누르는 방법은 여러 명이 함께 탈 때 맞는 방법(59쪽 ②) — 이 장면은 한 분이라 ①이 정답",
        choices: [
          { kind: "good", score: 15,
            text: "(밖에서 열림 버튼을 누르고) 이순자 님, 먼저 타십시오.",
            reaction: "고마워요.", reactionMood: "happy" },
          { kind: "soso", score: 0,
            text: "(먼저 타서 안에서 열림 버튼을 누른다) 타세요.",
            reaction: "(조심조심 탄다)", reactionMood: "neutral" },
          { kind: "bad", score: -20,
            text: "(먼저 타서 층 버튼을 누르고) 빨리 타세요, 문 닫혀요!",
            reaction: "어이쿠, 놀래라!", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "벌써 1층이네.",
        mood: "happy",
        basis: "교재 59쪽 (5) ① 엘리베이터에서 내릴 때에도 환자가 먼저 내릴 수 있도록 열림 버튼을 눌러 준다, 57쪽 ④ 안내하는 곳을 미리 알려 준다",
        choices: [
          { kind: "good", score: 15,
            text: "(열림 버튼을 누르고) 먼저 내리십시오. 현관은 오른쪽입니다.",
            reaction: "끝까지 챙겨 주네.", reactionMood: "happy" },
          { kind: "soso", score: -5,
            text: "(먼저 내려서) 이쪽이에요.",
            reaction: "(서둘러 따라 내린다)", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "(먼저 내리고 뒤를 돌아보지 않는다)",
            reaction: "어이쿠, 문 닫히겠네!", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "오늘 친절하게 해 줘서 고마워요.",
        mood: "happy",
        basis: "교재 61쪽 45도 인사(정중한 인사) — 감사의 표현을 전할 때, 62쪽 표 4-1 '감사합니다 = 감사하는 마음 45도', 60쪽 15도 인사는 엘리베이터 안·복도 등 가벼운 인사",
        choices: [
          { kind: "good", score: 15,
            text: "(45도로 정중히 인사하며) 저희 병원을 찾아 주셔서 감사합니다. 조심히 들어가십시오.",
            reaction: "아이고, 이렇게까지. 고마워요.", reactionMood: "veryhappy" },
          { kind: "soso", score: 0,
            text: "(15도로 가볍게 고개를 숙이며) 네, 감사합니다.",
            reaction: "그래요.", reactionMood: "happy" },
          { kind: "bad", score: -15,
            text: "네~ 수고하세요.",
            reaction: "...수고하라고?", reactionMood: "upset" }
        ]
      },
      {
        patientLine: "(몇 걸음 가다가 뒤를 돌아본다)",
        mood: "happy",
        basis: "교재 61쪽 ③ 고객이 시야에서 사라질 때까지 성실히 응대, 63쪽 수행 tip 환자를 배웅할 때 중요한 것은 마지막까지 지키는 인사 매너",
        choices: [
          { kind: "good", score: 15,
            text: "(할머니가 보이지 않을 때까지 그 자리에서 미소로 지켜본다)",
            reaction: "(손을 흔들며) 또 올게요!", reactionMood: "veryhappy" },
          { kind: "soso", score: -5,
            text: "(잠깐 기다렸다가 돌아선다)",
            reaction: "(뒤돌아보니 직원이 벌써 가고 있다)", reactionMood: "neutral" },
          { kind: "bad", score: -15,
            text: "(인사가 끝나자마자 휴대폰을 보며 돌아선다)",
            reaction: "...바쁜가 보네.", reactionMood: "upset" }
        ]
      }
    ]
  }

];
