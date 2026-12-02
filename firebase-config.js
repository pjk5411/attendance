// ① Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)에서 복사한 값을 붙여넣으세요.
export const firebaseConfig = {
 apiKey: "AIzaSyDJVVabDytVjFm2Ig5-xWCVfnwy1gAXyv0",
  authDomain: "attendance-app-108dd.firebaseapp.com",
  projectId: "attendance-app-108dd",
  storageBucket: "attendance-app-108dd.firebasestorage.app",
  messagingSenderId: "891436051045",
  appId: "1:891436051045:web:26bf139a3a01caf447348c"
};

// ② 관리자(출석부를 만들고 볼 사람)의 구글 계정 이메일.
//    firestore.rules 안의 이메일과 똑같이 맞춰 주세요.
export const ADMIN_EMAILS = [
  "pjk5411@gmail.com"
];
