// 1) Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹) 에서 복사한 값을 붙여 넣으세요.
export const firebaseConfig = {
  apiKey: "AIzaSyBGXer2eQrXypd8COok-rfNtN7uMg02iKk",
  authDomain: "digitalstorytelling2026-37991.firebaseapp.com",
  projectId: "digitalstorytelling2026-37991",
  storageBucket: "digitalstorytelling2026-37991.firebasestorage.app",
  messagingSenderId: "343295647507",
  appId: "1:343295647507:web:3e64903ce5a3d36e6544e6"
};

// 2) 관리자 구글 계정. firestore.rules 에도 똑같이 적어야 합니다.
export const TEACHER_EMAIL = "hyhyyoun@gmail.com";

// 작품 목록 (화면 순서)
export const GROUPS = [
  { id: "g3", no: 3, t: "너 없는 하루", sub: "", rt: "7분 16초", by: "김기범 · 신채영 · 이예림" },
  { id: "g7", no: 7, t: "2076", sub: "빛에 가격이 붙는 미래", rt: "5분", by: "김기환 · 김선재 · 박소민 · 조연우" },
  { id: "g1", no: 1, t: "터치", sub: "Touch", rt: "10분", by: "강수연 · 연서현 · 이수연 · 황승은" },
  { id: "g2", no: 2, t: "인포메이트", sub: "", rt: "6분 30초", by: "김도연 · 한주희 · 이채윤 · 강지원" },
  { id: "g4", no: 4, t: "오늘도 애드페이 중", sub: "굿애프터눈 굿이브닝 앤 굿나잇", rt: "5분 11초", by: "김비한 · 김유진 · 김주현 · 윤태승 · 이경민" },
  { id: "g5", no: 5, t: "녹는 동안", sub: "While It Melts", rt: "12분 13초", by: "김자연 · 문예지 · 이효진 · 최민정" },
  { id: "g6", no: 6, t: "202호", sub: "", rt: "6분", by: "고현민 · 김이준 · 맹서연 · 튀린" }
];

export const CRITERIA = [
  { k: "c1", t: "주제의식" },
  { k: "c2", t: "미래 시나리오" },
  { k: "c3", t: "스토리·전달력" },
  { k: "c4", t: "연출·완성도" }
];

export const MAX_LINE = 30;               // 한줄평 글자 수
export const WEIGHT = { teacher: 0.8, peer: 0.2 };  // 최종 점수 비율
export const SDK = "https://www.gstatic.com/firebasejs/11.0.2";
