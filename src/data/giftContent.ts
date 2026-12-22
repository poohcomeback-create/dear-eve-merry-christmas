import { GiftBoxConfig } from '../types';

export const CHRISTMAS_ASSETS = {
  heroGift: '/src/assets/images/hero_christmas_gift_1797949444783.jpg',
  tree: '/src/assets/images/pastel_christmas_tree_1797949446663.jpg',
  envelope: '/src/assets/images/secret_letter_envelope_1797949446991.jpg',
  finaleBox: '/src/assets/images/christmas_keepsake_finale_1797949446920.jpg',
} as const;

export const WELCOME_COPY = {
  heading: 'Merry Christmas, Eve 🎄',
  line1: 'ปีนี้เค้ามีของขวัญเล็ก ๆ มาให้อีฟด้วยนะ',
  line2: 'เป็นของขวัญที่เค้าตั้งใจทำเองเลย ลองเปิดดูมั้ยคั้บ?',
  cta: 'เปิดของขวัญกัน 🎁',
} as const;

export const THANK_YOU_COPY = {
  heading: 'Merry Christmas, Eve 🎄❤️',
  line1: 'ขอบคุณที่เข้ามาเป็นรอยยิ้มเล็ก ๆ ในช่วงเวลานี้นะคั้บ',
  line2: 'ไม่ว่าคำตอบของอีฟจะเป็นยังไง เค้าก็ดีใจที่ได้รู้จักอีฟนะ',
  signature: 'From: Someone who is happy to know you ♡',
} as const;

export const GIFT_BOXES: GiftBoxConfig[] = [
  {
    id: 1,
    title: 'A Little Memory',
    subtitle: 'กล่องที่ 1',
    question: 'ก่อนอื่นเลย วันนี้อีฟรู้สึกยังไงบ้างที่ได้ใช้เวลาด้วยกัน?',
    type: 'choice_with_other',
    accent: 'pink',
    boxColor: '#FDE8EC',
    lidColor: '#FAD4DC',
    ribbonColor: '#D47183',
    skipLabel: 'ข้ามคำถามนี้ก่อนก็ได้นะ',
    options: [
      { id: 'happy', label: 'มีความสุขมากเลย' },
      { id: 'fun', label: 'สนุกดีนะ' },
      { id: 'comfortable', label: 'รู้สึกสบายใจ' },
      { id: 'neutral', label: 'เฉย ๆ น้า' },
      {
        id: 'other',
        label: 'อื่น ๆ (พิมพ์คำตอบเองได้)',
        allowsCustomText: true,
        customPlaceholder: 'อยากเล่าความรู้สึกเพิ่มเติม พิมพ์ไว้ตรงนี้ได้เลยนะ...',
      },
    ],
  },
  {
    id: 2,
    title: 'Our Little Moment',
    subtitle: 'กล่องที่ 2',
    question: 'วันนี้มีช่วงเวลาไหนที่อีฟชอบเป็นพิเศษมั้ย?',
    type: 'text',
    accent: 'sage',
    boxColor: '#EAF2E8',
    lidColor: '#D5E5D2',
    ribbonColor: '#6A8D70',
    placeholder: 'เล่าให้ฟังสักนิดได้นะ ไม่ว่าจะเรื่องเล็กหรือเรื่องใหญ่เลย...',
    skipLabel: 'ข้ามคำถามนี้ก็ได้นะ',
  },
  {
    id: 3,
    title: 'Another Day?',
    subtitle: 'กล่องที่ 3',
    question: 'ถ้ามีโอกาสครั้งหน้า อีฟอยากไปใช้เวลาด้วยกันอีกมั้ย?',
    type: 'choice',
    accent: 'cream',
    boxColor: '#FBF1E3',
    lidColor: '#F5E3CB',
    ribbonColor: '#C69F58',
    skipLabel: 'ข้ามคำถามนี้ก็ได้นะ',
    options: [
      { id: 'yes', label: 'อยากสิ' },
      { id: 'sometime', label: 'ไว้มีโอกาสน้า' },
      { id: 'think', label: 'ขอคิดดูก่อน' },
      { id: 'unsure', label: 'ยังไม่แน่ใจ' },
    ],
  },
  {
    id: 4,
    title: 'Secret Message 💌',
    subtitle: 'กล่องที่ 4',
    type: 'message',
    accent: 'blush',
    boxColor: '#FCE8EA',
    lidColor: '#F6CED4',
    ribbonColor: '#C97B8A',
    letterBody:
      'ขอบคุณนะคั้บที่ให้เค้าได้เข้ามาทำความรู้จักอีฟ เค้าดีใจที่ได้คุย ได้หัวเราะ แล้วก็ได้ใช้เวลาด้วยกัน ถึงเราจะเพิ่งรู้จักกันไม่นาน แต่เค้าก็อยากค่อย ๆ เรียนรู้เรื่องราวของอีฟไปเรื่อย ๆ ไม่ต้องรีบอะไรเลยนะ ขอแค่ให้อีฟสบายใจก็พอ ❤️',
  },
  {
    id: 5,
    title: 'One Last Question ❤️',
    subtitle: 'กล่องที่ 5',
    prompt: 'มีอีกเรื่องที่เค้าอยากถามอีฟนิดนึง…',
    question: 'หลังจากวันนี้ เค้ายังขอจีบอีฟและค่อย ๆ ทำความรู้จักอีฟต่อไปได้มั้ยคั้บ?',
    type: 'choice_with_other',
    accent: 'rose',
    boxColor: '#F9E4E8',
    lidColor: '#F2CAD2',
    ribbonColor: '#BF5D72',
    skipLabel: 'ข้ามคำถามนี้ก็ได้นะ',
    options: [
      { id: 'slowly', label: 'ได้สิ ค่อย ๆ เรียนรู้กันไปนะ 🥺' },
      { id: 'go_ahead', label: 'จีบต่อได้เลยย 💗' },
      { id: 'need_time', label: 'ขอเวลาทำความรู้จักกันอีกหน่อยนะ' },
      {
        id: 'more',
        label: 'อยากบอกอะไรเค้าเพิ่มเติม (พิมพ์ข้อความได้)',
        allowsCustomText: true,
        customPlaceholder: 'อยากบอกอะไรกับเค้า พิมพ์ไว้ตรงนี้ได้อย่างสบายใจเลยนะ...',
      },
    ],
  },
];

