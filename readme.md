# word-cli

자주 사용하는 단어를 저장하는 단어장을 터미널에서 관리하는 CLI 도구입니다.

---

## 설치

```bash
npm install
chmod +x src/index.js
npm link # word 명령어 전역 등록
```

> `npm link` 이후 어디서든 `word` 명령어로 사용할 수 있습니다.

---

## 사용법

```bash
word [명령어] [인자]
```

---

## 기능

### 단어 추가

```bash
word add [한국어] [영어]
```

```bash
word add 사랑 love
# 단어 추가됨: 사랑 = love
```

---

### 전체 단어 조회

```bash
word all
```

```bash
# 전체 단어장:
# 사랑 = love
# 사과 = apple
```

---

### 단어 검색

부분 포함 검색을 지원합니다. 한국어/영어 모두 검색 가능합니다.

```bash
word find [검색어]
```

```bash
word find 사
# "사" 검색 결과:
# 사랑 = love
# 사과 = apple
# 회사 = company
```

---

### 단어 삭제

한국어 또는 영어로 삭제할 수 있습니다.

```bash
word delete [한국어 or 영어]
```

```bash
word delete 사랑
# 단어 삭제됨: 사랑
```

---

### 대문자 변환

```bash
word up [단어]
```

```bash
word up hello world
# HELLO WORLD
```

---

### 소문자 변환

```bash
word down [단어]
```

```bash
word down HELLO WORLD
# hello world
```

---

### 도움말

```bash
word -help
```

---

## 데이터 저장 위치

단어 데이터는 명령어를 실행한 위치의 `cli/words.json` 파일에 저장됩니다.

```
프로젝트 루트/
├── cli/
│   └── words.json  ← 단어 데이터 자동 생성
└── src/
    └── index.js
```

---

## 전역 등록 해제

```bash
npm unlink -g word
```
