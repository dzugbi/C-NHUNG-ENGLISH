// BAI HOC theo dung thu tu, tu vung, mau cau, am cua sach Family and Friends 1.
// Nguon: trang muc luc (Scope and sequence) cua sach + phieu phu huynh tung bai cua Oxford (faf2e_level1_unit1..15.pdf).
// Tranh, truyen, bai hat, audio cua sach KHONG duoc chep vao day (ban quyen).
// Moi tu: [tieng Anh, nghia, hinh, mau cau, nghia mau cau, hinh rieng cho mau cau (neu can)]
// Hinh: emoji, hoac "#ten" trong hinh.js

// Ghep mau cau cho gon: w = danh sach [en, vi, hinh], f(en, vi, hinh) tra ve [cau, nghia, hinh?]
const make = (w, f) => w.map(x => [...x.slice(0, 3), ...f(...x)]);
const an = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;

const UNITS = [
  { id: 'hello', no: 'Mở đầu', title: 'Hello!', name: 'Chào hỏi', page: 4, cover: '#say:👋', acts: ['cards', 'book', 'speak'], words: [
    ['Hello!', 'Xin chào!', '#say:👋', 'Hello!', 'Xin chào!'],
    ["What's your name?", 'Bạn tên là gì?', '#say:❓', "What's your name? My name's Anna.", 'Bạn tên là gì? Mình tên là Anna.'],
    ['How old are you?', 'Bạn mấy tuổi?', '#say:🎂', "How old are you? I'm six.", 'Bạn mấy tuổi? Mình sáu tuổi.'],
    ['How are you?', 'Bạn có khoẻ không?', '#say:🙂', "How are you? I'm fine, thank you.", 'Bạn có khoẻ không? Mình khoẻ, cảm ơn bạn.'],
    ["I'm fine, thank you.", 'Mình khoẻ, cảm ơn bạn.', '#say:👍', "I'm fine, thank you.", 'Mình khoẻ, cảm ơn bạn.'],
    ['Goodbye!', 'Tạm biệt!', '#say:🚌', 'Goodbye!', 'Tạm biệt!'],
  ] },
  { id: 'so1', no: 'Mở đầu', title: 'Numbers 1 to 10', name: 'Số 1 đến 10', page: 4, cover: '#num:123', words: make([
    ['one', 'số một', '#num:1'], ['two', 'số hai', '#num:2'], ['three', 'số ba', '#num:3'], ['four', 'số bốn', '#num:4'], ['five', 'số năm', '#num:5'],
    ['six', 'số sáu', '#num:6'], ['seven', 'số bảy', '#num:7'], ['eight', 'số tám', '#num:8'], ['nine', 'số chín', '#num:9'], ['ten', 'số mười', '#num:10'],
  ], (e, v) => [`How old are you? I'm ${e}.`, `Bạn mấy tuổi? Mình ${v.slice(3)} tuổi.`]) },
  { id: 'ngay', no: 'Mở đầu', title: 'Days of the week', name: 'Ngày trong tuần', page: 4, cover: '#day:T2', words: make([
    ['Monday', 'thứ Hai', '#day:T2'], ['Tuesday', 'thứ Ba', '#day:T3'], ['Wednesday', 'thứ Tư', '#day:T4'], ['Thursday', 'thứ Năm', '#day:T5'],
    ['Friday', 'thứ Sáu', '#day:T6'], ['Saturday', 'thứ Bảy', '#day:T7'], ['Sunday', 'Chủ nhật', '#day:CN'],
  ], (e, v) => [`It's ${e}.`, `Hôm nay là ${v}.`]) },
  { id: 'mau', no: 'Mở đầu', title: 'Colours', name: 'Màu cầu vồng', page: 4, cover: '🌈', words: make([
    ['red', 'màu đỏ', '#colour:f0444f'], ['orange', 'màu cam', '#colour:ff8a1f'], ['yellow', 'màu vàng', '#colour:ffd02e'], ['green', 'màu xanh lá', '#colour:35b06a'],
    ['blue', 'màu xanh dương', '#colour:3f8ef0'], ['purple', 'màu tím', '#colour:8a4fd0'], ['pink', 'màu hồng', '#colour:ff8fbf'],
  ], (e, v) => [`It's ${e}.`, `Nó ${v}.`]) },

  { id: 'u1', no: 1, title: "What's this?", name: 'Đồ dùng học tập', page: 8, cover: '🎒', letters: 'abcd', words: make([
    ['pen', 'bút mực', '🖊️'], ['rubber', 'cục tẩy', '#rubber'], ['pencil', 'bút chì', '✏️'], ['ruler', 'cái thước', '📏'], ['book', 'quyển sách', '📕'],
    ['bag', 'cái cặp', '🎒'], ['folder', 'bìa đựng giấy', '📁'], ['door', 'cửa ra vào', '🚪'], ['window', 'cửa sổ', '#window'], ['bookcase', 'tủ sách', '#bookcase'],
  ], (e, v) => [`What's this? It's ${an(e)}.`, `Đây là cái gì? Đó là ${v}.`]) },
  { id: 'u2', no: 2, title: 'Playtime!', name: 'Đồ chơi', page: 14, cover: '🧸', letters: 'efgh', words: make([
    ['doll', 'búp bê', '#doll'], ['ball', 'quả bóng', '⚽'], ['teddy', 'gấu bông', '🧸'], ['puzzle', 'tranh ghép hình', '🧩'], ['car', 'ô tô', '🚗'],
    ['kite', 'cái diều', '🪁'], ['bike', 'xe đạp', '🚲'], ['train', 'tàu hoả', '🚂'], ['game', 'trò chơi', '🎲'], ['scooter', 'xe trượt', '🛴'],
  ], (e, v) => [`Is this your ${e}? Yes, it is.`, `Đây là ${v} của bạn à? Đúng rồi.`]) },
  { id: 'u3', no: 3, title: 'This is my nose!', name: 'Cơ thể của bé', page: 20, cover: '👂', letters: 'ijkl', words: make([
    ['arms', 'hai cánh tay', '#arms'], ['nose', 'mũi', '👃'], ['face', 'khuôn mặt', '#face'], ['legs', 'hai chân', '#legs'], ['ears', 'hai tai', '#ears'],
    ['fingers', 'các ngón tay', '#fingers'], ['hands', 'hai bàn tay', '#hands'], ['eyes', 'hai mắt', '#eyes'], ['eyebrows', 'lông mày', '#eyebrow'], ['shoulders', 'hai vai', '#shoulder'],
  ], (e, v) => [e.endsWith('s') ? `These are my ${e}.` : `This is my ${e}.`, `Đây là ${v} của mình.`]) },
  { id: 'r1', no: 'Ôn tập', title: 'Review 1', name: 'Ôn bài 1, 2, 3', page: 26, cover: '⭐', review: ['u1', 'u2', 'u3'] },

  { id: 'u4', no: 4, title: "He's a hero!", name: 'Nghề nghiệp', page: 28, cover: '#p:fireman', letters: 'mnop', words: make([
    ['teacher', 'giáo viên', '#p:teacher', 1], ['pupil', 'học sinh', '#p:pupil'], ['housewife', 'người nội trợ', '#p:housewife', 1], ['fireman', 'lính cứu hoả', '#p:fireman'],
    ['pilot', 'phi công', '#p:pilot'], ['doctor', 'bác sĩ', '#p:doctor'], ['policeman', 'cảnh sát', '#p:policeman'], ['farmer', 'nông dân', '#p:farmer'],
    ['nurse', 'y tá', '#p:nurse', 1], ['postman', 'người đưa thư', '#p:postman'], ['zookeeper', 'người chăm thú ở sở thú', '#p:zookeeper', 1],
  ], (e, v, p, she) => [`${she ? "She's" : "He's"} a ${e}.`, `${she ? 'Cô ấy' : e === 'pupil' ? 'Bạn ấy' : 'Chú ấy'} là ${v}.`]) },
  { id: 'u5', no: 5, title: "Where's the ball?", name: 'Công viên', page: 34, cover: '#slide', letters: 'qrstu', words: make([
    ['seesaw', 'bập bênh', '#seesaw', 'on', 'trên', '#at:seesaw'], ['slide', 'cầu trượt', '#slide', 'under', 'dưới', '#at:slide'], ['net', 'cái lưới', '#net', 'in', 'trong', '#at:net'],
    ['swing', 'xích đu', '#swing', 'on', 'trên', '#at:swing'], ['tree', 'cái cây', '🌳', 'under', 'dưới', '#at:tree'], ['pool', 'bể bơi', '#pool', 'in', 'trong', '#at:pool'],
    ['armbands', 'phao tay', '#armbands'], ['ice cream', 'kem', '🍦'], ['frisbee', 'đĩa ném', '#frisbee'], ['climbing frame', 'khung leo trèo', '#climb', 'under', 'dưới', '#at:climb'],
  ], (e, v, p, on, tren, at) => on ? [`Where's the ball? It's ${on} the ${e}.`, `Quả bóng ở đâu? Nó ở ${tren} ${v}.`, at]
    : e === 'armbands' ? ['These are my armbands.', 'Đây là phao tay của mình.'] : [`What's this? It's ${an(e)}.`, `Đây là cái gì? Đó là ${v}.`]) },
  { id: 'u6', no: 6, title: "Billy's teddy!", name: 'Gia đình', page: 40, cover: '#p:mum', letters: 'vwxyz', words: make([
    ['mum', 'mẹ', '#p:mum', 'book', 'quyển sách', '📕'], ['dad', 'bố', '#p:dad', 'car', 'ô tô', '🚗'], ['sister', 'chị gái, em gái', '#p:sister', 'kite', 'cái diều', '🪁', 'chị'],
    ['brother', 'anh trai, em trai', '#p:brother', 'ball', 'quả bóng', '⚽', 'anh'], ['grandma', 'bà', '#p:grandma', 'bag', 'cái túi', '👜'], ['grandpa', 'ông', '#p:grandpa', 'pen', 'bút mực', '🖊️'],
    ['aunt', 'cô, dì, bác gái', '#p:aunt', 'bike', 'xe đạp', '🚲', 'cô'], ['uncle', 'chú, cậu, bác trai', '#p:uncle', 'ruler', 'cái thước', '📏', 'chú'], ['cousin', 'anh chị em họ', '#p:cousin', 'teddy', 'gấu bông', '🧸', 'em họ'],
  ], (e, v, p, thing, tv, tp, ai) => [/mum|dad|grand/.test(e) ? `This is ${e[0].toUpperCase() + e.slice(1)}'s ${thing}.` : `This is my ${e}'s ${thing}.`, `Đây là ${tv} của ${ai || v}.`, `#own:${p.slice(3)}:${tp}`]) },
  { id: 'r2', no: 'Ôn tập', title: 'Review 2', name: 'Ôn bài 4, 5, 6', page: 46, cover: '⭐', review: ['u4', 'u5', 'u6'] },

  { id: 'u7', no: 7, title: 'Are these his trousers?', name: 'Quần áo', page: 48, cover: '👕', abc: 1, words: make([
    ['dress', 'váy liền', '👗', 'her'], ['socks', 'đôi tất', '🧦', 'his', 1], ['T-shirt', 'áo phông', '👕', 'his'], ['trousers', 'quần dài', '👖', 'his', 1], ['shorts', 'quần đùi', '#shorts', 'his', 1],
    ['shoes', 'đôi giày', '#shoes', 'his', 1], ['coat', 'áo khoác dày', '🧥', 'her'], ['hat', 'cái mũ', '#hat', 'her'], ['cardigan', 'áo len cài khuy', '#cardigan', 'her'], ['tracksuit', 'bộ đồ thể thao', '#tracksuit', 'his'],
  ], (e, v, p, who, many) => many ? [`Are these ${who} ${e}? Yes, they are.`, `Đây là ${v} của bạn ấy à? Đúng rồi.`] : [`This is ${who} ${e}.`, `Đây là ${v} của bạn ấy.`]) },
  { id: 'u8', no: 8, title: "Where's Grandma?", name: 'Ngôi nhà', page: 54, cover: '🏠', sound: 'sh', words: make([
    ['kitchen', 'nhà bếp', '#room:kitchen'], ['living room', 'phòng khách', '#room:living'], ['dining room', 'phòng ăn', '#room:dining'], ['bedroom', 'phòng ngủ', '#room:bed'], ['bathroom', 'phòng tắm', '#room:bath'],
    ['garden', 'khu vườn', '#room:garden'], ['upstairs', 'trên tầng', '#stairs:up'], ['downstairs', 'dưới nhà', '#stairs:down'], ['house', 'ngôi nhà', '🏠'], ['flat', 'căn hộ', '🏢'], ['front door', 'cửa trước', '🚪'],
  ], (e, v) => /stairs/.test(e) ? [`Is she ${e}? Yes, she is.`, `Bà ở ${v} à? Đúng rồi.`] : e === 'front door' ? ["Is she at the front door? Yes, she is.", 'Bà ở cửa trước à? Đúng rồi.'] : [`Is she in the ${e}? Yes, she is.`, `Bà ở trong ${v} à? Đúng rồi.`]) },
  { id: 'u9', no: 9, title: 'Lunchtime!', name: 'Hộp cơm trưa', page: 60, cover: '🥪', sound: 'ch', words: make([
    ['sandwich', 'bánh mì kẹp', '🥪'], ['drink', 'đồ uống', '🥤'], ['apple', 'quả táo', '🍎'], ['banana', 'quả chuối', '🍌'], ['biscuit', 'bánh quy', '🍪'],
    ['tomato', 'quả cà chua', '🍅'], ['pear', 'quả lê', '🍐'], ['grapes', 'chùm nho', '🍇'], ['pineapple', 'quả dứa', '🍍'], ['cherries', 'quả anh đào', '🍒'],
  ], (e, v) => [`I've got ${/s$/.test(e) ? e : an(e)}.`, `Mình có ${v}.`]) },
  { id: 'r3', no: 'Ôn tập', title: 'Review 3', name: 'Ôn bài 7, 8, 9', page: 66, cover: '⭐', review: ['u7', 'u8', 'u9'] },

  { id: 'u10', no: 10, title: 'A new friend!', name: 'Bạn mới, hình khối', page: 68, cover: '#p:curly', sound: 'th', words: make([
    ['long', 'dài', '#p:long', 'She'], ['short', 'ngắn', '#p:short', 'He'], ['blond', 'vàng (tóc)', '#p:blond', 'He'], ['brown', 'nâu', '#p:brown', 'He'], ['curly', 'xoăn', '#p:curly', 'She'], ['straight', 'thẳng (tóc)', '#p:straight', 'She'],
    ['square', 'hình vuông', '#shape:square'], ['circle', 'hình tròn', '#shape:circle'], ['triangle', 'hình tam giác', '#shape:triangle'], ['rectangle', 'hình chữ nhật', '#shape:rectangle'], ['diamond', 'hình thoi', '#shape:diamond'],
  ], (e, v, p, who) => who ? [`${who}'s got ${e} hair.`, `Bạn ấy có tóc ${v.replace(' (tóc)', '')}.`] : [`What's this? It's a ${e}.`, `Đây là hình gì? Đó là ${v}.`]) },
  { id: 'u11', no: 11, title: 'I like monkeys!', name: 'Sở thú', page: 74, cover: '🐘', sound: 'a', words: make([
    ['elephant', 'con voi', '🐘'], ['giraffe', 'hươu cao cổ', '🦒'], ['monkey', 'con khỉ', '🐒'], ['big', 'to lớn', '#adj:big', 1], ['tall', 'cao', '#adj:tall', 1], ['little', 'nhỏ bé', '#adj:little', 1],
    ['tiger', 'con hổ', '🐯'], ['snake', 'con rắn', '🐍'], ['parrot', 'con vẹt', '🦜'], ['polar bear', 'gấu trắng Bắc Cực', '#polarbear'], ['seal', 'hải cẩu', '#seal'],
  ], (e, v, p, adj) => adj ? [`They're ${e}.`, `Chúng ${v}.`] : [`I like ${e}s.`, `Mình thích ${v}.`]) },
  { id: 'u12', no: 12, title: 'Dinnertime!', name: 'Bữa tối', page: 80, cover: '🍚', sound: 'e', words: make([
    ['rice', 'cơm', '🍚'], ['meat', 'thịt', '🍖'], ['carrots', 'cà rốt', '🥕'], ['yogurt', 'sữa chua', '#yogurt'], ['fish', 'cá', '🐟'], ['bread', 'bánh mì', '🍞'],
    ['milk', 'sữa', '🥛'], ['juice', 'nước hoa quả', '🧃'], ['water', 'nước', '#water'], ['hot chocolate', 'sô-cô-la nóng', '#hotchoc'], ['tea', 'trà', '#tea'],
  ], (e, v) => [`Do you like ${e}? Yes, I do.`, `Bạn có thích ${v} không? Mình có thích.`]) },
  { id: 'r4', no: 'Ôn tập', title: 'Review 4', name: 'Ôn bài 10, 11, 12', page: 86, cover: '⭐', review: ['u10', 'u11', 'u12'] },

  { id: 'u13', no: 13, title: 'Tidy up!', name: 'Phòng ngủ của bé', page: 88, cover: '🛏️', sound: 'i', words: make([
    ['rug', 'tấm thảm', '#rug'], ['bed', 'cái giường', '🛏️'], ['cupboard', 'cái tủ', '#cupboard'], ['shelf', 'cái kệ', '#shelf'], ['pillow', 'cái gối', '#pillow'], ['blanket', 'cái chăn', '#blanket'],
  ], (e, v) => [`There's a ${e}.`, `Có một ${v}.`]) },
  { id: 'so2', no: 13, title: 'Numbers 11 to 20', name: 'Số 11 đến 20', page: 88, cover: '#num:20', words: make([
    ['eleven', 'số mười một', '#num:11'], ['twelve', 'số mười hai', '#num:12'], ['thirteen', 'số mười ba', '#num:13'], ['fourteen', 'số mười bốn', '#num:14'], ['fifteen', 'số mười lăm', '#num:15'],
    ['sixteen', 'số mười sáu', '#num:16'], ['seventeen', 'số mười bảy', '#num:17'], ['eighteen', 'số mười tám', '#num:18'], ['nineteen', 'số mười chín', '#num:19'], ['twenty', 'số hai mươi', '#num:20'],
  ], (e, v) => [`There are ${e} books.`, `Có ${v.slice(3)} quyển sách.`]) },
  { id: 'u14', no: 14, title: 'Action Boy can run!', name: 'Bé làm được', page: 94, cover: '🏃', sound: 'o', words: make([
    ['run', 'chạy', '🏃'], ['fly', 'bay', '#fly'], ['walk', 'đi bộ', '🚶'], ['talk', 'nói chuyện', '#say:💬'], ['swim', 'bơi', '🏊'], ['climb', 'leo trèo', '🧗'],
    ['write', 'viết', '✍️'], ['draw', 'vẽ', '#draw'], ['sing', 'hát', '🎤'], ['dance', 'nhảy múa', '🕺'], ['cook', 'nấu ăn', '#p:cook'],
  ], (e, v) => [`Can he ${e}? Yes, he can.`, `Bạn ấy biết ${v} không? Có, bạn ấy biết.`]) },
  { id: 'u15', no: 15, title: "Let's play ball!", name: 'Bãi biển', page: 100, cover: '🏖️', sound: 'u', words: [
    ['sandcastle', 'lâu đài cát', '#sandcastle', "Let's make a sandcastle!", 'Mình xây lâu đài cát đi!'],
    ['beach', 'bãi biển', '🏖️', "Let's go to the beach!", 'Mình ra bãi biển đi!'],
    ['crab', 'con cua', '🦀', "Let's find a crab!", 'Mình tìm con cua đi!'],
    ['the sea', 'biển', '🌊', "Let's swim in the sea!", 'Mình bơi ở biển đi!'],
    ['boat', 'con thuyền', '⛵', "Let's draw a boat!", 'Mình vẽ con thuyền đi!'],
    ['shell', 'vỏ sò, vỏ ốc', '🐚', "Let's find a shell!", 'Mình tìm vỏ ốc đi!'],
    ['sun cream', 'kem chống nắng', '#suncream', "Let's get the sun cream!", 'Mình lấy kem chống nắng đi!'],
    ['bat', 'cái vợt đánh bóng', '🏏', "Let's get the bat!", 'Mình lấy cái vợt đi!'],
    ['ice lolly', 'kem que', '#icelolly', "Let's get an ice lolly!", 'Mình mua kem que đi!'],
    ['bucket', 'cái xô', '#bucket', "Let's get the bucket!", 'Mình lấy cái xô đi!'],
    ['spade', 'cái xẻng', '#spade', "Let's get the spade!", 'Mình lấy cái xẻng đi!'],
  ] },
  { id: 'r5', no: 'Ôn tập', title: 'Review 5', name: 'Ôn bài 13, 14, 15', page: 106, cover: '⭐', review: ['u13', 'u14', 'u15'] },
];

// Cap hinh de nham: khong dat canh nhau trong cung mot cau do
const CONFUSE = [['mum', 'aunt', 'sister', 'housewife'], ['dad', 'uncle'], ['brother', 'cousin'], ['doctor', 'nurse'], ['long', 'straight', 'curly'], ['short', 'blond', 'brown'],
  ['face', 'eyebrows', 'eyes', 'ears', 'nose'], ['arms', 'shoulders', 'hands', 'fingers'], ['bookcase', 'shelf', 'book'], ['cupboard', 'shelf'], ['blanket', 'rug'], ['beach', 'the sea'],
  ['cardigan', 'coat'], ['square', 'rectangle', 'diamond'], ['big', 'elephant', 'little'], ['tall', 'giraffe'], ['tea', 'hot chocolate'], ['door', 'front door'], ['house', 'upstairs', 'downstairs', 'flat'],
  ['ice cream', 'ice lolly'], ['write', 'draw'], ['bucket', 'sandcastle'], ['trousers', 'tracksuit'], ['bed', 'bedroom'], ['drink', 'juice', 'water', 'milk']];
