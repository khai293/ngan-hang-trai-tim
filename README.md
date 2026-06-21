# 🎮 NGÂN HÀNG TRÁI TIM

> **Bank of Love** — Một vụ cướp. Một bí mật. Một tình yêu chờ đợi suốt mười năm.

Visual Novel · Adventure RPG · Romance Mystery · Puzzle · Multiple Endings

---

## 📖 Giới thiệu

Bạn vào vai **Hana** — nhà báo tự do hai mươi ba tuổi, sống một mình tại thành phố Neon晚. Một ngày nọ, cô gặp **Yuki** — chàng trai bí ẩn tại quán cà phê Lulla. Anh đề nghị cô tham gia một phi vụ: đột nhập vào ngân hàng Meiyo, vượt bảo mật, mở két sắt trung tâm.

Trong quá trình thực hiện, Hana bắt đầu nhận ra nhiều điều bất thường: camera luôn hỏng đúng lúc, bảo vệ luôn rời vị trí, mật mã đều được biết trước... **Không hề có ai thực sự truy đuổi họ.**

Khi két sắt mở ra — không có tiền. Bên trong là hoa hồng, ảnh của Hana, những bức thư tay...

> *"Ngân hàng này là của anh. Hệ thống bảo mật do anh thiết kế. Đây là một hành trình được tạo ra để dẫn cô đến kho báu thực sự — tình cảm anh đã cất giữ suốt nhiều năm."*

**Đó chưa bao giờ là một vụ cướp tiền. Đó là một vụ cướp trái tim.**

---

## ✨ Tính năng

### 🎬 Cốt truyện
- **9 chương** với twist cuối bất ngờ
- **5 endings** khác nhau dựa trên lựa chọn người chơi:
  - 💗 **TRUE ENDING** — Chấp nhận tình cảm
  - 🤝 **FRIEND ENDING** — Trở thành bạn thân
  - ✨ **SECRET ENDING** — Phát hiện sự thật từ sớm
  - 😂 **COMEDY ENDING** — Gọi cảnh sát ngay trước màn tỏ tình
  - 💔 **BAD ENDING** — Không đủ độ tin tưởng

### 🎮 Gameplay
- **Top-down exploration** (giống Pokémon / Stardew Valley)
- **Visual Novel mode** với chân dung nhân vật anime + 6 biểu cảm
- **Di chuyển 8 hướng** (WASD / mũi tên)
- **Tương tác NPC** (click hoặc phím E)
- **Hệ thống 3 meters**: Trust (Tin tưởng), Heart (Tình cảm), Mystery (Nghi ngờ)

### 🧩 5 Minigames
1. **⚡ Hack Camera** — Nối dây điện xoay ô để vô hiệu hóa camera
2. **🥷 Trốn Bảo Vệ** — Lén lút tránh tầm nhìn của bảo vệ
3. **🔐 Giải Mã Cửa** — Sudoku 4×4 với ký hiệu
4. **🔓 Mở Két Sắt** — Timing game 3 lớp
5. **🔍 Thu Thập Manh Mối** — Tìm vật phẩm ẩn và kết nối suy luận

### 📱 Tính năng phụ
- **Điện thoại thông minh**: tin nhắn, nhật ký, ảnh chụp, ký ức
- **Inventory**: thu thập vật phẩm
- **Photo mode**: chụp ảnh tại các địa điểm
- **Memory unlock**: mở khóa ký ức từ quá khứ
- **Save tự động** qua localStorage

### 🎵 Âm thanh
- 5 nhạc nền động (romantic / mystery / stealth / sad / happy)
- 7 hiệu ứng âm thanh (click / beep / success / fail / step / unlock / heart)
- Sử dụng **Web Audio API** — không cần file âm thanh ngoài

### 🗺️ 10 Địa điểm
1. Khu Trung Tâm thành phố
2. Quán Cà Phê Lulla
3. Công Viên Hoa Hồng
4. Ga Tàu Điện
5. Căn Hộ Hana
6. Căn Hộ Yuki
7. Trụ Sở Ngân Hàng
8. Tầng Hầm Bí Mật
9. Khu Lưu Trữ Hồ Sơ
10. Két Sắt Trung Tâm

---

## 🎨 Thiết kế nhân vật

### Hana (Hana Mizuki)
- Nữ chính, 23 tuổi, nhà báo tự do
- Tóc hồng, mắt amber, trang phục tím
- 6 biểu cảm: vui / ngại ngùng / bối rối / lo lắng / buồn / ngạc nhiên

### Yuki (Asakura Yuki)
- Nam chính, người thừa kế ngân hàng Meiyo
- Tóc đen, mắt xanh dương, áo khoác tối màu
- Cùng 6 biểu cảm đa dạng

