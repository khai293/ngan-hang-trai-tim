import { DialogueNode } from './types';

// ===================== STORY SCRIPT =====================
// Full dialogue tree covering 9 chapters + 5 endings

export const DIALOGUES: Record<string, DialogueNode> = {
  // ============ INTRO ============
  intro_1: {
    id: 'intro_1',
    speaker: 'narrator',
    text: 'Thành phố Neon晚 — nơi những ánh đèn không bao giờ tắt, và những bí mật không bao giờ ngủ.',
    next: 'intro_2',
  },
  intro_2: {
    id: 'intro_2',
    speaker: 'narrator',
    text: 'Đây là câu chuyện về một cô gái tên Hana — nhà báo tự do, hai mươi ba tuổi, sống một mình trong căn hộ nhỏ trên tầng sáu.',
    next: 'intro_3',
  },
  intro_3: {
    id: 'intro_3',
    speaker: 'narrator',
    text: 'Cô đang tìm kiếm một câu chuyện. Cô không biết — câu chuyện ấy đang tìm thấy cô.',
    next: 'intro_4',
  },
  intro_4: {
    id: 'intro_4',
    speaker: 'hana',
    expression: 'normal',
    text: '...Hm. Hôm nay mình nên bắt đầu từ đâu nhỉ?',
    effects: { setScene: 'map', setChapter: 1 },
  },

  // ============ MEET YUKI (Cafe) ============
  meet_yuki: {
    id: 'meet_yuki',
    speaker: 'narrator',
    text: 'Trong góc quán cà phê, một chàng trai áo khoác đen đang ngồi một mình. Ánh mắt anh hướng về phía Hana ngay khi cô bước vào.',
    next: 'meet_yuki_2',
  },
  meet_yuki_2: {
    id: 'meet_yuki_2',
    speaker: 'yuki',
    expression: 'normal',
    text: '...Cậu đến muộn. Mình đã đợi cậu ba mươi bảy phút rồi.',
    next: 'meet_yuki_3',
  },
  meet_yuki_3: {
    id: 'meet_yuki_3',
    speaker: 'hana',
    expression: 'confused',
    text: 'Hả? Nhưng... mình không hẹn với ai cả. Anh là ai?',
    next: 'meet_yuki_4',
  },
  meet_yuki_4: {
    id: 'meet_yuki_4',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Mình tên Yuki. Còn cậu — cậu là Hana, nhà báo tự do, viết cho tạp chí Đêm Neon, đúng không?',
    choices: [
      {
        text: 'Đúng vậy. Nhưng sao anh biết?',
        next: 'meet_yuki_5',
        effects: { trust: 5, mystery: 5 },
      },
      {
        text: 'Anh đang theo dõi mình à?',
        next: 'meet_yuki_5b',
        effects: { mystery: 10, heart: -2 },
      },
      {
        text: '(Im lặng ngồi xuống)',
        next: 'meet_yuki_5c',
        effects: { trust: 2 },
      },
    ],
  },
  meet_yuki_5: {
    id: 'meet_yuki_5',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Mình... đã theo dõi sự nghiệp của cậu một thời gian. Cậu viết rất giỏi. Đặc biệt là bài về vụ ngân hàng Seiran năm ngoái.',
    next: 'meet_yuki_6',
  },
  meet_yuki_5b: {
    id: 'meet_yuki_5b',
    speaker: 'yuki',
    expression: 'confused',
    text: 'Theo dõi thì không hẳn. Mình chỉ... quan sát. Có khác gì nhau không nhỉ?',
    next: 'meet_yuki_6',
  },
  meet_yuki_5c: {
    id: 'meet_yuki_5c',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Cậu im lặng cũng dễ thương phết. Mình là Yuki. Mình có một đề nghị cho cậu.',
    next: 'meet_yuki_6',
  },
  meet_yuki_6: {
    id: 'meet_yuki_6',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Mình có một vụ việc muốn nhờ cậu điều tra. Ngân hàng Meiyo — ngân hàng lớn nhất thành phố.',
    next: 'meet_yuki_7',
  },
  meet_yuki_7: {
    id: 'meet_yuki_7',
    speaker: 'hana',
    expression: 'worried',
    text: 'Ngân hàng Meiyo? Ngân hàng của gia đình Asakura? Anh muốn mình điều tra chuyện gì?',
    next: 'meet_yuki_8',
  },
  meet_yuki_8: {
    id: 'meet_yuki_8',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Mình tin rằng bên trong có một bí mật lớn. Một thứ gì đó... được giấu trong két sắt trung tâm. Mình cần cậu giúp mình đột nhập vào.',
    choices: [
      {
        text: 'Đột nhập? Anh đang nói về cướp ngân hàng à?',
        next: 'meet_yuki_9',
        effects: { mystery: 5 },
      },
      {
        text: 'Việc này nguy hiểm quá...',
        next: 'meet_yuki_9b',
        effects: { trust: 3 },
      },
      {
        text: 'Nghe thú vị. Mình đồng ý.',
        next: 'meet_yuki_9c',
        effects: { heart: 5, trust: 5 },
      },
    ],
  },
  meet_yuki_9: {
    id: 'meet_yuki_9',
    speaker: 'yuki',
    expression: 'shy',
    text: '"Cướp" thì hơi quá. Mình chỉ muốn lấy sự thật. Và mình sẽ lo mọi thứ — kế hoạch, thiết bị, đường đi. Cậu chỉ cần... đi cùng mình.',
    next: 'meet_yuki_10',
  },
  meet_yuki_9b: {
    id: 'meet_yuki_9b',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Mình hiểu. Nhưng đôi khi... sự thật đáng để đánh đổi. Mình hứa sẽ bảo vệ cậu.',
    effects: { heart: 5 },
    next: 'meet_yuki_10',
  },
  meet_yuki_9c: {
    id: 'meet_yuki_9c',
    speaker: 'yuki',
    expression: 'surprised',
    text: '...Cậu đồng ý nhanh thật. Mình... rất vui. Mình sẽ không làm cậu thất vọng.',
    next: 'meet_yuki_10',
  },
  meet_yuki_10: {
    id: 'meet_yuki_10',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Đây là số của mình. Hãy khám phá thành phố trước — tìm hiểu về ngân hàng. Khi cậu sẵn sàng, gặp mình ở sảnh ngân hàng vào đêm nay.',
    next: 'meet_yuki_11',
  },
  meet_yuki_11: {
    id: 'meet_yuki_11',
    speaker: 'narrator',
    text: 'Yuki đứng lên, để lại một tấm danh thiếp và một chiếc điện thoại cũ trên bàn. Anh bước ra khỏi quán, biến mất trong ánh nắng chiều.',
    effects: {
      setFlags: ['met_yuki', 'has_yuki_phone'],
      addItem: 'business_card',
      setScene: 'map',
      setChapter: 2,
      addMessage: {
        from: 'Yuki',
        text: 'Cậu đang đọc tin này à? Tốt — điện thoại đã hoạt động. Hẹn gặp tối nay. -Y',
        time: '17:42',
      },
    },
  },

  // ============ NPC DIALOGUES ============
  npc_stranger_1: {
    id: 'npc_stranger_1',
    speaker: 'stranger',
    text: 'Hôm nay thời tiết đẹp nhỉ. Cậu có nghe tin gì về ngân hàng Meiyo không? Nghe nói họ nâng cấp hệ thống bảo mật gấp ba lần.',
    next: 'npc_stranger_1b',
  },
  npc_stranger_1b: {
    id: 'npc_stranger_1b',
    speaker: 'narrator',
    text: 'Người đàn ông đi mất. Hana ghi chú lại: "Ngân hàng Meiyo nâng cấp bảo mật — tại sao lại ngay lúc này?"',
    effects: { mystery: 5, setScene: 'explore' },
  },

  npc_grandma: {
    id: 'npc_grandma',
    speaker: 'stranger',
    text: 'Cô gái ơi, mua một bó hoa hồng đi. Con trai bà — hồi nhỏ nó hay chơi ở công viên này. Bây giờ nó lớn rồi, quản lý một ngân hàng gì đó...',
    choices: [
      {
        text: 'Ngân hàng nào ạ?',
        next: 'npc_grandma_2',
        effects: { mystery: 5 },
      },
      {
        text: 'Con mua một bó ạ.',
        next: 'npc_grandma_buy',
        effects: { heart: 3, addItem: 'rose_bouquet' },
      },
    ],
  },
  npc_grandma_2: {
    id: 'npc_grandma_2',
    speaker: 'stranger',
    text: 'Ngân hàng Meiyo. Nó là người thừa kế, nhưng rất ít khi xuất hiện trước công chúng. Bà cũng lâu không gặp nó rồi...',
    next: 'npc_grandma_3',
  },
  npc_grandma_3: {
    id: 'npc_grandma_3',
    speaker: 'narrator',
    text: 'Bà cụ mỉm cười buồn. Hana ghi nhớ: người thừa kế ngân hàng Meiyo rất ít khi xuất hiện công khai. Tại sao?',
    effects: { mystery: 10, setScene: 'explore' },
  },
  npc_grandma_buy: {
    id: 'npc_grandma_buy',
    speaker: 'stranger',
    text: 'Cảm ơn con gái. Bó hoa này... cô giữ lấy. Có ai đó sẽ rất vui khi nhận được nó.',
    next: 'npc_grandma_buy_2',
  },
  npc_grandma_buy_2: {
    id: 'npc_grandma_buy_2',
    speaker: 'narrator',
    text: 'Bà cụ mỉm cười bí ẩn. Hana cầm bó hoa, cảm thấy ấm áp trong lòng.',
    effects: { setScene: 'explore', setFlags: ['bought_roses'] },
  },

  npc_barista: {
    id: 'npc_barista',
    speaker: 'mei',
    expression: 'happy',
    text: 'Chào Hana! Hôm nay uống gì? Latte như mọi khi?',
    choices: [
      {
        text: 'Vâng, latte. Mei này, cậu có biết chàng trai ngồi góc kia không?',
        next: 'npc_barista_2',
        effects: { mystery: 3 },
      },
      {
        text: 'Latte nhé. Cảm ơn Mei.',
        next: 'npc_barista_3',
        effects: { trust: 2 },
      },
    ],
  },
  npc_barista_2: {
    id: 'npc_barista_2',
    speaker: 'mei',
    expression: 'confused',
    text: 'Chàng trai góc kia? Anh ấy đến đây mỗi sáng, luôn ngồi một mình. Đặt trước một ly cà phê cho hai người nhưng chỉ uống một. Lạ lắm.',
    next: 'npc_barista_2b',
  },
  npc_barista_2b: {
    id: 'npc_barista_2b',
    speaker: 'narrator',
    text: 'Một ly cho hai người nhưng chỉ uống một? Hana ghi chú: Yuki đã biết cô sẽ đến.',
    effects: { mystery: 8, setScene: 'explore' },
  },
  npc_barista_3: {
    id: 'npc_barista_3',
    speaker: 'mei',
    expression: 'shy',
    text: 'Cậu biết không... có anh chàng đến đây mỗi sáng. Anh ấy luôn hỏi về cậu. "Cô gái hay ngồi cạnh cửa sổ hôm nay đến chưa?" — anh ấy nói thế.',
    next: 'npc_barista_3b',
  },
  npc_barista_3b: {
    id: 'npc_barista_3b',
    speaker: 'hana',
    expression: 'surprised',
    text: '(Hỏi về mình...? Anh ấy là ai?)',
    effects: { heart: 8, mystery: 3, setScene: 'explore' },
  },

  npc_kid: {
    id: 'npc_kid',
    speaker: 'stranger',
    text: 'Chị ơi! Chị có thấy chú chim màu xanh vừa bay ngang không? Chú ấy bay về phía ngân hàng to đùng kia. Cháu nghe nói có bảo mật mới — chú chim không bay qua được!',
    next: 'npc_kid_2',
  },
  npc_kid_2: {
    id: 'npc_kid_2',
    speaker: 'narrator',
    text: 'Bé cười tinh nghịch rồi chạy đi. Hana ngạc nhiên — sao một đứa trẻ cũng biết về việc ngân hàng nâng cấp bảo mật?',
    effects: { mystery: 7, setScene: 'explore' },
  },

  npc_officer: {
    id: 'npc_officer',
    speaker: 'stranger',
    text: 'Ga tàu今晚关闭 để bảo trì. Có thông báo từ ngân hàng Meiyo — họ chuyển một số hàng hóa đặc biệt qua đường tàu đêm nay. Xin lỗi cô, cô phải đi đường khác.',
    next: 'npc_officer_2',
  },
  npc_officer_2: {
    id: 'npc_officer_2',
    speaker: 'narrator',
    text: 'Hàng hóa đặc biệt từ ngân hàng? Lạ thật. Hana ghi chú: ngân hàng Meiyo có hoạt động bí mật đêm nay.',
    effects: { mystery: 8, setScene: 'explore', setFlags: ['heard_train_rumor'] },
  },

  mirror_self: {
    id: 'mirror_self',
    speaker: 'hana',
    expression: 'normal',
    text: '(Mình đây — Hana Mizuki, hai mươi ba tuổi. Nhà báo tự do. Mẹ mất năm mình mười tám. Ba mất sớm hơn. Mình sống một mình từ đó.)',
    next: 'mirror_self_2',
  },
  mirror_self_2: {
    id: 'mirror_self_2',
    speaker: 'hana',
    expression: 'worried',
    text: '(Yuki... anh ấy bí ẩn quá. Nhưng ánh mắt anh không giống người xấu. Mình nên cẩn thận.)',
    choices: [
      {
        text: '(Mình nên tin anh ấy)',
        next: 'mirror_self_3',
        effects: { heart: 5, trust: 5 },
      },
      {
        text: '(Mình nên điều tra thêm về anh ấy)',
        next: 'mirror_self_3b',
        effects: { mystery: 8 },
      },
    ],
  },
  mirror_self_3: {
    id: 'mirror_self_3',
    speaker: 'hana',
    expression: 'happy',
    text: '(Đôi khi, mình tin trực giác của mình. Yuki — mình sẽ cho anh ấy cơ hội.)',
    effects: { setScene: 'explore' },
  },
  mirror_self_3b: {
    id: 'mirror_self_3b',
    speaker: 'hana',
    expression: 'confused',
    text: '(Mình sẽ tìm hiểu thêm về Yuki. Nhưng trước mắt, mình nên chuẩn bị cho tối nay.)',
    effects: { setScene: 'explore' },
  },

  yuki_at_home: {
    id: 'yuki_at_home',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Cậu đến rồi. Mình đang chuẩn bị đồ đấy. Đây — bộ đồ đen, tai nghe, và một chiếc máy hack camera mini.',
    next: 'yuki_at_home_2',
  },
  yuki_at_home_2: {
    id: 'yuki_at_home_2',
    speaker: 'hana',
    expression: 'surprised',
    text: 'Anh chuẩn bị tất cả từ trước rồi? Như thể anh biết mình sẽ đồng ý...',
    next: 'yuki_at_home_3',
  },
  yuki_at_home_3: {
    id: 'yuki_at_home_3',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Mình... chỉ hy vọng. Cậu biết không, mình đã nghĩ về cuộc trò chuyện này nhiều lần. Suốt... khá lâu rồi.',
    choices: [
      {
        text: '"Khá lâu" là bao lâu?',
        next: 'yuki_at_home_4',
        effects: { mystery: 5 },
      },
      {
        text: '(Cười) Anh lãng mạn phết đấy',
        next: 'yuki_at_home_4b',
        effects: { heart: 10 },
      },
    ],
  },
  yuki_at_home_4: {
    id: 'yuki_at_home_4',
    speaker: 'yuki',
    expression: 'confused',
    text: 'Lâu hơn cậu tưởng. Nhiều hơn cậu tưởng. Nhưng... mình sẽ kể sau. Bây giờ chúng ta cần tập trung vào phi vụ.',
    next: 'yuki_at_home_5',
  },
  yuki_at_home_4b: {
    id: 'yuki_at_home_4b',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Lãng mạn à... có lẽ. Mình chỉ muốn làm đúng. Được rồi — chúng ta đi nhé?',
    effects: { heart: 3 },
    next: 'yuki_at_home_5',
  },
  yuki_at_home_5: {
    id: 'yuki_at_home_5',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Lộ trình: 1) Hack camera sảnh. 2) Vượt cửa tầng hầm. 3) Giải mã cửa hồ sơ. 4) Tránh bảo vệ. 5) Mở két. Mình sẽ dẫn đường qua tai nghe.',
    next: 'yuki_at_home_6',
  },
  yuki_at_home_6: {
    id: 'yuki_at_home_6',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Hana... nếu có chuyện gì xảy ra, cậu phải chạy trước. Mình sẽ ở lại. Hứa với mình nhé?',
    choices: [
      {
        text: 'Không. Mình sẽ không bỏ anh lại.',
        next: 'yuki_at_home_7',
        effects: { heart: 10, trust: 8 },
      },
      {
        text: 'Được, mình hứa.',
        next: 'yuki_at_home_7b',
        effects: { trust: 3 },
      },
    ],
  },
  yuki_at_home_7: {
    id: 'yuki_at_home_7',
    speaker: 'yuki',
    expression: 'surprised',
    text: '...Cậu thật cứng đầu. Được rồi — cùng nhau. Cùng nhau đến cuối.',
    effects: { setScene: 'map', setChapter: 3 },
  },
  yuki_at_home_7b: {
    id: 'yuki_at_home_7b',
    speaker: 'yuki',
    expression: 'sad',
    text: '...Ừ. Hứa nhé.',
    effects: { setScene: 'map', setChapter: 3 },
  },

  // ============ BANK LOBBY ============
  bank_lobby_entry: {
    id: 'bank_lobby_entry',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Đây rồi. Sảnh ngân hàng Meiyo. Camera góc trên cùng bên trái — cậu cần tiếp cận hộp điều khiển gần đó để hack.',
    next: 'bank_lobby_entry_2',
  },
  bank_lobby_entry_2: {
    id: 'bank_lobby_entry_2',
    speaker: 'hana',
    expression: 'worried',
    text: 'Nhưng bảo vệ đang đứng ngay giữa sảnh. Mình phải... làm sao?',
    next: 'bank_lobby_entry_3',
  },
  bank_lobby_entry_3: {
    id: 'bank_lobby_entry_3',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Anh ta sẽ rời đi trong... ba mươi giây nữa. Mình đã quan sát lịch tuần của anh ta suốt một tháng.',
    next: 'bank_lobby_entry_4',
  },
  bank_lobby_entry_4: {
    id: 'bank_lobby_entry_4',
    speaker: 'narrator',
    text: 'Đúng như Yuki nói, người bảo vệ vươn vai rồi bước vào phòng nghỉ. Hana lao tới hộp điều khiển.',
    effects: {
      setFlags: ['entered_bank'],
      setMinigame: 'camera_hack',
      setScene: 'minigame',
    },
  },

  npc_teller: {
    id: 'npc_teller',
    speaker: 'stranger',
    text: 'Xin lỗi cô, ngân hàng đã đóng cửa. Cô có thể quay lại vào ngày mai. Cảnh báo: hệ thống bảo mật đang được nâng cấp, có thể có tiếng động lạ.',
    next: 'npc_teller_2',
  },
  npc_teller_2: {
    id: 'npc_teller_2',
    speaker: 'narrator',
    text: 'Tiếng động lạ? Hana ghi nhớ — có thể có lối đi bí mật trong ngân hàng.',
    effects: { mystery: 5, setScene: 'explore' },
  },

  npc_guard_lobby: {
    id: 'npc_guard_lobby',
    speaker: 'guard',
    expression: 'normal',
    text: 'Cô! Đây là khu vực hạn chế. Cô không được ở đây ngoài giờ.',
    choices: [
      {
        text: 'Xin lỗi, mình đi nhầm đường.',
        next: 'npc_guard_lobby_2',
        effects: { trust: 2 },
      },
      {
        text: '(Quan sát kỹ bảo vệ)',
        next: 'npc_guard_lobby_2b',
        effects: { mystery: 8 },
      },
    ],
  },
  npc_guard_lobby_2: {
    id: 'npc_guard_lobby_2',
    speaker: 'guard',
    expression: 'normal',
    text: 'Lần sau cẩn thận. Đi đi.',
    effects: { setScene: 'explore' },
  },
  npc_guard_lobby_2b: {
    id: 'npc_guard_lobby_2b',
    speaker: 'narrator',
    text: 'Hana để ý — bảo vệ này không hề có súng. Huy hiệu cũng lạ, trông như bằng nhựa. Anh ta có thực sự là bảo vệ không?',
    effects: { mystery: 12, setFlags: ['noticed_fake_guard'], setScene: 'explore' },
  },

  // ============ CAMERA HACK SUCCESS / FAIL ============
  camera_hack_success: {
    id: 'camera_hack_success',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Tuyệt vời! Camera đã tắt. Cậu có... tài năng thật đấy. Mình rất ấn tượng.',
    choices: [
      {
        text: 'Anh khen mình quá rồi.',
        next: 'camera_hack_success_2',
        effects: { heart: 5, trust: 5 },
      },
      {
        text: 'Mình chỉ làm theo hướng dẫn của anh thôi.',
        next: 'camera_hack_success_2',
        effects: { trust: 8 },
      },
    ],
  },
  camera_hack_success_2: {
    id: 'camera_hack_success_2',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Bây giờ — cửa tầng hầm ở cuối hành lang bên phải. Mình gửi mã sơ đồ mạch điện qua điện thoại. Cậu cần giải mã để mở.',
    effects: {
      setLocation: 'bank_basement',
      setFlags: ['in_basement'],
      setScene: 'explore',
      setChapter: 4,
    },
  },

  camera_hack_failure: {
    id: 'camera_hack_failure',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Cậu ổn không? May mà mình có phương án dự phòng. Đứng yên, mình canh từ ngoài. Thử lại nhé — nhưng cẩn thận hơn.',
    effects: { setMinigame: 'camera_hack', setScene: 'minigame' },
  },

  // ============ BASEMENT ============
  stealth_intro: {
    id: 'stealth_intro',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Cẩn thận! Bảo vệ đang tuần tra. Cậu phải lén lút qua anh ta. Mình quan sát trên camera — sẽ dẫn đường.',
    next: 'stealth_intro_2',
  },
  stealth_intro_2: {
    id: 'stealth_intro_2',
    speaker: 'hana',
    expression: 'worried',
    text: '(Bảo vệ... anh ta đang đi rất chậm. Như thể cố tình để mình có thời gian...)',
    choices: [
      {
        text: 'Yuki, bảo vệ kỳ lạ lắm. Anh ta đi quá chậm.',
        next: 'stealth_intro_3',
        effects: { mystery: 10 },
      },
      {
        text: '(Im lặng và di chuyển)',
        next: 'stealth_intro_3b',
        effects: { trust: 3 },
      },
    ],
  },
  stealth_intro_3: {
    id: 'stealth_intro_3',
    speaker: 'yuki',
    expression: 'confused',
    text: '...Có lẽ anh ta mệt. Đừng nghĩ ngợi — hãy di chuyển nhanh. Mình đang lo cho cậu.',
    effects: {
      setMinigame: 'stealth',
      setScene: 'minigame',
    },
  },
  stealth_intro_3b: {
    id: 'stealth_intro_3b',
    speaker: 'narrator',
    text: 'Hana nín thở, di chuyển nhẹ nhàng dọc theo bức tường.',
    effects: {
      setMinigame: 'stealth',
      setScene: 'minigame',
    },
  },

  stealth_success: {
    id: 'stealth_success',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Cậu làm được rồi! Cậu rất dũng cảm. Mình... thực sự rất tự hào về cậu.',
    next: 'stealth_success_2',
  },
  stealth_success_2: {
    id: 'stealth_success_2',
    speaker: 'hana',
    expression: 'shy',
    text: '...Cảm ơn anh. Nhưng Yuki, mình có cảm giác bảo vệ... cố tình quay mặt đi. Anh ta nhìn thẳng mình rồi giả vờ không thấy.',
    choices: [
      {
        text: 'Có thể anh ta cũng có lý do riêng.',
        next: 'stealth_success_3',
        effects: { mystery: 8 },
      },
      {
        text: 'Mình không tin chuyện này. Có gì đó sai.',
        next: 'stealth_success_3b',
        effects: { mystery: 15, trust: -3 },
      },
    ],
  },
  stealth_success_3: {
    id: 'stealth_success_3',
    speaker: 'yuki',
    expression: 'confused',
    text: 'Cậu... cậu tinh ý thật. Nhưng bây giờ không phải lúc nghĩ ngợi. Vào khu hồ sơ — có một ổ khóa mã hóa cần cậu giải.',
    effects: {
      setLocation: 'bank_archive',
      setFlags: ['archive_done'],
      setScene: 'explore',
      setChapter: 5,
    },
  },
  stealth_success_3b: {
    id: 'stealth_success_3b',
    speaker: 'yuki',
    expression: 'worried',
    text: '...Hana. Mình hứa — sau đêm nay, mình sẽ giải thích tất cả. Chỉ cần... tin mình một chút nữa thôi. Được không?',
    choices: [
      {
        text: 'Được, mình tin anh.',
        next: 'stealth_success_3c',
        effects: { trust: 10, heart: 5 },
      },
    ],
  },
  stealth_success_3c: {
    id: 'stealth_success_3c',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Cảm ơn cậu. Cảm ơn Hana. Vào khu hồ sơ nhé — cửa mã hóa đang đợi.',
    effects: {
      setLocation: 'bank_archive',
      setFlags: ['archive_done'],
      setScene: 'explore',
      setChapter: 5,
    },
  },

  // ============ ARCHIVE ============
  archive_clue: {
    id: 'archive_clue',
    speaker: 'narrator',
    text: 'Hana mở một hồ sơ ngẫu nhiên. Tên cô ở trên cùng. "Mizuki Hana — nhà báo, ba Meiyo. Tình trạng: đang được theo dõi. Mục đich: bảo vệ."',
    next: 'archive_clue_2',
  },
  archive_clue_2: {
    id: 'archive_clue_2',
    speaker: 'hana',
    expression: 'surprised',
    text: 'Cái gì?! Hồ sơ về mình? "Bảo vệ" — bảo vệ cái gì? Ai đang bảo vệ mình?',
    next: 'archive_clue_3',
  },
  archive_clue_3: {
    id: 'archive_clue_3',
    speaker: 'yuki',
    expression: 'confused',
    text: 'Hana, mình nghe qua tai nghe. Cậu... cậu thấy gì? Cậu ổn không?',
    choices: [
      {
        text: 'Yuki. Có hồ sơ về mình ở đây. "Đang được bảo vệ." Anh biết gì về chuyện này?',
        next: 'archive_clue_4',
        effects: { mystery: 15, trust: -5 },
      },
      {
        text: 'Không có gì. Mình ổn.',
        next: 'archive_clue_4b',
        effects: { mystery: 8, trust: 3 },
      },
    ],
  },
  archive_clue_4: {
    id: 'archive_clue_4',
    speaker: 'yuki',
    expression: 'worried',
    text: '...Hana. Mình... mình sẽ giải thích. Nhưng bây giờ — hãy mở cửa mã hóa. Sau đó... mình sẽ kể tất cả. Mình hứa.',
    next: 'archive_clue_5',
  },
  archive_clue_4b: {
    id: 'archive_clue_4b',
    speaker: 'yuki',
    expression: 'worried',
    text: '...Được. Nếu cậu nói vậy. Mình gửi mã cửa mã hóa — đây là một sudoku biến đổi, cậu cần giải để mở.',
    effects: { setMinigame: 'code_break', setScene: 'minigame' },
  },
  archive_clue_5: {
    id: 'archive_clue_5',
    speaker: 'narrator',
    text: 'Hana do dự. Có gì đó Yuki đang không nói. Nhưng cô đã đi quá xa để dừng lại.',
    effects: { setMinigame: 'code_break', setScene: 'minigame' },
  },

  code_break_success: {
    id: 'code_break_success',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Cửa mở rồi! Hana, cậu là thiên tài. Cậu... cậu không biết mình đã chờ khoảnh khắc này bao lâu.',
    next: 'code_break_success_2',
  },
  code_break_success_2: {
    id: 'code_break_success_2',
    speaker: 'hana',
    expression: 'confused',
    text: 'Chờ khoảnh khắc nào? Yuki, anh nói kỳ lạ quá. Mình vào khu két rồi nhé.',
    effects: {
      setLocation: 'bank_vault',
      setScene: 'explore',
      setChapter: 6,
    },
  },

  // ============ VAULT ============
  vault_final: {
    id: 'vault_final',
    speaker: 'narrator',
    text: 'Cánh cửa két sắt khổng lồ đứng trước mặt Hana. Ổ khóa cơ học phức tạp — ba lớp, mỗi lớp cần timing hoàn hảo.',
    next: 'vault_final_2',
  },
  vault_final_2: {
    id: 'vault_final_2',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Đây rồi. Bước cuối cùng. Hana — mình muốn nói trước khi cậu mở cửa.',
    next: 'vault_final_3',
  },
  vault_final_3: {
    id: 'vault_final_3',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Cậu có thể ghét mình sau này. Nhưng mình muốn cậu biết — mọi thứ mình làm, là vì cậu. Từ đầu đến cuối.',
    choices: [
      {
        text: 'Yuki, anh làm mình sợ. Nhưng... mình sẽ mở cửa.',
        next: 'vault_final_4',
        effects: { mystery: 10 },
      },
      {
        text: 'Anh sẽ giải thích sau khi cửa mở. Hứa?',
        next: 'vault_final_4',
        effects: { trust: 5 },
      },
    ],
  },
  vault_final_4: {
    id: 'vault_final_4',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Mình hứa. Mở cửa nhé, Hana. Mình ở ngay đây — cạnh cậu, như mọi khi.',
    effects: {
      setMinigame: 'lockpick',
      setScene: 'minigame',
    },
  },

  lockpick_success: {
    id: 'lockpick_success',
    speaker: 'narrator',
    text: 'Cửa két mở ra từ từ. Bên trong... không phải tiền. Không phải vàng. Không phải giấy tờ ngân hàng.',
    next: 'lockpick_success_2',
  },
  lockpick_success_2: {
    id: 'lockpick_success_2',
    speaker: 'hana',
    expression: 'surprised',
    text: 'Cái... cái gì đây?',
    next: 'lockpick_success_3',
  },
  lockpick_success_3: {
    id: 'lockpick_success_3',
    speaker: 'narrator',
    text: 'Bên trong két: hàng chục bó hoa hồng đã sấy khô. Một bức ảnh Hana lúc còn nhỏ, cười tươi trong công viên. Những bức thư tay viết tay — tất cả đều là về cô. Một con gấu bông cũ. Một cuốn nhật ký.',
    next: 'lockpick_success_4',
  },
  lockpick_success_4: {
    id: 'lockpick_success_4',
    speaker: 'hana',
    expression: 'confused',
    text: 'Đây... đây là mình à? Sao... sao những thứ này lại ở đây? Yuki? YUKI?!',
    effects: {
      setScene: 'explore',
      setFlags: ['vault_opened'],
      setChapter: 7,
    },
  },

  // ============ TWIST REVEAL ============
  twist_reveal: {
    id: 'twist_reveal',
    speaker: 'narrator',
    text: 'Bóng dáng quen thuộc xuất hiện từ hành lang. Yuki bước vào, không còn áo khoác đen. Anh mặc vest trắng, phong thái hoàn toàn khác.',
    next: 'twist_reveal_2',
  },
  twist_reveal_2: {
    id: 'twist_reveal_2',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Hana. Mình... đây là mình. Thật sự. Không còn bí mật nào nữa.',
    next: 'twist_reveal_3',
  },
  twist_reveal_3: {
    id: 'twist_reveal_3',
    speaker: 'hana',
    expression: 'surprised',
    text: 'Yuki? Vest trắng... anh... anh là ai thật?',
    next: 'twist_reveal_4',
  },
  twist_reveal_4: {
    id: 'twist_reveal_4',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Mình tên thật Asakura Yuki. Người thừa kế ngân hàng Meiyo. Toàn bộ hệ thống bảo mật — mình thiết kế. Tầng hầm, camera, mã hóa — tất cả là của mình.',
    next: 'twist_reveal_5',
  },
  twist_reveal_5: {
    id: 'twist_reveal_5',
    speaker: 'hana',
    expression: 'surprised',
    text: 'Anh... anh là chủ ngân hàng? Vậy thì... vụ cướp này...',
    next: 'twist_reveal_6',
  },
  twist_reveal_6: {
    id: 'twist_reveal_6',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Không có vụ cướp nào cả. Bảo vệ là người của mình — họ quay mặt đi. Camera "hỏng" vì mình tắt. Mật mã do mình đặt trước. Tất cả — mọi thứ — để dẫn cậu đến đây.',
    next: 'twist_reveal_7',
  },
  twist_reveal_7: {
    id: 'twist_reveal_7',
    speaker: 'yuki',
    expression: 'sad',
    text: 'Bên trong két — là mười năm ký ức của mình về cậu. Mình biết cậu từ hồi cậu mười ba tuổi, ở công viên hoa hồng. Cậu đã nhặt con gấu bông mình đánh rơi và đưa lại cho mình. Cậu cười.',
    next: 'twist_reveal_8',
  },
  twist_reveal_8: {
    id: 'twist_reveal_8',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Từ đó, mình quan sát cậu từ xa. Mình mua căn hộ đối diện. Mình thuê Mei làm bạn cậu. Mình viết bài cho tạp chí của cậu dưới bút danh. Mình... yêu cậu, Hana. Suốt mười năm.',
    next: 'twist_reveal_9',
  },
  twist_reveal_9: {
    id: 'twist_reveal_9',
    speaker: 'hana',
    expression: 'confused',
    text: 'Mười năm... Anh đã yêu mình mười năm? Và... và tất cả chỉ là để cho mình thấy cái này?',
    effects: { setScene: 'dialogue' },
    next: 'twist_choice',
  },

  twist_choice: {
    id: 'twist_choice',
    speaker: 'yuki',
    expression: 'worried',
    text: 'Mình biết mình sai. Mình biết cách này kỳ lạ. Nhưng mình không biết cách nào khác. Mình muốn cậu thấy — không phải mình nói, mà là cậu tự quyết định. Két sắt này... là trái tim mình. Mình đã mở nó cho cậu.',
    choices: [
      {
        text: '(Ôm Yuki) Mình... mình cũng yêu anh. Từ lúc nào không biết.',
        next: 'ending_true',
        requires: 'high_heart',
        effects: { goToEnding: 'true' },
      },
      {
        text: 'Anh là kẻ ngốc. Nhưng... mình muốn hiểu anh hơn.',
        next: 'ending_friend',
        effects: { goToEnding: 'friend' },
      },
      {
        text: 'Mình đã biết từ lâu. Mei đã kể cho mình nghe.',
        next: 'ending_secret',
        requires: 'high_mystery',
        effects: { goToEnding: 'secret' },
      },
      {
        text: 'Gọi cảnh sát! Đây là bắt cóc cảm xúc!',
        next: 'ending_comedy',
        effects: { goToEnding: 'comedy' },
      },
      {
        text: '(Im lặng rời đi)',
        next: 'ending_bad',
        requires: 'low_trust',
        effects: { goToEnding: 'bad' },
      },
    ],
  },

  // ============ ENDINGS ============
  ending_true: {
    id: 'ending_true',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Hana... Cậu... cậu thật sự...? Mình... mình không mơ chứ?',
    next: 'ending_true_2',
  },
  ending_true_2: {
    id: 'ending_true_2',
    speaker: 'hana',
    expression: 'happy',
    text: 'Không mơ đâu, ngốc ạ. Mình cũng đã cảm thấy gì đó từ lần đầu gặp anh ở quán cà phê. Mình chỉ không dám tin. Bây giờ... mình tin.',
    next: 'ending_true_3',
  },
  ending_true_3: {
    id: 'ending_true_3',
    speaker: 'narrator',
    text: 'Hai người ôm nhau giữa căn phòng két sắt. Hoa hồng rơi xuống từ những kệ trên cao. Yuki khóc — lần đầu tiên sau mười năm. Hana lau nước mắt cho anh.',
    next: 'ending_true_4',
  },
  ending_true_4: {
    id: 'ending_true_4',
    speaker: 'yuki',
    expression: 'shy',
    text: 'Từ nay... mình sẽ không còn giấu cậu điều gì. Mình sẽ chính thức xuất hiện cạnh cậu. Mình sẽ cho cả thế giới biết — Hana là người mình yêu.',
    next: 'ending_true_5',
  },
  ending_true_5: {
    id: 'ending_true_5',
    speaker: 'narrator',
    text: 'TRUE ENDING — Vụ Cướp Trái Tim thành công. Không có tiền bị mất. Nhưng có một trái tim bị đánh cắp — và một trái tim được trả lại.',
    effects: { setScene: 'ending' },
  },

  ending_friend: {
    id: 'ending_friend',
    speaker: 'yuki',
    expression: 'sad',
    text: '...Mình hiểu. Mình đã ép cậu quá. Mình xin lỗi, Hana.',
    next: 'ending_friend_2',
  },
  ending_friend_2: {
    id: 'ending_friend_2',
    speaker: 'hana',
    expression: 'happy',
    text: 'Đừng xin lỗi. Mình không giận. Mình chỉ... cần thời gian. Nhưng mình muốn hiểu anh. Mình muốn là bạn anh. Được không?',
    next: 'ending_friend_3',
  },
  ending_friend_3: {
    id: 'ending_friend_3',
    speaker: 'yuki',
    expression: 'happy',
    text: 'Bạn... Được. Mình sẽ lấy cái bạn ấy. Bất cứ gì cậu cho phép, mình đều nhận.',
    next: 'ending_friend_4',
  },
  ending_friend_4: {
    id: 'ending_friend_4',
    speaker: 'narrator',
    text: 'FRIEND ENDING — Họ bắt đầu lại. Lần này, không bí mật, không vở kịch. Chỉ hai con người thật, học cách hiểu nhau. Có thể một ngày, tình bạn ấy sẽ thành tình yêu. Có thể không. Nhưng họ có thời gian.',
    effects: { setScene: 'ending' },
  },

  ending_secret: {
    id: 'ending_secret',
    speaker: 'yuki',
    expression: 'surprised',
    text: 'Cậu... cậu biết? Mei kể với cậu? Khi nào?',
    next: 'ending_secret_2',
  },
  ending_secret_2: {
    id: 'ending_secret_2',
    speaker: 'hana',
    expression: 'happy',
    text: 'Ba tuần trước. Cô ấy say rượu và kể hết. Mình đã biết từ đầu — về anh, về kế hoạch, về "vụ cướp".',
    next: 'ending_secret_3',
  },
  ending_secret_3: {
    id: 'ending_secret_3',
    speaker: 'yuki',
    expression: 'confused',
    text: 'Vậy... tại sao cậu vẫn đến? Cậu vẫn chơi cùng mình?',
    next: 'ending_secret_4',
  },
  ending_secret_4: {
    id: 'ending_secret_4',
    speaker: 'hana',
    expression: 'shy',
    text: 'Vì mình muốn xem anh sẽ đi xa đến đâu để chứng minh tình cảm. Mình muốn biết — anh có thật sự yêu mình không. Và... mình đã thấy. Mình tin anh rồi, Yuki.',
    next: 'ending_secret_5',
  },
  ending_secret_5: {
    id: 'ending_secret_5',
    speaker: 'narrator',
    text: 'SECRET ENDING — Hana đã biết sự thật từ đầu, nhưng cô chọn chơi cùng Yuki — để chứng kiến tận mắt tình yêu của anh. Đôi khi, cách tốt nhất để tin — là cho người khác cơ hội chứng minh.',
    effects: { setScene: 'ending' },
  },

  ending_comedy: {
    id: 'ending_comedy',
    speaker: 'hana',
    expression: 'worried',
    text: 'ĐỪNG ĐỘNG! MÌNH ĐÃ GỌI CẢNH SÁT! ANH LÀ KẺ BẮT CÓC CẢM XÚC!',
    next: 'ending_comedy_2',
  },
  ending_comedy_2: {
    id: 'ending_comedy_2',
    speaker: 'yuki',
    expression: 'surprised',
    text: 'Hana! Hana khoan! Cậu... cậu thật sự tin là cướp ngân hàng à?! Mình vừa giải thích mà!',
    next: 'ending_comedy_3',
  },
  ending_comedy_3: {
    id: 'ending_comedy_3',
    speaker: 'hana',
    expression: 'confused',
    text: 'Cái gì? Anh... anh không cướp? Thế rốt cuộc anh là ai?!',
    next: 'ending_comedy_4',
  },
  ending_comedy_4: {
    id: 'ending_comedy_4',
    speaker: 'yuki',
    expression: 'sad',
    text: 'Mình vừa nói xong mà! Mình là chủ ngân hàng! Đây là kế hoạch tỏ tình! Trời ơi, mình đã làm hỏng mất rồi!',
    next: 'ending_comedy_5',
  },
  ending_comedy_5: {
    id: 'ending_comedy_5',
    speaker: 'narrator',
    text: 'COMEDY ENDING — Cảnh sát đến và bắt Yuki đi — dù anh liên tục giải thích. Hana sau đó xem camera và nhận ra anh nói thật. Cô phải chạy đến đồn cảnh sát để bảo lãnh anh ra. Cuộc hẹn hò đầu tiên của họ — tại đồn cảnh sát.',
    effects: { setScene: 'ending' },
  },

  ending_bad: {
    id: 'ending_bad',
    speaker: 'yuki',
    expression: 'sad',
    text: 'Hana...? Cậu... cậu đi à?',
    next: 'ending_bad_2',
  },
  ending_bad_2: {
    id: 'ending_bad_2',
    speaker: 'hana',
    expression: 'worried',
    text: 'Mình không biết anh. Mình không tin anh. Mình... không thể ở đây.',
    next: 'ending_bad_3',
  },
  ending_bad_3: {
    id: 'ending_bad_3',
    speaker: 'yuki',
    expression: 'sad',
    text: 'Mình... mình hiểu. Mình đã ép cậu. Mình đã nói dối quá nhiều. Mình... xin lỗi. Mình sẽ không làm phiền cậu nữa.',
    next: 'ending_bad_4',
  },
  ending_bad_4: {
    id: 'ending_bad_4',
    speaker: 'narrator',
    text: 'BAD ENDING — Hana rời đi. Yuki đứng một mình trong căn phòng két sắt, giữa những bó hoa hồng đã sấy khô và những bức thư không bao giờ được đọc. Có những tình yêu — đến quá muộn, nói quá ít, và mất đi mãi mãi.',
    effects: { setScene: 'ending' },
  },

  // ============ ENTRY POINTS ============
  bank_lobby_start: {
    id: 'bank_lobby_start',
    speaker: 'yuki',
    expression: 'normal',
    text: 'Cậu đến rồi. Mình đang đợi. Đến hộp điều khiển gần camera — bắt đầu nhé.',
    effects: {
      setLocation: 'bank_lobby',
      setScene: 'explore',
      setFlags: ['at_bank'],
    },
  },
};

// Helper to compute ending based on stats if no specific choice was made
export function autoSelectEnding(trust: number, heart: number, mystery: number): string {
  if (heart >= 50 && trust >= 50) return 'ending_true';
  if (mystery >= 60) return 'ending_secret';
  if (trust < 30) return 'ending_bad';
  return 'ending_friend';
}
