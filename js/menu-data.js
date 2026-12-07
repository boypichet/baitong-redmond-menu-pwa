window.BAITONG_DATA = {
  features: {
    // Default OFF so the digital menu is pure read-only unless toggled ON in Info/Settings (or ?notes=on)
    tableNotesDefault: false
  },

  restaurant: {
    name: 'Bai Tong Thai',
    branch: 'Redmond',
    founded: 1989,
    sourceUrl: 'https://qrco.de/bbWCSB',
    hours: {
      lunch: {
        en: 'Mon – Fri · 11:00 AM – 3:00 PM (Not available on holidays)',
        th: 'จันทร์ – ศุกร์ · 11:00 – 15:00 น. (งดให้บริการวันหยุดนักขัตฤกษ์)'
      },
      happyHour: {
        en: 'Daily · 3:00 PM – 5:00 PM (Dine-in only · Beverage purchase required)',
        th: 'ทุกวัน · 15:00 – 17:00 น. (เฉพาะทานที่ร้าน · ต้องสั่งเครื่องดื่มร่วมด้วย)'
      }
    },
    proteinAddons: [
      { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
      { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
      { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
      { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 },
      { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
      { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
    ],
    story: {
      en: 'Bai Tong began in 1989 near Sea-Tac Airport, founded by former Thai Airways flight attendant Chanpen Lapangkura (Mui). What started as a warm gathering spot for airline crews craving authentic home-cooked Thai flavors has grown into one of the Pacific Northwest’s most beloved Thai kitchens—bringing balanced herbs, hand-crafted curries, and heartfelt Thai hospitality to Redmond.',
      th: 'ร้านใบตอง (Bai Tong) ก่อตั้งขึ้นในปี 1989 ใกล้สนามบินซีแทค โดยคุณจันทร์เพ็ญ ลาภังกุร (พี่หมุย) อดีตพนักงานต้อนรับบนเครื่องบินของการบินไทย จากจุดเริ่มต้นที่เป็นร้านอาหารไทยรสมือแท้สำหรับลูกเรือและผู้ที่คิดถึงรสชาติแบบไทยแท้ เติบโตจนกลายเป็นร้านอาหารไทยระดับตำนานในย่านแปซิฟิกตะวันตกเฉียงเหนือ พร้อมเสิร์ฟความอร่อยต้นตำรับที่สาขา Redmond'
    },
    policies: {
      en: [
        'A 20% service charge is added to all parties of 6 or more. 100% of this is paid directly to employees. The restaurant does not retain any portion of this.',
        'Prices are subject to change without notice. Please confirm prices with the restaurant before visiting or ordering.',
        'Before placing your order, please inform your server if anyone in your party has a food allergy.',
        'Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness (items marked **).',
        'Your choice of spiciness is available from 0 to 5 stars.'
      ],
      th: [
        'คิดค่าบริการ 20% สำหรับลูกค้าที่มาตั้งแต่ 6 ท่านขึ้นไป โดยรายได้ 100% มอบให้พนักงานโดยตรง ทางร้านไม่หักส่วนแบ่งใด ๆ',
        'ราคาอาจมีการเปลี่ยนแปลงโดยไม่แจ้งให้ทราบล่วงหน้า กรุณาสอบถามราคากับทางร้านก่อนสั่งอาหาร',
        'หากมีอาการแพ้อาหาร กรุณาแจ้งพนักงานก่อนสั่งอาหารทุกครั้ง',
        'รายการที่มีเครื่องหมาย ** อาจมีส่วนผสมของเนื้อสัตว์ อาหารทะเล หรือไข่ที่ไม่สุกเต็มที่ หรือมีสารก่อภูมิแพ้เฉพาะ',
        'สามารถเลือกระดับความเผ็ดได้ตั้งแต่ 0 ถึง 5 ดาว'
      ]
    }
  },

  i18n: {
    en: {
      tagline: 'AUTHENTIC THAI CUISINE · SINCE 1989',
      branchName: 'Redmond',
      installApp: 'Install App',
      menuLabel: 'Menu',
      gratuityShort: 'A 20% service charge is added to parties of 6 or more (100% paid directly to employees).',
      ourStory: 'Info, Story & Menu Settings',
      addToHome: 'Add to Home Screen',
      viewTablePicks: 'View My Notes',
      estimatedPrice: 'Menu Price',
      addToTablePicks: 'Save to My Notes',
      close: 'Close',
      tablePicksTitle: 'My Table Notes',
      tablePicksSub: 'Personal memo only — please order with your server',
      notOnlineOrderBanner: 'Personal notepad only — orders are NOT sent through this app. Please order directly with your server.',
      serverView: 'Large Text (Show Server)',
      clearAll: 'Clear Notes',
      infoSub: 'Heritage, Hours, Policies & Menu Settings',
      menuSettingsHeading: 'Menu Options',
      notesToggleTitle: 'My Table Notes (Personal Memo)',
      notesToggleDesc: 'Enable a personal notepad to jot down dishes & spice levels before telling your server. Does NOT place online orders.',
      notesOnToast: 'Personal Table Notes enabled',
      notesOffToast: 'Personal Table Notes turned off',
      itemsUnit: 'items',
      filterAll: 'All',
      filterPopular: '★ Featured',
      filterGF: 'GF',
      filterVEG: 'VEG',
      filterSpicy: 'Spicy',
      searchPlaceholder: 'Search dishes, ingredients, GF, spicy...',
      noResults: 'No matching dishes found. Try searching "Pad Thai", "Curry", or "GF".',
      emptyPicksTitle: 'Your table notepad is empty',
      emptyPicksSub: 'Tap any dish to note size, protein, or spice level so you can easily read it to your server.',
      estimatedSubtotal: 'Approx. Menu Total',
      picksDisclaimer: 'Personal notepad only (not online ordering). Please confirm prices & allergies with your server.',
      chooseSize: 'Sizes & Pricing',
      chooseProtein: 'Protein Options',
      chooseAddon: 'Optional Add-Ons',
      chooseSpice: 'Spiciness Scale (0–5 ★)',
      spiceLevels: ['0 · Not Spicy', '1 · Mild', '2 · Medium', '3 · Medium-Hot', '4 · Hot', '5 · Thai Hot'],
      addedToast: 'Saved to My Notes',
      removedToast: 'Removed from My Notes',
      clearedToast: 'Cleared My Notes',
      pickBtn: 'Note',
      pickedBtn: 'Noted',
      proteinBarLabel: 'Standard Protein Options:',
      proteinBarText: 'Chicken · Pork · Tofu (Base) · Beef +$4 · Prawns +$5.50 · Seafood +$7.50',
      riceNote: 'Brown rice substitution available (+$4.95)',
      installGuideTitle: 'Save as Home Screen Icon',
      installGuideText: 'Add the Bai Tong icon to your home screen for 1-tap offline access anytime.',
      installIOS: 'On iPhone / Safari: tap the Share button, then choose "Add to Home Screen".',
      installNow: 'Save Icon Now',
      offlineReady: 'Offline-Ready PWA',
      dineInOnly: 'Dine-in only · No to-go',
      tapPhotoZoom: 'Tap photo to zoom',
      viewPhoto: 'View Photo',
      zoomHint: 'Tap image to zoom · Swipe to browse',
      saveIconBtn: 'Save Icon',
      installModalSub: 'Add Bai Tong Menu icon to your phone',
      installAppLabel: 'Bai Tong Menu',
      copyMenuLink: 'Copy Menu Link',
      linkCopied: 'Menu link copied!',
      installedToast: 'Bai Tong Menu icon saved!',
      iosStep1: 'Tap the Share button at the bottom of Safari',
      iosStep2: 'Scroll down and tap "Add to Home Screen"',
      iosStep3: 'Tap "Add" — the Bai Tong logo icon will appear on your screen',
      androidStep1: 'Tap the browser menu (⋮) in the top-right corner',
      androidStep2: 'Choose "Add to Home screen" or "Install app"',
      androidStep3: 'Tap "Install" to save the Bai Tong icon on your home screen',
      inAppHint: 'Opened inside LINE / Facebook? Copy the link and open in Safari or Chrome to save the icon.'
    },
    th: {
      tagline: 'อาหารไทยต้นตำรับ · ตั้งแต่ปี 1989',
      branchName: 'สาขา Redmond',
      installApp: 'ติดตั้งแอป',
      menuLabel: 'หมวดหมู่',
      gratuityShort: 'คิดค่าบริการ 20% สำหรับกลุ่มตั้งแต่ 6 ท่านขึ้นไป (มอบให้พนักงาน 100%)',
      ourStory: 'ข้อมูลร้าน & ตั้งค่าเมนู',
      addToHome: 'บันทึกเป็นไอคอนหน้าจอ',
      viewTablePicks: 'ดูโน้ตที่จดไว้',
      estimatedPrice: 'ราคาเมนู',
      addToTablePicks: 'จดลงสมุดโน้ต',
      close: 'ปิด',
      tablePicksTitle: 'สมุดจดเมนูส่วนตัว',
      tablePicksSub: 'ใช้จดช่วยจำเท่านั้น — กรุณาสั่งอาหารกับพนักงานที่โต๊ะ',
      notOnlineOrderBanner: 'สมุดจดช่วยจำส่วนตัวเท่านั้น — ไม่ใช่ระบบสั่งออเดอร์ออนไลน์ กรุณาสั่งอาหารกับพนักงานที่โต๊ะ',
      serverView: 'ขยายตัวใหญ่ (ยื่นให้พนักงานดู)',
      clearAll: 'ล้างโน้ตทั้งหมด',
      infoSub: 'ประวัติร้าน เวลาให้บริการ นโยบาย และตั้งค่าฟีเจอร์',
      menuSettingsHeading: 'ตั้งค่าฟีเจอร์เมนู',
      notesToggleTitle: 'สมุดจดเมนูส่วนตัว (My Table Notes)',
      notesToggleDesc: 'เปิดใช้กระดาษโน้ตช่วยจดชื่อเมนูและระดับความเผ็ดไว้แจ้งพนักงาน (ไม่ใช่ระบบส่งออเดอร์ออนไลน์)',
      notesOnToast: 'เปิดใช้งานสมุดจดเมนูส่วนตัวแล้ว',
      notesOffToast: 'ปิดสมุดจดเมนูส่วนตัวแล้ว',
      itemsUnit: 'เมนู',
      filterAll: 'ทั้งหมด',
      filterPopular: '★ แนะนำ / ใหม่',
      filterGF: 'ปลอดกลูเตน (GF)',
      filterVEG: 'มังสวิรัติ (VEG)',
      filterSpicy: 'รสเผ็ด',
      searchPlaceholder: 'ค้นหาชื่อเมนู วัตถุดิบ เช่น ผัดไทย แกง เป็ด GF...',
      noResults: 'ไม่พบเมนูที่ค้นหา ลองพิมพ์ "Pad Thai", "ผัดไทย", "Curry" หรือ "GF"',
      emptyPicksTitle: 'ยังไม่ได้จดเมนูไว้',
      emptyPicksSub: 'แตะที่เมนูใดก็ได้เพื่อจดขนาด เนื้อสัตว์ และระดับความเผ็ดไว้บอกพนักงานตอนสั่งอาหาร',
      estimatedSubtotal: 'ราคารวมโดยประมาณ',
      picksDisclaimer: 'สมุดจดช่วยจำส่วนตัวเท่านั้น (ไม่ใช่ระบบสั่งออนไลน์) กรุณายืนยันราคาและข้อมูลแพ้อาหารกับพนักงาน',
      chooseSize: 'ขนาด & ราคา',
      chooseProtein: 'ตัวเลือกเนื้อสัตว์',
      chooseAddon: 'เพิ่มท็อปปิ้งพิเศษ',
      chooseSpice: 'ระดับความเผ็ด (0–5 ★)',
      spiceLevels: ['0 · ไม่เผ็ด', '1 · เผ็ดน้อย', '2 · เผ็ดกลาง', '3 · เผ็ดค่อนข้างมาก', '4 · เผ็ดมาก', '5 · เผ็ดจัดแบบไทย'],
      addedToast: 'จดลงสมุดโน้ตแล้ว',
      removedToast: 'ลบออกจากโน้ตแล้ว',
      clearedToast: 'ล้างโน้ตทั้งหมดแล้ว',
      pickBtn: 'จดไว้',
      pickedBtn: 'จดแล้ว',
      proteinBarLabel: 'ตัวเลือกเนื้อสัตว์มาตรฐาน:',
      proteinBarText: 'ไก่ · หมู · เต้าหู้ (ราคาปกติ) · เนื้อวัว +$4 · กุ้ง +$5.50 · ทะเลรวม +$7.50',
      riceNote: 'เปลี่ยนเป็นข้าวกล้องได้ (+$4.95)',
      installGuideTitle: 'บันทึกเป็นไอคอนบนหน้าจอ',
      installGuideText: 'บันทึกไอคอนโลโก้ใบตองไว้บนหน้าจอมือถือ เปิดดูเมนูได้ทันทีแม้ไม่มีอินเทอร์เน็ต',
      installIOS: 'สำหรับ iPhone / Safari: แตะปุ่มแชร์ (Share) แล้วเลือก "เพิ่มไปยังหน้าจอโฮม" (Add to Home Screen)',
      installNow: 'บันทึกไอคอนทันที',
      offlineReady: 'ใช้งานออฟไลน์ได้ (PWA)',
      dineInOnly: 'เฉพาะทานที่ร้าน · งดสั่งกลับบ้าน',
      tapPhotoZoom: 'แตะที่รูปเพื่อขยายใหญ่',
      viewPhoto: 'ดูรูปภาพ',
      zoomHint: 'แตะที่รูปเพื่อซูม · ปัดซ้าย/ขวาเพื่อดูเมนูอื่น',
      saveIconBtn: 'บันทึกไอคอน',
      installModalSub: 'เพิ่มไอคอนเมนู Bai Tong ไว้บนหน้าจอมือถือ',
      installAppLabel: 'Bai Tong Menu',
      copyMenuLink: 'คัดลอกลิงก์เมนู',
      linkCopied: 'คัดลอกลิงก์เมนูแล้ว!',
      installedToast: 'บันทึกไอคอน Bai Tong Menu เรียบร้อยแล้ว!',
      iosStep1: 'แตะปุ่มแชร์ (Share ⬆) ที่แถบด้านล่างของ Safari',
      iosStep2: 'เลื่อนลงแล้วเลือก "เพิ่มไปยังหน้าจอโฮม" (Add to Home Screen)',
      iosStep3: 'แตะ "เพิ่ม" (Add) — ไอคอนโลโก้ใบตองจะปรากฏบนหน้าจอทันที',
      androidStep1: 'แตะปุ่มเมนู (⋮) ที่มุมขวาบนของเบราว์เซอร์',
      androidStep2: 'เลือก "เพิ่มลงหน้าจอหลัก" (Add to Home screen) หรือ "ติดตั้งแอป"',
      androidStep3: 'กด "ติดตั้ง" เพื่อบันทึกไอคอนโลโก้ใบตองไว้บนหน้าจอหลัก',
      inAppHint: 'หากเปิดจาก LINE หรือ Facebook ให้คัดลอกลิงก์ไปเปิดใน Safari หรือ Chrome เพื่อบันทึกเป็นไอคอนครับ'
    }
  },

  categories: [
    {
      id: 'appetizers',
      name: { en: 'Appetizers', th: 'อาหารเรียกน้ำย่อย' },
      subtitle: { en: 'Crisp starters, skewers & fresh rolls', th: 'ของทอดกรอบ สะเต๊ะ และปอเปี๊ยะสด' },
      image: './assets/images/appetizers.jpg',
      items: [
        {
          id: 'app-spare-ribs', image: './assets/dishes/app-spare-ribs.jpg',
          name: 'Spare Ribs',
          thName: 'ซี่โครงหมูทอด',
          desc: 'Thai-style marinated crispy fried pork spare ribs served with spicy Sriracha chili sauce.',
          sizes: [{ label: 'Small (S)', price: 11.95 }, { label: 'Large (L)', price: 17.95 }],
          spicy: false, gf: false, veg: false
        },
        {
          id: 'app-crab-wontons', image: './assets/dishes/app-crab-wontons.jpg',
          name: 'Crab Wontons',
          thName: 'เกี๊ยวปูครีมชีส',
          desc: 'Crispy fried wontons filled with imitation crab meat and cream cheese, served with homemade plum sauce.',
          sizes: [{ label: 'Small (S)', price: 10.95 }, { label: 'Large (L)', price: 13.95 }]
        },
        {
          id: 'app-satay', image: './assets/dishes/app-satay.jpg',
          name: 'Satay',
          thName: 'ไก่สะเต๊ะ',
          desc: 'Chicken breasts marinated in curry and coconut milk, skewered and grilled. Served with peanut sauce and cucumber salad.',
          sizes: [{ label: 'Small · 3 pcs (S)', price: 12.95 }, { label: 'Large · 5 pcs (L)', price: 16.95 }],
          note: 'Extra skewer +$4.00 each · **Contains dairy',
          gf: true, advisory: true
        },
        {
          id: 'app-chicken-wrap', image: './assets/dishes/app-chicken-wrap.jpg',
          name: 'Chicken Wrap (Gai Hor Bai Toey)',
          thName: 'ไก่ห่อใบเตย',
          desc: 'Marinated chicken wrapped in aromatic pandan leaves, deep fried and served with homemade dipping sauce.',
          sizes: [{ label: 'Small · 3 pcs (S)', price: 14.95 }, { label: 'Large · 5 pcs (L)', price: 19.95 }],
          note: 'Extra piece +$4.50 each'
        },
        {
          id: 'app-fried-wontons', image: './assets/dishes/app-fried-wontons.jpg',
          name: 'Fried Wontons',
          thName: 'เกี๊ยวหมูทอด',
          desc: 'Crispy fried wontons stuffed with seasoned ground pork, served with plum sauce.',
          sizes: [{ label: 'Small (S)', price: 10.95 }, { label: 'Large (L)', price: 13.95 }]
        },
        {
          id: 'app-fried-tofu', image: './assets/dishes/app-fried-tofu.jpg',
          name: 'Fried Tofu',
          thName: 'เต้าหู้ทอด',
          desc: 'Golden deep-fried tofu served with homemade plum sauce sprinkled with ground peanuts.',
          sizes: [{ label: 'Small (S)', price: 10.95 }, { label: 'Large (L)', price: 13.95 }],
          veg: true
        },
        {
          id: 'app-fish-cake', image: './assets/dishes/app-fish-cake.jpg',
          name: 'Thai Fish Cake (Tod Mun Pla)',
          thName: 'ทอดมันปลา',
          desc: 'Fried fish cakes blended with sliced green beans and kaffir lime leaves, served with sweet chili cucumber sauce and crushed peanuts.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 18.95 }],
          gf: true, spicy: true
        },
        {
          id: 'app-spring-rolls', image: './assets/dishes/app-spring-rolls.jpg',
          name: 'Fried Spring Rolls',
          thName: 'ปอเปี๊ยะทอด',
          desc: 'Miniature crispy fried spring rolls filled with vermicelli noodles, carrots, and cabbage, served with plum sauce.',
          sizes: [{ label: 'Small (S)', price: 9.95 }, { label: 'Large (L)', price: 12.95 }],
          veg: true
        },
        {
          id: 'app-plate', image: './assets/dishes/app-plate.jpg',
          name: 'Appetizer Plate',
          thName: 'ออเดิร์ฟรวมมิตร',
          desc: 'A sharing trio of Thai Fish Cakes, Fried Pork Wontons, and Fried Spring Rolls with cucumber sweet chili sauce and plum sauce.',
          price: 20.95
        },
        {
          id: 'app-chicken-wings', image: './assets/dishes/app-chicken-wings.jpg',
          name: 'Chicken Wings',
          thName: 'ปีกไก่ทอดกระเทียม',
          desc: 'Crispy chicken wings marinated in garlic and soy sauce, served with sweet chili dipping sauce.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 18.95 }]
        },
        {
          id: 'app-meang-kum', image: './assets/dishes/app-meang-kum.jpg',
          name: 'Meang Kum',
          thName: 'เมี่ยงคำ',
          desc: 'Traditional lettuce wraps with shallots, peanuts, toasted coconut, limes, fresh chilies, ginger, dried shrimp, and homemade Meang Kum sauce.',
          price: 16.95,
          note: '**Sauce contains shrimp',
          advisory: true
        },
        {
          id: 'app-grilled-beef', image: './assets/dishes/app-grilled-beef.jpg',
          name: 'Grilled Beef',
          thName: 'เนื้อย่างจิ้มแจ่ว',
          desc: 'Sliced grilled New York strip steak served with homemade chili flakes, ground toasted rice, and soy dipping sauce.',
          sizes: [{ label: 'Small (S)', price: 16.95 }, { label: 'Large (L)', price: 23.95 }],
          advisory: true
        },
        {
          id: 'app-fresh-rolls', image: './assets/dishes/app-fresh-rolls.jpg',
          name: 'Fresh Rolls',
          thName: 'ปอเปี๊ยะสด',
          desc: 'Soft rice paper rolls filled with crisp vegetables, rice vermicelli noodles, BBQ pork and prawns, served with homemade peanut sauce.',
          price: 13.95,
          note: 'Gluten-free options available with tofu',
          gf: true
        },
        {
          id: 'app-pork-jerky', image: './assets/dishes/app-pork-jerky.jpg',
          name: 'Thai Pork Jerky (Moo Dade Deaw)',
          thName: 'หมูแดดเดียว',
          desc: 'Marinated deep-fried pork strips served with Thai Sriracha chili sauce.',
          sizes: [{ label: 'Small (S)', price: 12.95 }, { label: 'Large (L)', price: 16.95 }]
        },
        {
          id: 'app-grilled-pork', image: './assets/dishes/app-grilled-pork.jpg',
          name: 'Grilled Pork',
          thName: 'คอหมูย่างจิ้มแจ่ว',
          desc: 'Sliced marinated grilled pork loin served with chili flakes, ground toasted rice, and soy dipping sauce.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 20.95 }],
          advisory: true
        }
      ]
    },

    {
      id: 'soups',
      name: { en: 'Soups', th: 'ซุป & ต้มยำ' },
      subtitle: { en: 'Aromatic Tom Yum, coconut & clear broths', th: 'ต้มยำ ต้มข่า และแกงจืดรสกลมกล่อม' },
      image: './assets/images/soups.jpg',
      contextNote: {
        en: 'Tom Yum & Tom Kah: Chicken or Tofu base · Prawns +$5.50 · Seafood +$7.50',
        th: 'ต้มยำ & ต้มข่า: เลือกไก่หรือเต้าหู้ · กุ้ง +$5.50 · ทะเลรวม +$7.50'
      },
      items: [
        {
          id: 'soup-tom-yum-coconut', image: './assets/dishes/soup-tom-yum-coconut.jpg',
          name: 'Tom Yum Coconut',
          thName: 'ต้มยำน้ำข้นหมูสับ',
          desc: 'Ground pork Tom Yum infused with creamy coconut milk, straw mushrooms, kaffir lime leaves, green onions, and cilantro.',
          sizes: [{ label: 'Small (S)', price: 14.95 }, { label: 'Large (L)', price: 18.95 }],
          gf: true, spicy: true, allowSpice: true
        },
        {
          id: 'soup-tom-yum', image: './assets/dishes/soup-tom-yum.jpg',
          name: 'Tom Yum',
          thName: 'ต้มยำสมุนไพร',
          desc: 'Classic hot and sour soup simmered with straw mushrooms, lemongrass, galangal, kaffir lime leaves, green onions, and cilantro.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 17.95 }],
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
            { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
          ],
          gf: true, veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'soup-tom-kah', image: './assets/dishes/soup-tom-kah.jpg',
          name: 'Tom Kah (Coconut Soup)',
          thName: 'ต้มข่ากะทิ',
          desc: 'Velvety coconut milk soup simmered with lemongrass, straw mushrooms, kaffir lime leaves, green onions, galangal, and cilantro.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 17.95 }],
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
            { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
          ],
          gf: true, veg: true, allowSpice: true
        },
        {
          id: 'soup-tofu', image: './assets/dishes/soup-tofu.jpg',
          name: 'Tofu Soup',
          thName: 'แกงจืดเต้าหู้หมูสับ',
          desc: 'Light clear broth with soft tofu, fried garlic, seasoned ground pork, straw mushrooms, white onion, cilantro, and scallions.',
          sizes: [{ label: 'Small (S)', price: 12.95 }, { label: 'Large (L)', price: 16.95 }],
          gf: true, veg: true
        },
        {
          id: 'soup-wonton', image: './assets/dishes/soup-wonton.jpg',
          name: 'Wonton Soup',
          thName: 'เกี๊ยวน้ำหมูกุ้ง',
          desc: 'Delicate shrimp and pork wontons in light chicken and sesame broth topped with chopped scallions.',
          sizes: [{ label: 'Small (S)', price: 13.95 }, { label: 'Large (L)', price: 16.95 }]
        }
      ]
    },

    {
      id: 'salads',
      name: { en: 'Salads', th: 'ยำ & ส้มตำ' },
      subtitle: { en: 'Zesty Som Tam, Larb & chili-lime greens', th: 'ส้มตำ ลาบ น้ำตก และยำรสจัดจ้าน' },
      image: './assets/images/salads.jpg',
      items: [
        {
          id: 'sal-som-tam', image: './assets/dishes/sal-som-tam.jpg',
          name: 'Papaya Salad (Som Tam)',
          thName: 'ส้มตำไทยกุ้งสด',
          desc: 'Crisp shredded green papaya tossed with prawns, tomatoes, fresh chilies, dried shrimp, and crushed peanuts, served with fresh cabbage leaves.',
          price: 17.95, allowSpice: true
        },
        {
          id: 'sal-thai-salad', image: './assets/dishes/sal-thai-salad.jpg',
          name: 'Thai Salad',
          thName: 'สลัดแขกซอสถั่ว',
          desc: 'Green leaf lettuce, carrots, red onions, cucumber, tomato, and hard-boiled egg drizzled with homemade peanut sauce.',
          sizes: [{ label: 'Small (S)', price: 10.95 }, { label: 'Large (L)', price: 15.95 }],
          gf: true, veg: true
        },
        {
          id: 'sal-corn', image: './assets/dishes/sal-corn.jpg',
          name: 'Corn Salad',
          thName: 'ตำข้าวโพด',
          desc: 'Sweet corn tossed with shredded carrots, green beans, tomatoes, fresh chilies, and peanuts in bright lime dressing.',
          price: 17.95, allowSpice: true
        },
        {
          id: 'sal-baitong-yum', image: './assets/dishes/sal-baitong-yum.jpg',
          name: 'Baitong Yum Salad',
          thName: 'ยำใบตอง',
          desc: 'Fresh lettuce, tomatoes, red and green onions, cucumber, and cilantro tossed in tangy chili lime dressing.',
          price: 18.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'grilled-beef', en: 'Grilled Beef', th: 'เนื้อย่าง', delta: 5.00 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
            { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
          ],
          allowSpice: true
        },
        {
          id: 'sal-glass-noodle', image: './assets/dishes/sal-glass-noodle.jpg',
          name: 'Glass Noodle Salad',
          thName: 'ยำวุ้นเส้นหมูสับกุ้งสด',
          desc: 'Silky glass noodles tossed with ground pork, prawns, red onions, scallions, straw mushrooms, and cilantro in chili lime dressing.',
          price: 19.95, allowSpice: true
        },
        {
          id: 'sal-waterfall-beef', image: './assets/dishes/sal-waterfall-beef.jpg',
          name: 'Waterfall Beef',
          thName: 'น้ำตกเนื้อ / หมู',
          desc: 'Sliced grilled steak tossed with chili-lime dressing, green and red onions, cilantro, and crushed toasted rice (also available with pork).',
          price: 24.95,
          advisory: true, allowSpice: true
        },
        {
          id: 'sal-yum-tua-plu', image: './assets/dishes/sal-yum-tua-plu.jpg',
          name: 'Spicy Green Bean Salad (Yum Tua Plu)',
          thName: 'ยำถั่วพู',
          desc: 'Julienned green beans tossed with ground pork, prawns, sliced boiled eggs, toasted coconut, scallions, and fried onion in homemade chili paste dressing.',
          price: 19.95, spicy: true, allowSpice: true
        },
        {
          id: 'sal-trout', image: './assets/dishes/sal-trout.jpg',
          name: 'Trout Salad',
          thName: 'ยำปลาเทราต์กรอบ',
          desc: 'Deep-fried lightly battered trout topped with crisp green apples, ginger, green and red onions, cilantro, and peanuts in chili lime dressing.',
          price: 26.95, allowSpice: true
        },
        {
          id: 'sal-larb', image: './assets/dishes/sal-larb.jpg',
          name: 'Larb',
          thName: 'ลาบอีสาน',
          desc: 'Northeast Thailand ground meat salad with red and green onions, cilantro, chili, fresh lime juice, and crushed toasted rice, served with fresh cabbage and lettuce.',
          price: 18.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 }
          ],
          allowSpice: true
        }
      ]
    },

    {
      id: 'curries',
      name: { en: 'Curries', th: 'แกงไทย' },
      subtitle: { en: 'Rich coconut curries & aromatic herbal broths', th: 'แกงเผ็ด แกงเขียวหวาน พะแนง มัสมั่น' },
      image: './assets/images/curries.jpg',
      showStandardProteinBar: true,
      items: [
        {
          id: 'cur-roast-duck', image: './assets/dishes/cur-roast-duck.jpg',
          name: 'Roast Duck Curry',
          thName: 'แกงเผ็ดเป็ดย่างลิ้นจี่',
          desc: 'Sliced roasted half duck simmered in red curry with grape tomatoes, sweet basil, bell peppers, and lychee fruit.',
          price: 28.95, gf: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-shrimp-tamarind', image: './assets/dishes/cur-shrimp-tamarind.jpg',
          name: 'Shrimp Tamarind Curry',
          thName: 'แกงส้มชะอมกุ้ง',
          desc: 'Light, tangy, and spicy Thai tamarind broth with plump prawns, Thai spinach omelet, and mixed vegetables.',
          price: 22.95, spicy: true, badge: 'NEW ITEM', allowSpice: true
        },
        {
          id: 'cur-panang', image: './assets/dishes/cur-panang.jpg',
          name: 'Pa-Nang Curry',
          thName: 'แกงพะแนง',
          desc: 'Velvety Pa-Nang coconut curry simmered with sweet basil, bell peppers, and aromatic kaffir lime leaves.',
          price: 18.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'stewed-beef', en: 'Stewed Beef', th: 'เนื้อตุ๋น', delta: 5.00 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
            { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
          ],
          note: 'Stewed Beef +$5.00',
          gf: true, veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-salmon', image: './assets/dishes/cur-salmon.jpg',
          name: 'Salmon Curry',
          thName: 'ฉู่ฉี่ / แกงเผ็ดปลาแซลมอน',
          desc: 'Tender salmon fillet simmered in rich Thai red curry with bell peppers and fresh sweet basil.',
          price: 23.95, gf: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-jungle', image: './assets/dishes/cur-jungle.jpg',
          name: 'Jungle Curry (Kaeng Pa)',
          thName: 'แกงป่า',
          desc: 'Clear, zesty herbal broth simmered with Kaeng Pa paste, basil, galangal, bamboo shoots, ground toasted rice, green beans, bell peppers, and eggplants.',
          price: 17.95, standardProteins: true, gf: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-massaman', image: './assets/dishes/cur-massaman.jpg',
          name: 'Mus-Sa-Mun Curry',
          thName: 'แกงมัสมั่น',
          desc: 'Slow-stewed rich coconut curry with tender onions, potatoes, and roasted peanuts.',
          price: 18.95, standardProteins: true, gf: true, veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-pineapple-prawn', image: './assets/dishes/cur-pineapple-prawn.jpg',
          name: 'Pineapple Prawn Curry',
          thName: 'แกงคั่วสับปะรดกุ้ง',
          desc: 'Succulent prawns simmered with juicy pineapple chunks and cherry tomatoes in fragrant red curry.',
          price: 21.95, gf: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-green', image: './assets/dishes/cur-green.jpg',
          name: 'Green Curry',
          thName: 'แกงเขียวหวาน',
          desc: 'Vibrant green chili paste simmered with kaffir lime leaves, coconut milk, bamboo shoots, sweet basil, and bell peppers.',
          price: 18.95, standardProteins: true, gf: true, veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'cur-yellow', image: './assets/dishes/cur-yellow.jpg',
          name: 'Yellow Curry',
          thName: 'แกงกะหรี่',
          desc: 'Mild and fragrant turmeric yellow coconut curry simmered with tender potatoes and sweet onions.',
          price: 18.95, standardProteins: true, gf: true, veg: true, allowSpice: true
        },
        {
          id: 'cur-red', image: './assets/dishes/cur-red.jpg',
          name: 'Red Curry',
          thName: 'แกงเผ็ดแดง',
          desc: 'Classic red chili paste simmered with coconut milk, kaffir lime leaves, sweet basil, bamboo shoots, and bell peppers.',
          price: 18.95, standardProteins: true, gf: true, veg: true, spicy: true, allowSpice: true
        }
      ]
    },

    {
      id: 'entrees',
      name: { en: 'Entrees', th: 'อาหารจานหลัก' },
      subtitle: { en: 'Wok-fired stir-fries, basil & garlic classics', th: 'ผัดกะเพรา ไก่ทอดกระเทียม และจานผัดต้นตำรับ' },
      image: './assets/images/entrees.jpg',
      showStandardProteinBar: true,
      items: [
        {
          id: 'ent-crispy-garlic', image: './assets/dishes/ent-crispy-garlic.jpg',
          name: 'Crispy Garlic Chicken',
          thName: 'ไก่กรอบซอสกระเทียมน้ำผึ้ง',
          desc: 'Golden crispy chicken stir-fried with honey-infused garlic glaze, crisped basil leaves, and chopped red bell peppers.',
          price: 20.95, badge: 'BEST SELLER', allowSpice: true
        },
        {
          id: 'ent-golden-egg-calamari', image: './assets/dishes/ent-golden-egg-calamari.jpg',
          name: 'Golden Egg Calamari',
          thName: 'ปลาหมึกผัดไข่เค็ม',
          desc: 'Pan-fried tender squid tossed in rich salted duck egg yolk sauce with celery, bell peppers, and green & white onions.',
          price: 19.95, badge: 'NEW ITEM', allowSpice: true
        },
        {
          id: 'ent-pattaya-grill', image: './assets/dishes/ent-pattaya-grill.jpg',
          name: 'Pattaya Grill',
          thName: 'สเต็กเนื้อย่างราดซอสกะเพรา',
          desc: 'Grilled sliced NY strip steak topped with Phad-Ka-Prau-style sauce of basil, bell peppers, and garlic; served with steamed broccoli and carrots.',
          price: 27.95, advisory: true, allowSpice: true
        },
        {
          id: 'ent-cashew-chicken', image: './assets/dishes/ent-cashew-chicken.jpg',
          name: 'Cashew Nut Chicken',
          thName: 'ไก่ผัดเม็ดมะม่วงหิมพานต์',
          desc: 'Wok stir-fried with roasted chili paste, toasted cashew nuts, green bell peppers, onions, carrots, and celery.',
          price: 18.95, standardProteins: true, veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'ent-eight-angels', image: './assets/dishes/ent-eight-angels.jpg',
          name: 'Eight Angels',
          thName: 'ผัดวุ้นเส้นทรงเครื่อง',
          desc: 'Stir-fried glass noodles with prawns, squid, pork, eggs, baby corn, celery, onions, green onions, carrots, broccoli, napa cabbage, straw mushrooms, and bamboo shoots.',
          price: 18.95, allowSpice: true
        },
        {
          id: 'ent-spicy-green-bean', image: './assets/dishes/ent-spicy-green-bean.jpg',
          name: 'Spicy Green Bean',
          thName: 'ผัดพริกขิงถั่วฝักยาว',
          desc: 'Crisp green beans stir-fried in Thai chili paste, oyster sauce, and aromatic garlic.',
          price: 17.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 },
            { id: 'pork-belly', en: 'Crispy Pork Belly', th: 'หมูกรอบ', delta: 5.50 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 },
            { id: 'seafood', en: 'Seafood', th: 'ทะเลรวม', delta: 7.50 }
          ],
          note: 'With Pork Belly +$5.50',
          veg: true, spicy: true, allowSpice: true
        },
        {
          id: 'ent-spicy-eggplant', image: './assets/dishes/ent-spicy-eggplant.jpg',
          name: 'Spicy Eggplant',
          thName: 'ผัดมะเขือยาวโหระพา',
          desc: 'Tender eggplant wok-tossed with sweet basil, garlic, savory black bean sauce, and green & red bell peppers.',
          price: 17.95, standardProteins: true, veg: true, allowSpice: true
        },
        {
          id: 'ent-pad-khing', image: './assets/dishes/ent-pad-khing.jpg',
          name: 'Pad Khing (Ginger Lover)',
          thName: 'ผัดขิง',
          desc: 'Fresh julienned ginger sauteed in light soy sauce with straw mushrooms, white onions, and green onions.',
          price: 16.95, standardProteins: true, gf: true, veg: true, allowSpice: true
        },
        {
          id: 'ent-mixed-veg', image: './assets/dishes/ent-mixed-veg.jpg',
          name: 'Mixed Vegetable Deluxe',
          thName: 'ผัดผักรวมมิตร',
          desc: 'Crisp celery, baby corn, broccoli, carrots, Napa cabbage, straw mushrooms, and bamboo shoots tossed with savory oyster sauce.',
          price: 17.95, standardProteins: true, veg: true, allowSpice: true
        },
        {
          id: 'ent-seafood-curry-powder', image: './assets/dishes/ent-seafood-curry-powder.jpg',
          name: 'Stir Fried Seafood with Curry Powder',
          thName: 'ทะเลผัดผงกะหรี่',
          desc: 'Prawns, scallops, calamari, and mussels stir-fried with yellow curry powder, silky egg, celery, bell peppers, evaporated milk, and white & green onions.',
          price: 23.95, spicy: true, allowSpice: true
        },
        {
          id: 'ent-kai-jiew', image: './assets/dishes/ent-kai-jiew.jpg',
          name: 'Thai Omelet (Kai Jiew)',
          thName: 'ไข่เจียวหมูสับ / ไก่สับ',
          desc: 'Fluffy golden Thai-style omelet pan-fried with minced pork, green onions, fish sauce, and cilantro (also available with ground chicken).',
          price: 13.95
        },
        {
          id: 'ent-swimming-rama', image: './assets/dishes/ent-swimming-rama.jpg',
          name: 'Swimming Rama',
          thName: 'พระรามลงสรง',
          desc: 'Sauteed tender chicken nestled on a bed of steamed spinach, generously topped with house peanut sauce (also available with fried tofu).',
          price: 17.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'tofu', en: 'Fried Tofu', th: 'เต้าหู้ทอด', delta: 0 },
            { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 }
          ],
          gf: true, veg: true
        },
        {
          id: 'ent-pad-prik', image: './assets/dishes/ent-pad-prik.jpg',
          name: 'Pad Prik',
          thName: 'ผัดพริกเผาโหระพา',
          desc: 'Stir-fried onions, bell peppers, sweet basil, and garlic tossed with chili paste and oyster sauce.',
          price: 17.95, standardProteins: true, spicy: true, allowSpice: true
        },
        {
          id: 'ent-savory-garlic', image: './assets/dishes/ent-savory-garlic.jpg',
          name: 'Savory Garlic Delight',
          thName: 'ผัดกระเทียมพริกไทย',
          desc: 'Stir-fried with house-blended garlic and aromatic Thai white pepper.',
          price: 18.95, standardProteins: true, allowSpice: true
        },
        {
          id: 'ent-kana-moo-krob', image: './assets/dishes/ent-kana-moo-krob.jpg',
          name: 'Kana Moo Krob',
          thName: 'คะน้าหมูกรอบ',
          desc: 'Crispy golden pork belly and crisp Chinese broccoli wok-tossed with garlic and oyster sauce.',
          price: 17.95, allowSpice: true
        },
        {
          id: 'ent-pad-kra-prau', image: './assets/dishes/ent-pad-kra-prau.jpg',
          name: 'Pad Kra Prau',
          thName: 'ผัดกะเพรา',
          desc: 'Ground chicken, pork, or fried tofu wok-fired with aromatic Thai basil and bell peppers. Best when a fried egg is added.',
          price: 18.95,
          proteins: [
            { id: 'chicken', en: 'Ground Chicken', th: 'ไก่สับ', delta: 0 },
            { id: 'pork', en: 'Ground Pork', th: 'หมูสับ', delta: 0 },
            { id: 'tofu', en: 'Fried Tofu', th: 'เต้าหู้ทอด', delta: 0 },
            { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 }
          ],
          addons: [{ id: 'fried-egg', en: 'Add Over-Easy Fried Egg', th: 'เพิ่มไข่ดาว', delta: 4.50 }],
          note: 'Best with over-easy egg (+$4.50)',
          allowSpice: true
        },
        {
          id: 'ent-angry-ocean', image: './assets/dishes/ent-angry-ocean.jpg',
          name: 'Angry Ocean (Pad Talay)',
          thName: 'ผัดฉ่า / ผัดเผ็ดทะเลรวม',
          desc: 'Salmon, prawns, scallops, green mussels, and calamari stir-fried with crisp onions, bell peppers, chili paste, and sweet basil leaves.',
          price: 23.95, spicy: true, allowSpice: true
        }
      ]
    },

    {
      id: 'fish',
      name: { en: 'Whole Fish', th: 'เมนูปลาทั้งตัว' },
      subtitle: { en: 'Crispy whole trout with signature sauces', th: 'ปลาเทราต์ทอดกรอบราดซอสสูตรเด็ด' },
      image: './assets/images/fish.jpg',
      items: [
        {
          id: 'fish-white', image: './assets/dishes/fish-white.jpg',
          name: 'Deep Fried White Fish',
          thName: 'ปลาทอดน้ำปลาพริกกระเทียม',
          desc: 'Crispy whole trout drizzled with Bai Tong’s signature garlic, fish sauce, cilantro, and fresh Thai chilies sauce.',
          price: 23.95, allowSpice: true
        },
        {
          id: 'fish-garlic', image: './assets/dishes/fish-garlic.jpg',
          name: 'Garlic Fish Fry',
          thName: 'ปลาทอดกระเทียมพริกไทย',
          desc: 'Golden crispy whole trout topped with our signature blended garlic cloves sauce.',
          price: 25.95
        },
        {
          id: 'fish-trout-curry', image: './assets/dishes/fish-trout-curry.jpg',
          name: 'Crispy Trout Curry',
          thName: 'ปลาเทราต์กรอบราดพะแนง',
          desc: 'Lightly breaded whole trout generously topped with creamy Pa-Nang curry, sweet basil, and bell peppers.',
          price: 27.95, spicy: true, allowSpice: true
        },
        {
          id: 'fish-rad-prik', image: './assets/dishes/fish-rad-prik.jpg',
          name: 'Deep Fried Trout with Sweet Chili Sauce (Pla Tod Rard Prik)',
          thName: 'ปลาทอดราดพริกสามรส',
          desc: 'Whole crispy trout glazed with tangy-sweet tamarind, chilies, sweet basil, bell peppers, and garlic sauce.',
          price: 27.95, allowSpice: true
        }
      ]
    },

    {
      id: 'noodles',
      name: { en: 'Noodles', th: 'ก๋วยเตี๋ยว & เส้นผัด' },
      subtitle: { en: 'Pad Thai, Khao Soi, Boat Noodles & wok favorites', th: 'ผัดไทย ผัดซีอิ๊ว ข้าวซอย ก๋วยเตี๋ยวเรือ' },
      image: './assets/images/noodles.jpg',
      showStandardProteinBar: true,
      items: [
        {
          id: 'nd-pad-thai', image: './assets/dishes/nd-pad-thai.jpg',
          name: 'Pad Thai',
          thName: 'ผัดไทย',
          desc: 'Thin rice noodles wok-tossed in house tamarind sauce with egg, tofu, crisp bean sprouts, and ground peanuts.',
          price: 17.95, standardProteins: true, gf: true, veg: true, allowSpice: true
        },
        {
          id: 'nd-pad-see-iew', image: './assets/dishes/nd-pad-see-iew.jpg',
          name: 'Pad See-Iew',
          thName: 'ผัดซีอิ๊ว',
          desc: 'Wide rice noodles stir-fried over high heat with egg, tender broccoli, and rich sweet soy sauce.',
          price: 17.95, standardProteins: true, allowSpice: true
        },
        {
          id: 'nd-boat-noodle', image: './assets/dishes/nd-boat-noodle.jpg',
          name: 'Thai Boat Noodle',
          thName: 'ก๋วยเตี๋ยวเรือเนื้อ',
          desc: 'Thin rice noodles with beef meatballs, tender sliced beef, bean sprouts, green onion, fried garlic, and cilantro in aromatic spiced broth.',
          price: 19.95, allowSpice: true
        },
        {
          id: 'nd-baitong-special', image: './assets/dishes/nd-baitong-special.jpg',
          name: 'Bai Tong Special Noodle',
          thName: 'ก๋วยเตี๋ยวคั่วไก่ใบตอง',
          desc: 'Wide rice noodles stir-fried with egg on crisp lettuce, topped with savory preserved cabbage and green onions.',
          price: 17.95, standardProteins: true, gf: true, veg: true, allowSpice: true
        },
        {
          id: 'nd-royal-beef', image: './assets/dishes/nd-royal-beef.jpg',
          name: 'Royal Beef Noodle',
          thName: 'ก๋วยเตี๋ยวเนื้อสับทรงเครื่อง',
          desc: 'Wide rice noodles tossed with oyster sauce, marinated ground beef, onions, tomatoes, and savory tomato sauce on crisp lettuce.',
          price: 19.95, allowSpice: true
        },
        {
          id: 'nd-glass-pad-thai', image: './assets/dishes/nd-glass-pad-thai.jpg',
          name: 'Glass Noodle Pad Thai',
          thName: 'ผัดไทยวุ้นเส้น',
          desc: 'Light, low-carb bean thread glass noodles stir-fried in our house-made tamarind Pad Thai sauce.',
          price: 18.95, standardProteins: true, gf: true, allowSpice: true
        },
        {
          id: 'nd-rard-nah', image: './assets/dishes/nd-rard-nah.jpg',
          name: 'Emperor Noodle (Rard Nah)',
          thName: 'ราดหน้ายอดผัก',
          desc: 'Wide rice noodles seared with garlic and light soy sauce, ladled with velvety gravy and crisp broccoli.',
          price: 18.95, standardProteins: true, allowSpice: true
        },
        {
          id: 'nd-khao-soi', image: './assets/dishes/nd-khao-soi.jpg',
          name: 'Khao Soi',
          thName: 'ข้าวซอยเหนือ',
          desc: 'Northern Thai specialty of crispy egg noodles, shallots, lime, pickled green mustard, and sliced red onion in fragrant yellow curry coconut broth.',
          price: 18.95, standardProteins: true, spicy: true, allowSpice: true
        },
        {
          id: 'nd-sukiyaki', image: './assets/dishes/nd-sukiyaki.jpg',
          name: 'Thai Sukiyaki',
          thName: 'สุกี้แห้งโบราณ',
          desc: 'Glass noodles stir-fried with celery, spinach, Napa cabbage, and green onion, served dry with authentic Thai-style sukiyaki sauce.',
          price: 19.95, standardProteins: true, spicy: true, allowSpice: true
        },
        {
          id: 'nd-ba-mee-hang', image: './assets/dishes/nd-ba-mee-hang.jpg',
          name: 'Ba Mee Hang',
          thName: 'บะหมี่แห้งหมูแดงลูกชิ้นปลา',
          desc: 'Blanched egg noodles tossed with crispy fried garlic, fish sauce, a touch of sugar, fish balls, BBQ pork, and seasoned ground pork.',
          price: 17.95, allowSpice: true
        },
        {
          id: 'nd-pad-khi-mao', image: './assets/dishes/nd-pad-khi-mao.jpg',
          name: 'Pad Khi Mao (Drunken Noodles)',
          thName: 'ผัดขี้เมา',
          desc: 'Wide rice noodles stir-fried with egg, fresh sweet basil, bell peppers, broccoli, bamboo shoots, tomatoes, and onions.',
          price: 18.95, standardProteins: true, allowSpice: true
        }
      ]
    },

    {
      id: 'rice',
      name: { en: 'Rice & Side Orders', th: 'ข้าวผัด & เครื่องเคียง' },
      subtitle: { en: 'Crab & pineapple fried rice, jasmine & sticky rice', th: 'ข้าวผัดปู ข้าวผัดสับปะรด ข้าวสวย ข้าวเหนียว' },
      image: './assets/images/rice.jpg',
      showStandardProteinBar: true,
      contextNote: {
        en: 'Brown rice substitution available on fried rice dishes (+$4.95)',
        th: 'สามารถเปลี่ยนเป็นข้าวกล้องได้ (+$4.95)'
      },
      sections: [
        {
          id: 'rice-main',
          title: { en: 'Fried Rice Specialties', th: 'เมนูข้าวผัด' },
          items: [
            {
              id: 'rc-crab', image: './assets/dishes/rc-crab.jpg',
              name: 'Crab Fried Rice',
              thName: 'ข้าวผัดปู',
              desc: 'Sweet crab meat wok-fried with fragrant jasmine rice, egg, white onion, and green onion.',
              price: 26.95,
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-pineapple', image: './assets/dishes/rc-pineapple.jpg',
              name: 'Pineapple Fried Rice',
              thName: 'ข้าวผัดสับปะรด',
              desc: 'Jasmine rice stir-fried with juicy pineapple, egg, tomato, white onion, and green onion.',
              price: 19.95, standardProteins: true, veg: true,
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-chili', image: './assets/dishes/rc-chili.jpg',
              name: 'Chili Fried Rice',
              thName: 'ข้าวผัดพริกใบกะเพรา',
              desc: 'Thai chili-infused jasmine rice stir-fried with fragrant basil, bell pepper, and green onion.',
              price: 18.95, standardProteins: true, allowSpice: true,
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-fried-rice', image: './assets/dishes/rc-fried-rice.jpg',
              name: 'Fried Rice',
              thName: 'ข้าวผัดไทย',
              desc: 'Classic Thai jasmine fried rice wok-tossed with eggs, white & green onion, and fresh tomato.',
              price: 17.95, standardProteins: true, veg: true,
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-yellow-curry', image: './assets/dishes/rc-yellow-curry.jpg',
              name: 'Yellow Curry Fried Rice',
              thName: 'ข้าวผัดผงกะหรี่สับปะรด',
              desc: 'Fragrant yellow curry fried rice with sweet pineapple, toasted cashew nuts, white & green onion, and eggs.',
              price: 18.95, standardProteins: true, veg: true,
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-salted-egg', image: './assets/dishes/rc-salted-egg.jpg',
              name: 'Salted Egg Fried Rice',
              thName: 'ข้าวผัดไข่เค็ม',
              desc: 'Savory jasmine rice stir-fried with rich salted eggs, white & green onion, and sweet carrots.',
              price: 18.95, standardProteins: true, badge: 'NEW ITEM',
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            },
            {
              id: 'rc-salmon-garlic', image: './assets/dishes/rc-salmon-garlic.jpg',
              name: 'Salmon Garlic Fried Rice',
              thName: 'ข้าวผัดกระเทียมปลาแซลมอนทอด',
              desc: 'Aromatic garlic fried rice with red bell peppers, carrots, and green onions, crowned with a crispy deep-fried garlic salmon fillet.',
              price: 22.95, badge: 'NEW ITEM',
              addons: [{ id: 'brown-rice', en: 'Substitute Brown Rice', th: 'เปลี่ยนเป็นข้าวกล้อง', delta: 4.95 }]
            }
          ]
        },
        {
          id: 'side-orders',
          title: { en: 'Side Orders & Add-Ons', th: 'เครื่องเคียง & สั่งเพิ่ม' },
          items: [
            { id: 'sd-jasmine', image: './assets/dishes/sd-jasmine.jpg', name: 'Jasmine Rice', thName: 'ข้าวหอมมะลิ', desc: 'Steamed fragrant Thai jasmine rice.', price: 3.95, gf: true, veg: true },
            { id: 'sd-brown', image: './assets/dishes/sd-brown.jpg', name: 'Brown Rice', thName: 'ข้าวกล้อง', desc: 'Steamed wholesome brown rice.', price: 3.95, gf: true, veg: true },
            { id: 'sd-sticky', image: './assets/dishes/side-orders-group.jpg', name: 'Sticky Rice', thName: 'ข้าวเหนียว', desc: 'Traditional steamed Thai sweet glutinous rice.', price: 4.95, gf: true, veg: true },
            { id: 'sd-cucumber', image: './assets/dishes/sd-cucumber.jpg', name: 'Cucumber Salad Sliced', thName: 'อาจาดแตงกวา', desc: 'Crisp sliced cucumber in refreshing sweet-tangy Thai dressing.', price: 6.00, gf: true, veg: true },
            {
              id: 'sd-extra-meat', image: './assets/dishes/app-grilled-pork.jpg',
              name: 'Extra Meat Add-On',
              thName: 'เพิ่มเนื้อสัตว์',
              desc: 'Add an extra side portion of protein to any dish.',
              sizes: [
                { label: 'Chicken / Pork / Tofu / Veggie', price: 5.95 },
                { label: 'Beef', price: 6.95 },
                { label: 'Pork Belly', price: 7.00 },
                { label: 'Prawns', price: 7.00 },
                { label: 'Seafood', price: 9.95 },
                { label: 'Salmon', price: 9.95 },
                { label: 'Crab Meat', price: 11.95 }
              ]
            },
            { id: 'sd-fried-egg', image: './assets/dishes/ent-pad-kra-prau.jpg', name: 'Fried Egg', thName: 'ไข่ดาว', desc: 'Crispy-edged Thai-style fried egg.', price: 4.50, gf: true },
            { id: 'sd-peanut-sauce', image: './assets/dishes/sd-peanut-sauce.jpg', name: 'Peanut Sauce', thName: 'น้ำจิ้มสะเต๊ะ / ซอสถั่ว', desc: 'Side cup of rich house-made Thai peanut sauce.', price: 6.95, gf: true, veg: true },
            {
              id: 'sd-steamed-veg', image: './assets/dishes/ent-mixed-veg.jpg',
              name: 'Steamed Vegetables',
              thName: 'ผักนึ่งรวม',
              desc: 'Fresh seasonal steamed vegetables.',
              sizes: [{ label: 'Small (S)', price: 6.50 }, { label: 'Medium (M)', price: 7.50 }, { label: 'Large (L)', price: 10.50 }],
              gf: true, veg: true
            }
          ]
        }
      ]
    },

    {
      id: 'lunch',
      name: { en: 'Lunch & Combos', th: 'เมนูมื้อกลางวัน & เซตคอมโบ' },
      subtitle: { en: 'Weekday specials with soup & $18.95 Lunch Combo', th: 'เซตมื้อกลางวันสุดคุ้ม จันทร์–ศุกร์ 11:00–15:00' },
      timeBadge: { en: 'Mon–Fri · 11–3', th: 'จ.–ศ. · 11:00–15:00' },
      image: './assets/images/lunch.jpg',
      contextNote: {
        en: 'Served Mon–Fri, 11:00 AM – 3:00 PM (Not available on holidays). Weekday Lunch includes soup of the day & jasmine rice for dine-in (soup not included with takeout). Spice 0–5 stars.',
        th: 'ให้บริการ จันทร์–ศุกร์ 11:00–15:00 น. (งดวันหยุดนักขัตฤกษ์) ทานที่ร้านเสิร์ฟพร้อมซุปประจำวันและข้าวหอมมะลิ (สั่งกลับบ้านไม่รวมซุป) เลือกความเผ็ดได้ 0–5 ดาว'
      },
      combos: [
        {
          id: 'combo-lunch', image: './assets/dishes/combo-lunch.jpg',
          badge: { en: 'LUNCH COMBO · DINE-IN ONLY', th: 'เซตมื้อกลางวัน · เฉพาะทานที่ร้าน' },
          name: { en: 'Bai Tong Lunch Combo', th: 'ชุดคอมโบมื้อกลางวัน' },
          price: 18.95,
          desc: {
            en: 'Includes 2 Crispy Spring Rolls + 1 Entrée (Pad Thai, Crispy Chicken, Red Curry, or Yellow Curry — protein choice for curries) + 1 Drink (Soda, Thai Tea, or Thai Coffee; no refill). Dine-in only. No to-go.',
            th: 'ประกอบด้วย ปอเปี๊ยะทอด 2 ชิ้น + อาหารจานหลัก 1 อย่าง (ผัดไทย / ไก่กรอบ / แกงเผ็ดแดง / แกงกะหรี่) + เครื่องดื่ม 1 แก้ว (โซดา / ชาไทย / กาแฟไทย ไม่รวมรีฟิล) เฉพาะทานที่ร้าน'
          },
          sizes: [
            { label: 'Pad Thai + 2 Spring Rolls + Drink', price: 18.95 },
            { label: 'Crispy Chicken + 2 Spring Rolls + Drink', price: 18.95 },
            { label: 'Red Curry + 2 Spring Rolls + Drink', price: 18.95 },
            { label: 'Yellow Curry + 2 Spring Rolls + Drink', price: 18.95 }
          ],
          allowSpice: true
        }
      ],
      items: [
        { id: 'ln-pad-thai', image: './assets/dishes/nd-pad-thai.jpg', name: 'Pad Thai (Lunch)', thName: 'ผัดไทย (มื้อกลางวัน)', desc: 'Classic rice noodles with tamarind sauce, egg, tofu, bean sprouts, and peanuts.', price: 14.95, standardProteins: true, gf: true, veg: true, badge: 'ALL TIME FAVORITE', allowSpice: true },
        { id: 'ln-crispy-garlic', image: './assets/dishes/ent-crispy-garlic.jpg', name: 'Crispy Garlic Chicken (Lunch)', thName: 'ไก่กรอบกระเทียม (มื้อกลางวัน)', desc: 'Honey-infused garlic glaze, crispy basil leaves, and chopped red bell peppers.', price: 18.95, badge: 'BEST SELLER', allowSpice: true },
        { id: 'ln-salmon-rice', image: './assets/dishes/rc-salmon-garlic.jpg', name: 'Salmon Garlic Fried Rice (Lunch)', thName: 'ข้าวผัดกระเทียมแซลมอน (มื้อกลางวัน)', desc: 'Garlic fried rice topped with crispy deep-fried garlic salmon fillet.', price: 20.95, badge: 'NEW ITEM' },
        { id: 'ln-mixed-veg', image: './assets/dishes/ent-mixed-veg.jpg', name: 'Mixed Vegetable Deluxe (Lunch)', thName: 'ผัดผักรวมมิตร (มื้อกลางวัน)', desc: 'Assorted crisp vegetables tossed in light oyster sauce.', price: 14.95, standardProteins: true, veg: true, allowSpice: true },
        { id: 'ln-pad-see-iew', image: './assets/dishes/nd-pad-see-iew.jpg', name: 'Pad See-Iew (Lunch)', thName: 'ผัดซีอิ๊ว (มื้อกลางวัน)', desc: 'Wide rice noodles stir-fried with egg, broccoli, and sweet soy sauce.', price: 14.95, standardProteins: true, veg: true, allowSpice: true },
        { id: 'ln-pad-khi-mao', image: './assets/dishes/nd-pad-khi-mao.jpg', name: 'Pad Khi Mao (Lunch)', thName: 'ผัดขี้เมา (มื้อกลางวัน)', desc: 'Drunken wide rice noodles with egg, fresh basil, bell peppers, and vegetables.', price: 16.95, standardProteins: true, allowSpice: true },
        {
          id: 'ln-pad-kra-prau', image: './assets/dishes/ent-pad-kra-prau.jpg',
          name: 'Pad Kra Prau (Lunch)',
          thName: 'ผัดกะเพรา (มื้อกลางวัน)',
          desc: 'Stir-fried with fresh basil and bell peppers. Best with an extra fried egg.',
          price: 16.95, standardProteins: true,
          addons: [{ id: 'fried-egg', en: 'Add Fried Egg', th: 'เพิ่มไข่ดาว', delta: 4.50 }],
          note: 'Best with extra fried egg (+$4.50)',
          allowSpice: true
        },
        { id: 'ln-red-curry', image: './assets/dishes/cur-red.jpg', name: 'Red Curry (Lunch)', thName: 'แกงเผ็ดแดง (มื้อกลางวัน)', desc: 'Red chili coconut curry with bamboo shoots, basil, and bell peppers.', price: 16.95, standardProteins: true, gf: true, veg: true, spicy: true, allowSpice: true },
        {
          id: 'ln-green-bean', image: './assets/dishes/ent-spicy-green-bean.jpg',
          name: 'Stir Fried Green Bean (Lunch)',
          thName: 'ผัดพริกขิงถั่วฝักยาว (มื้อกลางวัน)',
          desc: 'Crisp green beans stir-fried in Thai chili paste and garlic.',
          price: 16.95,
          proteins: [
            { id: 'chicken', en: 'Chicken', th: 'ไก่', delta: 0 },
            { id: 'pork', en: 'Pork', th: 'หมู', delta: 0 },
            { id: 'tofu', en: 'Tofu', th: 'เต้าหู้', delta: 0 },
            { id: 'beef', en: 'Beef', th: 'เนื้อวัว', delta: 4.00 },
            { id: 'pork-belly', en: 'Crispy Pork Belly', th: 'หมูกรอบ', delta: 5.50 },
            { id: 'prawns', en: 'Prawns', th: 'กุ้ง', delta: 5.50 }
          ],
          note: 'With crispy pork belly +$5.50',
          spicy: true, allowSpice: true
        },
        { id: 'ln-fried-rice', image: './assets/dishes/rc-fried-rice.jpg', name: 'Fried Rice (Lunch)', thName: 'ข้าวผัด (มื้อกลางวัน)', desc: 'Classic Thai jasmine fried rice with egg, onion, and tomato.', price: 14.95, standardProteins: true, gf: true, veg: true },
        { id: 'ln-yellow-rice', image: './assets/dishes/rc-yellow-curry.jpg', name: 'Yellow Curry Fried Rice (Lunch)', thName: 'ข้าวผัดผงกะหรี่ (มื้อกลางวัน)', desc: 'Yellow curry fried rice with pineapple, cashews, onion, and egg.', price: 14.95, standardProteins: true, veg: true },
        { id: 'ln-cashew', image: './assets/dishes/ent-cashew-chicken.jpg', name: 'Cashew Nut Chicken (Lunch)', thName: 'ไก่ผัดเม็ดมะม่วง (มื้อกลางวัน)', desc: 'Stir-fried with roasted chili paste, cashews, bell peppers, onions, carrots, and celery.', price: 16.95, standardProteins: true, spicy: true, allowSpice: true },
        { id: 'ln-swimming-rama', image: './assets/dishes/ent-swimming-rama.jpg', name: 'Swimming Rama (Lunch)', thName: 'พระรามลงสรง (มื้อกลางวัน)', desc: 'Sauteed chicken or tofu over spinach topped with rich peanut sauce.', price: 14.95, gf: true, veg: true },
        { id: 'ln-panang', image: './assets/dishes/cur-panang.jpg', name: 'Pa-Nang Curry (Lunch)', thName: 'แกงพะแนง (มื้อกลางวัน)', desc: 'Creamy Pa-Nang coconut curry with basil, bell peppers, and kaffir lime leaves.', price: 14.95, standardProteins: true, gf: true, veg: true, spicy: true, allowSpice: true },
        { id: 'ln-savory-garlic', image: './assets/dishes/ent-savory-garlic.jpg', name: 'Savory Garlic Delight (Lunch)', thName: 'ผัดกระเทียมพริกไทย (มื้อกลางวัน)', desc: 'Wok-fried with blended garlic and Thai white pepper.', price: 14.95, standardProteins: true, allowSpice: true }
      ]
    },

    {
      id: 'happy-hour',
      name: { en: 'Happy Hour', th: 'แฮปปี้อาวร์' },
      subtitle: { en: 'Small plates, $14.95 platters, Singha & wine', th: 'ของทานเล่น ชุดคอมโบ $14.95 เบียร์สิงห์ และไวน์' },
      timeBadge: { en: 'Daily · 3–5 PM', th: 'ทุกวัน · 15:00–17:00' },
      image: './assets/images/happy-hour.jpg',
      contextNote: {
        en: 'Served 3:00 PM – 5:00 PM · Dine-in only · Beverage purchase required · Not available for take-out.',
        th: 'ให้บริการ 15:00 – 17:00 น. · เฉพาะทานที่ร้าน · ต้องสั่งเครื่องดื่มร่วมด้วย · งดสั่งกลับบ้าน'
      },
      combos: [
        {
          id: 'combo-hh', image: './assets/dishes/combo-hh.jpg',
          badge: { en: 'HAPPY HOUR COMBO · DINE-IN ONLY', th: 'ชุดแฮปปี้อาวร์คอมโบ · เฉพาะทานที่ร้าน' },
          name: { en: 'Happy Hour Appetizer Set + Beer or Wine', th: 'ชุดของว่างแฮปปี้อาวร์ + เบียร์หรือไวน์' },
          price: 14.95,
          desc: {
            en: 'Choose one trio platter paired with your choice of Beer or Wine. No substitutions across combos. Available during Happy Hour only. Dine-in only.',
            th: 'เลือกชุดของว่าง 1 เซต คู่กับเบียร์หรือไวน์ (ไม่สามารถเปลี่ยนรายการข้ามเซตได้ เฉพาะทานที่ร้านช่วง Happy Hour)'
          },
          sizes: [
            { label: 'Set 1 · Fish Cake, Spring Roll & Pork Wonton + Drink', price: 14.95 },
            { label: 'Set 2 · Chicken Wing, Spare Ribs & Moo Dad Daew + Drink', price: 14.95 },
            { label: 'Set 3 · Grilled Beef Balls, Fish Balls & Fried Tofu + Drink', price: 14.95 }
          ]
        }
      ],
      sections: [
        {
          id: 'hh-food',
          title: { en: 'Happy Hour Food', th: 'อาหารว่างแฮปปี้อาวร์' },
          items: [
            { id: 'hh-fresh-rolls', image: './assets/dishes/app-fresh-rolls.jpg', name: 'Fresh Rolls (HH)', thName: 'ปอเปี๊ยะสด', desc: 'Soft rice rolls with crisp vegetables, vermicelli, and peanut sauce.', price: 7.95, gf: true },
            { id: 'hh-fried-wontons', image: './assets/dishes/app-fried-wontons.jpg', name: 'Fried Wontons (HH)', thName: 'เกี๊ยวหมูทอด', desc: 'Crispy pork wontons served with plum sauce.', price: 8.95 },
            { id: 'hh-crab-wontons', image: './assets/dishes/app-crab-wontons.jpg', name: 'Crab Wontons (HH)', thName: 'เกี๊ยวปูครีมชีส', desc: 'Crispy imitation crab & cream cheese wontons with plum sauce.', price: 8.95 },
            { id: 'hh-spring-rolls', image: './assets/dishes/app-spring-rolls.jpg', name: 'Spring Rolls (HH)', thName: 'ปอเปี๊ยะทอด', desc: 'Golden vegetable & glass noodle spring rolls with plum sauce.', price: 8.95, veg: true },
            { id: 'hh-satay', image: './assets/dishes/app-satay.jpg', name: 'Satay (HH)', thName: 'ไก่สะเต๊ะ', desc: 'Grilled curry-marinated chicken skewers with peanut sauce & cucumber salad.', price: 9.95, gf: true },
            { id: 'hh-red-curry', image: './assets/dishes/cur-red.jpg', name: 'Red Curry (HH)', thName: 'แกงเผ็ดแดง', desc: 'Happy hour portion of classic Thai red coconut curry.', price: 10.95, gf: true, veg: true, spicy: true, allowSpice: true },
            { id: 'hh-pad-thai', image: './assets/dishes/nd-pad-thai.jpg', name: 'Pad Thai (HH)', thName: 'ผัดไทย', desc: 'Happy hour portion of Bai Tong’s signature tamarind Pad Thai.', price: 12.95, gf: true, veg: true, allowSpice: true },
            { id: 'hh-crispy-chicken', image: './assets/dishes/ent-crispy-garlic.jpg', name: 'Crispy Garlic Chicken (HH)', thName: 'ไก่กรอบกระเทียม', desc: 'Happy hour portion of honey-garlic crispy chicken with fried basil.', price: 12.95, badge: 'BEST SELLER' }
          ]
        },
        {
          id: 'hh-drinks',
          title: { en: 'Wine, Beer & Special Cocktails', th: 'ไวน์ เบียร์ และค็อกเทลพิเศษ' },
          items: [
            {
              id: 'hh-chardonnay', image: './assets/dishes/hh-wine.jpg',
              name: 'Bai Tong Chardonnay',
              thName: 'ไวน์ขาว Bai Tong Chardonnay',
              desc: 'Columbia Valley, Washington.',
              sizes: [{ label: '5 oz Glass', price: 8.00 }, { label: '8 oz Glass', price: 11.00 }]
            },
            {
              id: 'hh-cabernet', image: './assets/dishes/hh-wine.jpg',
              name: 'Bai Tong Cabernet Sauvignon',
              thName: 'ไวน์แดง Bai Tong Cabernet Sauvignon',
              desc: 'Columbia Valley, Washington.',
              sizes: [{ label: '5 oz Glass', price: 8.00 }, { label: '8 oz Glass', price: 11.00 }]
            },
            {
              id: 'hh-singha', image: './assets/dishes/hh-singha.jpg',
              name: 'Singha Beer (Thailand)',
              thName: 'เบียร์สิงห์ (ไทย)',
              desc: 'Crisp, refreshing classic Thai lager.',
              sizes: [{ label: 'Bottle', price: 5.00 }, { label: 'Draft', price: 6.00 }]
            },
            {
              id: 'hh-cocktail', image: './assets/dishes/dr-bangkok-soda.jpg',
              name: 'Special Cocktail of the Day',
              thName: 'ค็อกเทลพิเศษประจำวัน',
              desc: 'Ask your server for today’s featured Happy Hour cocktail specials.',
              priceLabel: 'Ask Server'
            }
          ]
        }
      ]
    },

    {
      id: 'drinks',
      name: { en: 'Teas & Beverages', th: 'ชา & เครื่องดื่ม' },
      subtitle: { en: 'Signature Thai iced teas, loose-leaf hot teas & sodas', th: 'ชาไทยเย็น ชาร้อนใบชาคัดพิเศษ และบางกอกโซดา' },
      image: './assets/images/drinks.jpg',
      sections: [
        {
          id: 'cold-drinks',
          title: { en: 'Bai Tong Thai Iced Tea & Cold Drinks', th: 'ชาไทยเย็น & เครื่องดื่มเย็น' },
          items: [
            {
              id: 'dr-thai-tea', image: './assets/dishes/dr-thai-tea.jpg',
              name: 'Thai Iced Tea',
              thName: 'ชาไทยเย็น (หลายรสชาติ)',
              desc: 'Authentic brewed Thai tea available in Original, tropical fruit infusions, or topped with Thai tea ice cream.',
              sizes: [
                { label: 'Original', price: 5.95 },
                { label: 'Lychee', price: 6.95 },
                { label: 'Mango', price: 6.95 },
                { label: 'Lemon', price: 6.95 },
                { label: 'Coconut', price: 6.95 },
                { label: 'Thai Ice-Cream Tea', price: 7.95 }
              ],
              badge: 'BEST SELLER'
            },
            {
              id: 'dr-thai-coffee', image: './assets/dishes/dr-thai-coffee.jpg',
              name: 'Thai Iced Coffee',
              thName: 'กาแฟโบราณเย็น',
              desc: 'Rich, aromatic traditional Thai-style iced coffee sweetened with creamy milk.',
              price: 5.95
            },
            {
              id: 'dr-bangkok-soda', image: './assets/dishes/dr-bangkok-soda.jpg',
              name: 'Bangkok Soda',
              thName: 'บางกอกโซดาผลไม้',
              desc: 'Sparkling refreshing fruit soda in your choice of Strawberry, Mango, Watermelon, or Pineapple.',
              sizes: [
                { label: 'Strawberry', price: 7.95 },
                { label: 'Mango', price: 7.95 },
                { label: 'Watermelon', price: 7.95 },
                { label: 'Pineapple', price: 7.95 }
              ]
            },
            {
              id: 'dr-juice', image: './assets/dishes/dr-bangkok-soda.jpg',
              name: 'Fruit Juices',
              thName: 'น้ำผลไม้',
              desc: 'Chilled Coconut, Apple, Mango, Lychee, or Cranberry juice. Fresh Orange Juice available at market price.',
              sizes: [
                { label: 'Coconut', price: 6.00 },
                { label: 'Apple', price: 6.00 },
                { label: 'Mango', price: 6.00 },
                { label: 'Lychee', price: 6.00 },
                { label: 'Cranberry', price: 6.00 }
              ],
              note: 'Fresh Orange Juice (Market Price)'
            },
            {
              id: 'dr-soft', image: './assets/dishes/dr-bangkok-soda.jpg',
              name: 'Soft Drinks',
              thName: 'น้ำอัดลม & ชามะนาว (รีฟิลฟรี)',
              desc: 'Coke, Diet Coke, Sprite, Root Beer, Lemonade, or Iced Tea (**Free refill**).',
              sizes: [
                { label: 'Coke', price: 4.00 },
                { label: 'Diet Coke', price: 4.00 },
                { label: 'Sprite', price: 4.00 },
                { label: 'Root Beer', price: 4.00 },
                { label: 'Lemonade', price: 4.00 },
                { label: 'Iced Tea', price: 4.00 }
              ],
              note: '**Free refill'
            },
            {
              id: 'dr-sparkling', image: './assets/dishes/dr-bangkok-soda.jpg',
              name: 'Sparkling Water',
              thName: 'น้ำแร่มีฟอง',
              desc: 'Chilled effervescent sparkling mineral water.',
              price: 4.00
            }
          ]
        },
        {
          id: 'hot-teas',
          title: { en: 'Artisan Hot Tea Selection', th: 'ชาร้อนคัดพิเศษ' },
          items: [
            { id: 'tea-jasmine', image: './assets/dishes/hot-tea.jpg', name: 'Jasmine Pearl Oolong Tea', thName: 'ชาอู่หลงไข่มุกดอกมะลิ', desc: 'Hand-rolled Dragon Phoenix pearl tea delicately infused with fresh jasmine blossoms.', price: 5.95 },
            { id: 'tea-genmaicha', image: './assets/dishes/hot-tea.jpg', name: 'Genmai Cha Green Tea', thName: 'ชาเขียวข้าวคั่วเก็นไมฉะ', desc: 'Japanese green tea blended with toasty popped rice and popcorn.', price: 3.95 },
            { id: 'tea-blueberry', image: './assets/dishes/hot-tea.jpg', name: 'White Blueberry Tea', thName: 'ชาขาวบลูเบอร์รี', desc: 'Delicate white tea from Fujian, China accented with sweet blueberries.', price: 4.95 },
            { id: 'tea-darjeeling', image: './assets/dishes/hot-tea.jpg', name: 'Darjeeling Black Tea', thName: 'ชาดำดาร์จีลิง', desc: 'Darjeeling Rhapsody second-flush summer tea from Risheehat estate.', price: 3.95 },
            { id: 'tea-mango', image: './assets/dishes/hot-tea.jpg', name: 'Mango Flavored Tea', thName: 'ชามะม่วงสุกซีลอน', desc: 'Smooth Ceylon tea infused with fragrant ripened mango.', price: 3.95 },
            { id: 'tea-chamomile', image: './assets/dishes/hot-tea.jpg', name: 'Chamomile Herbal Tea', thName: 'ชาดอกคาโมมายล์ (ไร้คาเฟอีน)', desc: 'Soothing caffeine-free golden chamomile herbal tisane.', price: 3.95 },
            { id: 'tea-earl-grey', image: './assets/dishes/hot-tea.jpg', name: 'Decaf Earl Grey', thName: 'ชาเอิร์ลเกรย์ไร้คาเฟอีน', desc: 'CO2-decaffeinated Ceylon black tea infused with citrusy bergamot.', price: 3.95 },
            { id: 'tea-lemongrass', image: './assets/dishes/hot-tea.jpg', name: 'Lemongrass Herbal Tea', thName: 'ชาตะไคร้ขิงสมุนไพร', desc: 'Aromatic dried lemongrass leaves steeped with a warming hint of ginger.', price: 4.95 }
          ]
        }
      ]
    }
  ]
};
