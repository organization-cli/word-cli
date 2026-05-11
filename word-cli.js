#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

// 현재 위치 기준 cli 폴더 경로
const CLI_FOLDER = path.join(process.cwd(), "cli");

// cli 폴더 없으면 생성
if (!fs.existsSync(CLI_FOLDER)) {
  fs.mkdirSync(CLI_FOLDER, { recursive: true });
}

// JSON 파일 경로
const WORD_FILE = path.join(CLI_FOLDER, "words.json");

// 단어장 불러오기
let wordList = [];
if (fs.existsSync(WORD_FILE)) {
  wordList = JSON.parse(fs.readFileSync(WORD_FILE, "utf8"));
}

// 입력 파라미터
const [, , command, ...args] = process.argv;

// 유틸 함수: 단어 저장
function saveWords() {
  fs.writeFileSync(WORD_FILE, JSON.stringify(wordList, null, 2));
}

// 도움말
function printHelp() {
  console.log(`
사용법:
- add [한국어] [영어]     : 단어 추가
- all                     : 전체 단어 조회
- delete [단어]            : 단어 삭제 (한국어/영어 모두 가능)
- up [단어]                : 입력 단어 대문자 출력
- down [단어]              : 입력 단어 소문자 출력
- find [검색어]            : 단어 검색 (부분 포함 검색 가능)
                             예) find 사 → 사랑 / 회사 / 사과
- -help                   : 도움말
  `);
}

switch (command) {
  case "add": {
    if (args.length !== 2) {
      console.log("사용법: add [한국어] [영어]");
      break;
    }
    const [kor, eng] = args;
    if (wordList.some((w) => w.kor === kor || w.eng === eng)) {
      console.log("이미 존재하는 단어입니다.");
      break;
    }
    wordList.push({ kor, eng });
    saveWords();
    console.log(`단어 추가됨: ${kor} = ${eng}`);
    break;
  }

  case "all": {
    if (wordList.length === 0) {
      console.log("단어장이 비어 있습니다.");
    } else {
      console.log("📚 전체 단어장:");
      wordList.forEach((w) => console.log(`${w.kor} = ${w.eng}`));
    }
    break;
  }

  case "delete": {
    if (args.length !== 1) {
      console.log(" 사용법: delete [한국어 or 영어]");
      break;
    }
    const delWord = args[0];
    const initialLen = wordList.length;
    wordList = wordList.filter((w) => w.kor !== delWord && w.eng !== delWord);
    if (wordList.length < initialLen) {
      saveWords();
      console.log(`단어 삭제됨: ${delWord}`);
    } else {
      console.log(" 해당 단어를 찾을 수 없습니다.");
    }
    break;
  }

  case "up":
    if (args.length === 0) {
      console.log(" 사용법: up [단어]");
    } else {
      console.log(args.join(" ").toUpperCase());
    }
    break;

  case "down":
    if (args.length === 0) {
      console.log(" 사용법: down [단어]");
    } else {
      console.log(args.join(" ").toLowerCase());
    }
    break;

  case "find": {
    if (args.length !== 1) {
      console.log("사용법: word find [검색어]");
      break;
    }

    // 공백 제거 + 소문자 변환
    const query = args[0].trim().toLowerCase();

    if (!query) {
      console.log("검색어를 입력해주세요.");
      break;
    }

    const results = wordList.filter(
      (w) =>
        w.kor.toLowerCase().includes(query) ||
        w.eng.toLowerCase().includes(query),
    );

    if (results.length === 0) {
      console.log("일치하는 단어가 없습니다.");
      break;
    }

    console.log(`"${args[0].trim()}" 검색 결과:`);

    results.forEach((w) => {
      console.log(`${w.kor} = ${w.eng}`);
    });

    break;
  }

  case "-help":
    printHelp();
    break;

  default:
    console.log(" 알 수 없는 명령어입니다.");
    printHelp();
}