export const FIREBASE_CONFIG_SAMPLE = `{
  "apiKey": "YOUR_FIREBASE_API_KEY",
  "authDomain": "YOUR_PROJECT_ID.firebaseapp.com",
  "projectId": "YOUR_PROJECT_ID",
  "storageBucket": "YOUR_PROJECT_ID.firebasestorage.app",
  "messagingSenderId": "YOUR_SENDER_ID",
  "appId": "YOUR_APP_ID"
}`;

export const FIRESTORE_RULES_TEMPLATE = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ป้องกันการอ่าน/เขียนทุกอย่างเป็นค่าเริ่มต้น
    match /{document=**} {
      allow read, write: if false;
    }

    function isValidId(id) {
      return id is string && id.size() <= 128 && id.matches('^[a-zA-Z0-9_\\\\-]+$');
    }

    function isSignedIn() {
      return request.auth != null;
    }

    // ตรวจสอบสิทธิ์ Admin จากคอลเล็กชัน admins/{uid} และต้องยืนยันอีเมลแล้วเท่านั้น
    // ห้ามใส่รหัสผ่าน Admin ไว้ใน Frontend เด็ดขาด
    function isAdmin() {
      return isSignedIn()
        && request.auth.token.email_verified == true
        && exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }

    function isValidAnswerItem(item) {
      return item is map
        && item.keys().hasAll(['questionTitle', 'skipped'])
        && item.keys().hasOnly(['questionTitle', 'questionText', 'selectedOption', 'customText', 'skipped'])
        && item.questionTitle is string && item.questionTitle.size() <= 120
        && item.skipped is bool
        && (!('questionText' in item) || (item.questionText is string && item.questionText.size() <= 400))
        && (!('selectedOption' in item) || (item.selectedOption is string && item.selectedOption.size() <= 200))
        && (!('customText' in item) || (item.customText is string && item.customText.size() <= 1500));
    }

    function isValidSubmission(data) {
      return data.keys().hasAll(['createdAt', 'answers'])
        && data.keys().hasOnly(['createdAt', 'answers'])
        && data.createdAt == request.time
        && data.answers is map
        && data.answers.size() <= 5
        && (!('box1' in data.answers) || isValidAnswerItem(data.answers.box1))
        && (!('box2' in data.answers) || isValidAnswerItem(data.answers.box2))
        && (!('box3' in data.answers) || isValidAnswerItem(data.answers.box3))
        && (!('box5' in data.answers) || isValidAnswerItem(data.answers.box5));
    }

    // บันทึกคำตอบของอีฟ: อนุญาตเฉพาะ create ที่ตรง schema เท่านั้น
    // อ่าน (get/list), แก้ไข และลบ ได้เฉพาะ Admin ที่ยืนยันตัวตนแล้วเท่านั้น
    match /eve_submissions/{submissionId} {
      allow create: if isValidId(submissionId) && isValidSubmission(request.resource.data);
      allow get, list, delete: if isAdmin();
      allow update: if false;
    }

    // รายชื่อ Admin จัดการผ่าน Firebase Console เท่านั้น
    match /admins/{adminUid} {
      allow read: if isSignedIn() && request.auth.uid == adminUid;
      allow write: if false;
    }
  }
}`;

export const BLUEPRINT_TEMPLATE = `{
  "entities": {
    "GiftSubmission": {
      "title": "GiftSubmission",
      "description": "คำตอบทั้งหมดจากกล่องของขวัญของอีฟ พร้อมวันที่และเวลาจากเซิร์ฟเวอร์",
      "type": "object",
      "properties": {
        "createdAt": { "type": "string", "format": "date-time" },
        "answers": {
          "type": "object",
          "description": "คำตอบแยกตามกล่อง (box1, box2, box3, box5)"
        }
      },
      "required": ["createdAt", "answers"]
    },
    "AdminUser": {
      "title": "AdminUser",
      "description": "UID ของเจ้าของเว็บไซต์ที่ได้รับสิทธิ์อ่านคำตอบ",
      "type": "object",
      "properties": {
        "email": { "type": "string", "maxLength": 200 },
        "role": { "type": "string", "enum": ["owner"] }
      },
      "required": ["email", "role"]
    }
  },
  "firestore": {
    "/eve_submissions/{submissionId}": {
      "schema": { "$ref": "#/entities/GiftSubmission" },
      "description": "เก็บคำตอบที่ส่งมาจากหน้าเกม (อ่านได้เฉพาะ Admin)"
    },
    "/admins/{adminUid}": {
      "schema": { "$ref": "#/entities/AdminUser" },
      "description": "เอกสารสิทธิ์ Admin สำหรับตรวจสอบใน firestore.rules"
    }
  }
}`;