### Mei
- Bạn của Hana, barista tại quán cà phê Lulla
- Tóc cam ngắn, mắt xanh lá

---

## 🛠️ Công nghệ

| Layer | Tech |
|-------|------|
| Framework | **Next.js 16** (App Router) |
| Language | **TypeScript 5** |
| Styling | **Tailwind CSS 4** |
| State Management | **Zustand** (có persist middleware) |
| Audio | **Web Audio API** (tạo nhạc + SFX inline) |
| UI Components | **shadcn/ui** + custom |
| Icons | **Lucide React** |
| Animations | **Framer Motion** + CSS keyframes |

---

## 🚀 Cài đặt & Chạy

### Yêu cầu
- Node.js 18+
- Bun (khuyến nghị) hoặc npm/yarn

### Bước 1: Clone repo
```bash
git clone https://github.com/<username>/ngan-hang-trai-tim.git
cd ngan-hang-trai-tim
```

### Bước 2: Cài dependencies
```bash
bun install
# hoặc
npm install
```

### Bước 3: Chạy dev server
```bash
bun run dev
# hoặc
npm run dev
```

Mở http://localhost:3000 để chơi!

### Bước 4: Build production (tùy chọn)
```bash
bun run build
bun run start
```

---

## 🎯 Cách chơi

### Controls
| Phím | Chức năng |
|------|-----------|
| `W` `A` `S` `D` hoặc Mũi tên | Di chuyển nhân vật |
| `E` hoặc `Enter` | Tương tác với NPC |
| `P` | Mở điện thoại |
| Click | Tương tác / advance dialogue / chọn lựa chọn |
| Click dialogue box | Bỏ qua typewriter effect |

### Mẹo chơi
- **Khám phá mọi nơi** — mỗi địa điểm có NPC và bí mật riêng
- **Quan sát kỹ** — Mystery meter tăng khi phát hiện chi tiết bất thường
- **Lựa chọn cẩn thận** — mỗi choice ảnh hưởng Trust/Heart/Mystery
- **Chụp ảnh** — mỗi địa điểm có 1 ảnh để thu thập
- **Chơi nhiều lần** — 5 endings cần nhiều lượt chơi để unlock hết

---

## 📁 Cấu trúc project

```
src/
├── app/
│   ├── page.tsx              # Scene router chính
│   ├── layout.tsx
│   └── globals.css           # Animations + styling
├── components/
│   └── game/
│       ├── TitleScreen.tsx
│       ├── IntroScreen.tsx
│       ├── MapView.tsx
│       ├── ExploreView.tsx
│       ├── DialogueView.tsx
│       ├── CharacterPortrait.tsx   # SVG anime portraits
│       ├── HUD.tsx                  # 3 meters + settings
│       ├── PhoneUI.tsx              # Tin nhắn/nhật ký/ảnh/ký ức
│       ├── EndingScreen.tsx
│       ├── MinigameRouter.tsx
│       └── minigames/
│           ├── CameraHack.tsx       # Nối dây
│           ├── CodeBreak.tsx        # Sudoku 4×4
│           ├── Lockpick.tsx         # Timing 3 lớp
│           ├── Stealth.tsx          # Trốn bảo vệ
│           └── ClueCollection.tsx   # Tìm manh mối
└── lib/
    └── game/
        ├── types.ts          # TypeScript interfaces
        ├── store.ts          # Zustand store + persist
        ├── story.ts          # Toàn bộ dialogue tree
        ├── locations.ts      # 10 địa điểm + NPCs
        └── audio.ts          # Web Audio API manager
```

---

## 💡 Triết lý thiết kế

Game được thiết kế để **lừa người chơi ở chương đầu** — bạn thực sự tin mình đang cướp ngân hàng. Từng chi tiết nhỏ (camera "hỏng", bảo vệ "rời vị trí", mật mã "được biết trước") đều là gợi ý.

Khi twist cuối mở ra, người chơi nhận ra: **chưa bao giờ có vụ cướp nào cả** — đó là một màn tỏ tình đã được chuẩn bị suốt 10 năm. Két sắt không chứa tiền, mà chứa **trái tim** của Yuki.

---

## 📜 License

MIT License — tự do sử dụng, chỉnh sửa, phân phối.

## 🙏 Cảm ơn

Cảm ơn bạn đã chơi **NGÂN HÀNG TRÁI TIM** ✨

> *"Có những vụ cướp không lấy đi — mà trao trả."*

---

**Đề xuất**: Tai nghe · Màn hình rộng · Tâm trạng lãng mạn 🎧
