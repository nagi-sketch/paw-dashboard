window.HP_PAGES = {
  key: {
    eyebrow: "Room access",
    title: ["入室・鍵", "Room access"],
    lead: ["届いた|暗証番号で、|エントランスと|客室に|お入りいただけます。", "Use the entry code you receive to open the entrance and your room."],
    blocks: [
      { type: "facts", rows: [
        { k: ["チェックイン", "Check-in"], v: ["15:00から", "From 15:00"] }
      ] },
      { type: "steps", title: ["入室までの流れ", "How to enter"], items: [
        { t: ["スマートフォンで|お手続き", "Check in on your phone"], b: ["ご到着の前に、|チェックインの|お手続きと|ご本人の確認を|お済ませください。", "Before you arrive, complete check-in and identity verification."] },
        { t: ["暗証番号を|受け取る", "Receive your entry code"], b: ["お手続きが完了し、|お部屋の準備が|整った後に|ご案内します。", "We send it once check-in is complete and your room is ready."] },
        { t: ["エントランスの|テンキーに|入力", "Enter it at the entrance keypad"], b: ["自動ドアが|開きます。|エレベーターで|お部屋へ|お進みください。", "The automatic door opens. Take the elevator to your floor."] },
        { t: ["客室の|テンキーに|入力", "Enter it at your room keypad"], b: ["お部屋の番号を|お確かめのうえ、|入力してください。", "Check the room number first, then enter the code."] }
      ] },
      { type: "text", at: "door", title: ["扉が|開かないとき", "If the door doesn't open"], body: ["お部屋の番号と|暗証番号を|お確かめのうえ、|もう一度|入力してください。|開かないときは、|ご予約時の|ご案内に記載の|連絡先へ|ご連絡ください。", "Check your room number and code, then enter the code again. If it still doesn't open, please use the contact details in your booking information."] },
      { type: "text", title: ["暗証番号が|見つからないとき", "Can't find your code?"], body: ["お手続きが完了し、|お部屋の準備が|整った後に|届きます。|届く方法は、|ご予約時の|ご案内を|ご確認ください。", "Your code is sent after check-in is complete and your room is ready. Your booking information explains how you will receive it."], note: ["安全のため、|この画面には|表示しません。", "For your security, it is not shown here."] },
      { type: "text", tag: "plan", title: ["深夜の|ご到着", "Late arrival"], body: ["事前の|お手続きと、|到着予定時刻の|ご連絡を|お願いしています。", "Please complete check-in in advance and let us know your arrival time."] },
      { type: "wait", items: [
        ["テンキーの|ボタンの押し方", "Keypad button guide"],
        ["深夜に|受付できる時刻", "Latest check-in time"],
        ["到着予定時刻の|ご連絡方法", "How to tell us your arrival time"]
      ] }
    ]
  },

  wifi: {
    eyebrow: "Wi-Fi",
    title: ["Wi-Fi", "Wi-Fi"],
    lead: ["全客室で、|無料で|ご利用いただける|予定です。", "Free Wi-Fi will be available in every room (planned)."],
    blocks: [
      { type: "facts", rows: [
        { k: ["ネットワーク名", "Network name"], tag: "wait" },
        { k: ["パスワード", "Password"], tag: "wait" }
      ] },
      { type: "steps", title: ["接続のしかた", "How to connect"], items: [
        { t: ["設定から|「Wi-Fi」を|開く", "Open Wi-Fi in Settings"], b: ["スマートフォンや|パソコンの|設定画面から|お進みください。", "On your phone or computer."] },
        { t: ["ネットワーク名を|選ぶ", "Choose the network"], b: ["上の|ネットワーク名と|同じものを|選びます。", "Pick the network name shown above."] },
        { t: ["パスワードを|入力", "Enter the password"], b: ["大文字と|小文字の違いに|ご注意ください。", "It is case-sensitive."] }
      ] },
      { type: "text", at: "retry", title: ["つながらないとき", "If it doesn't connect"], body: ["Wi-Fiを|いったん|オフにし、|もう一度|オンにして|お試しください。", "Turn Wi-Fi off and on again, then retry."] }
    ]
  },

  room: {
    eyebrow: "Room guide",
    title: ["客室ガイド", "Room guide"],
    photo: { src: "assets/img/room-twin.jpg", w: 3, h: 2, alt: ["セミダブルツインの完成予想イメージ", "Rendering of a twin room with two semi-double beds"], cap: ["※ 画像は|イメージです", "Image is an artist's rendering"] },
    blocks: [
      { type: "facts", rows: [
        { k: ["お部屋", "Room"], v: ["302号室|（3階）", "302 (3rd floor)"] },
        { k: ["広さ", "Size"], v: ["26.34㎡", "26.34 m²"] },
        { k: ["ベッド", "Beds"], v: ["セミダブル|2台", "2 semi-double beds"], n: ["シモンズ社製", "By Simmons"] }
      ] },
      { type: "list", tag: "plan", title: ["お部屋の|設備", "In your room"], items: [
        ["無料Wi-Fi", "Free Wi-Fi"], ["空調", "Air conditioning"], ["冷蔵庫", "Refrigerator"], ["シャワー・バス", "Shower and bath"],
        ["ドライヤー", "Hair dryer"], ["電気ケトル", "Electric kettle"], ["基本アメニティ", "Basic amenities"]
      ] },
      { type: "text", title: ["全客室|禁煙です", "No smoking in any room"], body: ["電子タバコ・|加熱式タバコも|ご遠慮ください。", "This includes e-cigarettes and heated tobacco."] },
      { type: "text", title: ["ペットを|お連れの方へ", "Traveling with a pet"], body: ["客室への|ペットの同伴は|できません。|同じ建物の|5階にある|ペットホテルで、|別途|お預かりします。", "Pets cannot stay in guest rooms. The pet hotel on the 5th floor of this building can look after them for a separate fee."] },
      { type: "wait", items: [
        ["空調・給湯の|使い方", "How to use the air conditioning and hot water"],
        ["洗濯機・|電子レンジなどの|有無", "Laundry, microwave and other facilities"],
        ["喫煙できる場所", "Smoking area"],
        ["ごみの分け方", "Sorting your trash"]
      ] }
    ]
  },

  sauna: {
    eyebrow: "Sauna Paw",
    title: ["貸切サウナ", "Private sauna"],
    lead: ["サウナと|ラウンジを、|2時間貸切で|ご利用いただける|予定です。", "Planned as a private two-hour session for your group."],
    photo: { src: "assets/img/sauna.jpg", w: 3, h: 2, alt: ["貸切サウナの完成予想イメージ", "Rendering of the private sauna"], cap: ["※ 画像は|イメージです", "Image is an artist's rendering"] },
    blocks: [
      { type: "facts", tag: "plan", title: ["ご利用の|内容", "Details"], rows: [
        { k: ["営業時間", "Hours"], v: ["9:00〜22:00", "9:00–22:00"] },
        { k: ["ご利用時間", "Session"], v: ["2時間|（完全貸切）", "2 hours (private)"] },
        { k: ["料金", "Price"], v: ["¥9,900", "¥9,900"], n: ["ご宿泊の方・|1枠・税込。|宿泊料金とは|別です。|人数による違いは|準備中です。", "For hotel guests, per session, tax included. Not part of the room rate. Any difference by group size is to be confirmed."] },
        { k: ["人数", "Group size"], v: ["最大3名", "Up to 3"] },
        { k: ["設備", "Facilities"], s: ["ラウンジ、|シャワー、|脱衣スペース、|トイレ", "Lounge, shower, changing area, toilet"] }
      ], foot: ["※ 料金・|営業時間・|ご利用時間は|予定です。|開業日と|あわせて|確定します。", "Prices, hours and session length are provisional and will be confirmed with the opening date."] },
      { type: "text", title: ["301号室の|サウナとは|別の施設です", "Separate from the sauna in Room 301"], body: ["301号室に|ご宿泊の方は、|お部屋の中の|サウナも|ご利用いただけます。", "Guests in Room 301 also have a sauna inside the room."] },
      { type: "wait", items: [
        ["ご予約のしかた", "How to book"],
        ["人数による|料金の違い", "Price by number of guests"],
        ["サウナの使い方と|ご注意", "How to use the sauna safely"]
      ] }
    ]
  },

  out: {
    eyebrow: "Check-out",
    title: ["チェックアウト", "Check-out"],
    lead: ["11:00までに、|ご退室ください。", "Please leave your room by 11:00."],
    blocks: [
      { type: "facts", rows: [
        { k: ["チェックアウト", "Check-out"], v: ["11:00まで", "By 11:00"] },
        { k: ["宿泊料金", "Room charge"], s: ["ご予約時に|お支払い|いただいています", "Already paid when you booked"] }
      ] },
      { type: "text", at: "bag", title: ["お荷物の|お預かり", "Luggage"], body: ["チェックイン前と|チェックアウト後の|お預かりは|承っておりません。|お忘れ物のないよう、|ご確認ください。", "We cannot store luggage before check-in or after check-out. Please check that you have all your belongings."] },
      { type: "wait", items: [
        ["ご出発の手順|（鍵・ごみ）", "Departure steps (key and trash)"],
        ["ご滞在時間の|延長", "Late check-out"],
        ["お忘れ物の|お問い合わせ", "Lost property"]
      ] }
    ]
  },

  near: {
    eyebrow: "Nearby",
    title: ["周辺のご案内", "Nearby"],
    lead: ["富山駅の|まわりで|楽しめる、|お食事と|観光です。", "Places to eat and visit around Toyama Station."],
    blocks: [
      { type: "spots", title: ["お食事", "Places to eat"], items: [
        { n: ["白えび亭", "Shiroebi-tei"], d: ["白えび天丼と|白えび刺身丼の店", "White shrimp tempura bowls and sashimi bowls"], w: ["駅構内|「とやマルシェ」", "In the station (Toyamarche)"], h: ["11:00〜21:00|（L.O. 20:00）", "11:00–21:00 (last order 20:00)"], url: "https://www.toyama-stationcity.jp/shop/detail.php?id=82" },
        { n: ["廻る富山湾　|すし玉", "Sushitama"], d: ["富山・石川の|港から届く魚の|回転寿司", "Conveyor-belt sushi with fish from Toyama and Ishikawa ports"], w: ["駅構内|「とやマルシェ」", "In the station (Toyamarche)"], h: ["11:00〜21:00|（L.O. 20:30）", "11:00–21:00 (last order 20:30)"], url: "https://www.toyama-stationcity.jp/shop/detail.php?id=85" },
        { n: ["ラーメン一心　|富山駅前本店", "Ramen Isshin"], d: ["黒いスープの|富山ブラックや、|味噌ラーメン", "Dark-broth Toyama Black ramen, miso ramen and more"], w: ["富山駅 南口から|徒歩約5分", "About 5 min walk from Toyama Station South Exit"], h: ["11:30〜22:00|（L.O. 21:30）|\n|日曜休", "11:30–22:00 (last order 21:30)\nClosed Sundays"], url: "https://www.toyamashi-kankoukyoukai.jp/gourmet/ramen-isshin/" },
        { n: ["サンマルクカフェ", "St. Marc Café"], d: ["朝7時から開く、|パンと|コーヒーの店", "Bread and coffee from 7 in the morning"], w: ["駅構内|「とやマルシェ」", "In the station (Toyamarche)"], h: ["7:00〜22:00|（L.O. 21:30）|\n|12〜2月は|21:30まで|（L.O. 21:00）", "7:00–22:00 (last order 21:30)\nDec–Feb: until 21:30 (last order 21:00)"], url: "https://www.toyama-stationcity.jp/shop/detail.php?id=139" }
      ] },
      { type: "spots", title: ["観光", "Places to visit"], items: [
        { n: ["富岩運河|環水公園", "Kansui Park"], d: ["天門橋に|展望塔がある、|運河沿いの公園", "Canal-side park with an observation tower on Tenmon Bridge"], w: ["富山駅 北口から|徒歩約9分", "About 9 min walk from Toyama Station North Exit"], h: ["散策は終日|（展望塔は|9:00〜21:30）", "Open all day (tower 9:00–21:30)"], url: "https://www.kansui-park.jp/" },
        { n: ["富山城址公園", "Toyama Castle Park"], d: ["お城の中に|博物館がある公園", "Park with a museum inside the castle"], w: ["富山駅 南口から|徒歩約10分", "About 10 min walk from Toyama Station South Exit"], h: ["博物館 9:00〜17:00|（入館は|16:30まで）", "Museum 9:00–17:00 (last entry 16:30)"], url: "https://www.toyamashi-kankoukyoukai.jp/spot/toyamajou/" },
        { n: ["富山市役所|展望塔", "City Hall Observation Tower"], d: ["市街を|見渡せる、|無料の展望塔", "Free tower with views over the city"], w: ["富山駅 南口から|徒歩約7分", "About 7 min walk from Toyama Station South Exit"], h: ["4〜10月　|9:00〜21:00|\n|11〜3月　|9:00〜18:00|\n|土日祝は|10:00から", "Apr–Oct: 9:00–21:00\nNov–Mar: 9:00–18:00\nFrom 10:00 on weekends and holidays"], url: "https://www.toyamashi-kankoukyoukai.jp/spot/toyamashiyakusyo-tenboutou/" }
      ], foot: ["※ 2026年12月|時点の情報です。|年末年始や|臨時のお休みは、|各ページで|ご確認ください。", "As of December 2026. Please check each page for New Year and other closures."] }
    ]
  },

  help: {
    eyebrow: "Support",
    title: ["サポート", "Support"],
    lead: ["お困りのときは、|こちらを|ご覧ください。", "If you need help, start here."],
    blocks: [
      { type: "sos", title: ["緊急のとき", "Emergency"], items: [
        { k: ["火災・急病・けが", "Fire / Medical"], tel: "119" },
        { k: ["事件・事故", "Crime / Accident"], tel: "110" }
      ], addrLabel: ["お伝えいただく住所", "Tell them this address"],
        addr: ["富山県富山市宝町|1丁目6-17　|Hotel Paw", "Hotel Paw, 1-6-17 Takaramachi, Toyama City"],
        addrLocal: "富山県富山市宝町1丁目6-17" },
      { type: "links", title: ["よくある|お困りごと", "Common problems"], items: [
        { to: "key", at: "door", t: ["お部屋に|入れない", "I can't get into my room"] },
        { to: "wifi", at: "retry", t: ["Wi-Fiに|つながらない", "Wi-Fi won't connect"] },
        { to: "out", at: "bag", t: ["荷物を|預けたい", "I'd like to leave my luggage"] }
      ] },
      { type: "facts", title: ["ホテルの|連絡先", "Contact the hotel"], lead: ["お急ぎのときは、|ご予約時の|ご案内に記載の|連絡先へ|ご連絡ください。", "For urgent help, please use the contact details in your booking information."], rows: [
        { k: ["電話番号", "Phone"], tag: "wait" },
        { k: ["受付時間", "Hours"], tag: "wait" }
      ] },
      { type: "wait", items: [
        ["避難経路・消火器・|AEDの場所", "Evacuation route, extinguishers and AED"],
        ["近くの|夜間・休日の病院", "Nearby night and holiday clinics"]
      ] }
    ]
  }
};
