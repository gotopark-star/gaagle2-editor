const longSentenceLimit = document.getElementById("longSentenceLimit");
const longSentenceList = document.getElementById("longSentenceList");

const forbiddenInput = document.getElementById("forbiddenInput");
const addForbiddenBtn = document.getElementById("addForbiddenBtn");
const forbiddenList = document.getElementById("forbiddenList");
const forbiddenResultList = document.getElementById("forbiddenResultList");

const editorMemo = document.getElementById("editorMemo");

const openChatGPTBtn =
  document.getElementById("openChatGPTBtn");

const generatePromptBtn =
  document.getElementById("generatePromptBtn");

const generatedPrompt =
  document.getElementById("generatedPrompt");

const copyPromptBtn =
  document.getElementById("copyPromptBtn");

const togglePromptBtn = 
  document.getElementById("togglePromptBtn");

const promptOutputContainer = 
  document.getElementById("promptOutputContainer");

const manuscript = document.getElementById("manuscript");
const analyzeBtn = document.getElementById("analyzeBtn");
const landingMessage = document.getElementById("landingMessage");
const dashboard = document.getElementById("dashboard");
const resultHeader = document.getElementById("resultHeader");
const returnHomeBtn = document.getElementById("returnHomeBtn");
const landingSection = document.querySelector(".landing");

const wordList = document.getElementById("wordList");

const excludeInput = document.getElementById("excludeInput");
const addExcludeBtn = document.getElementById("addExcludeBtn");
const excludeList = document.getElementById("excludeList");
const excludeSearchInput = document.getElementById("excludeSearchInput");

const openCharacterBtn = document.getElementById("openCharacterBtn");
const characterModal = document.getElementById("characterModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const saveCharacterBtn = document.getElementById("saveCharacterBtn");
const characterName = document.getElementById("characterName");
const characterAlias = document.getElementById("characterAlias");
const characterFeature = document.getElementById("characterFeature");
const characterList = document.getElementById("characterList");
const characterSearchInput = document.getElementById("characterSearchInput");
const modalTitle = document.getElementById("modalTitle");

const affiliationSearchInput =
  document.getElementById("affiliationSearchInput");

const characterAffiliation =
  document.getElementById("characterAffiliation");

const clearMemoBtn = document.getElementById("clearMemoBtn");
const healthStatus = document.getElementById("healthStatus");
const healthSummary = document.getElementById("healthSummary");
const issueList = document.getElementById("issueList");

let editingCharacterIndex = null;

let excludeWords = JSON.parse(localStorage.getItem("excludeWords")) || [
  "있었다", "없었다", "있는", "없는", "했다", "하는", "말했다",
  "그리고", "그러나", "하지만"
];

let forbiddenWords = JSON.parse(localStorage.getItem("forbiddenWords")) || [];
const savedEditorMemo = localStorage.getItem("editorMemo") || "";
editorMemo.value = savedEditorMemo;

renderForbiddenWords();

let characters = JSON.parse(localStorage.getItem("characters")) || [];

renderExcludeWords();
renderCharacters();

editorMemo.addEventListener("input", () => {
  localStorage.setItem("editorMemo", editorMemo.value);
});

clearMemoBtn.addEventListener("click", () => {
  const confirmed = confirm("편집자 메모를 초기화하시겠습니까?");
  if (!confirmed) return;

  editorMemo.value = "";
  localStorage.removeItem("editorMemo");
});

togglePromptBtn.addEventListener("click", () => {
  togglePromptOutput();
});

function togglePromptOutput() {
  promptOutputContainer.classList.toggle("expanded");
  togglePromptBtn.classList.toggle("expanded");
}

function expandPromptOutput() {
  promptOutputContainer.classList.add("expanded");
  togglePromptBtn.classList.add("expanded");
}

function collapsePromptOutput() {
  promptOutputContainer.classList.remove("expanded");
  togglePromptBtn.classList.remove("expanded");
}

analyzeBtn.addEventListener("click", () => {
  const text = manuscript.value.trim();

  if (!text) {
    landingMessage.textContent = "원고를 입력해주세요.";
    return;
  }

  landingMessage.textContent = "";
  landingSection.classList.add("hidden");
  resultHeader.classList.remove("hidden");
  dashboard.classList.remove("hidden");

  analyzeRepeatedWords(text);
  analyzeLongSentences(text);
  analyzeForbiddenWords(text);

  collectIssueSentences();
  updateHealthDashboard();
});

returnHomeBtn.addEventListener("click", () => {
  location.reload();
});

function collectIssueSentences() {
  issueList.innerHTML = "";

  const issues = [];

  document.querySelectorAll("#longSentenceList li").forEach(li => {
    issues.push("[긴 문장] " + li.textContent);
  });

  document.querySelectorAll("#forbiddenResultList li").forEach(li => {
    issues.push("[금칙어] " + li.textContent);
  });

  const quoteMatches =
  manuscript.value.match(/[“"][^”"]+[”"]/g) || [];

quoteMatches.forEach(quote => {
  const innerText = quote.slice(1, -1).trim();

  if (!/[.!?…。？！]$/.test(innerText)) {
    issues.push(
      "[문장부호] " +
      quote +
      " → 대사 끝 문장부호 확인 필요"
    );
  }
});

  if (issues.length === 0) {
    issueList.innerHTML = "<li class=\"empty-message\">수정 필요 문장이 없습니다.</li>";
    return;
  }

  issues.forEach(issue => {
    const li = document.createElement("li");
    li.textContent = issue;
    issueList.appendChild(li);
  });
}

characterSearchInput.addEventListener("input", () => {
  renderCharacters();
});
affiliationSearchInput.addEventListener("input", () => { renderCharacters(); });
excludeSearchInput.addEventListener("input", () => {
  renderExcludeWords();
});

function updateHealthDashboard() {

  const repeatedCount =
    document.querySelectorAll("#wordList li").length;

  const longCount =
    document.querySelectorAll("#longSentenceList li").length;

  const forbiddenCount =
    document.querySelectorAll("#forbiddenResultList li").length;

  let punctuationCount = 0;

  const quoteMatches =
    manuscript.value.match(/[“"][^”"]+[”"]/g) || [];

  quoteMatches.forEach(quote => {

    const innerText =
      quote.slice(1, -1).trim();

    if (!/[.!?…。？！]$/.test(innerText)) {
      punctuationCount++;
    }
  });

  const difficultyScore =
    (longCount * 5) +
    (repeatedCount * 3) +
    (forbiddenCount * 3) +
    punctuationCount;

  let difficulty;

  if (difficultyScore >= 70) {
    difficulty = "🔴 매우 높음";
  }
  else if (difficultyScore >= 40) {
    difficulty = "🟠 높음";
  }
  else if (difficultyScore >= 15) {
    difficulty = "🟡 보통";
  }
  else {
    difficulty = "🟢 낮음";
  }

  healthStatus.textContent = difficulty;

  const reasons = [];

  if (longCount > 0) {
    reasons.push(`긴 문장 ${longCount}건`);
  }

  if (repeatedCount > 0) {
    reasons.push(`반복 단어 ${repeatedCount}건`);
  }

  if (forbiddenCount > 0) {
    reasons.push(`금칙어 ${forbiddenCount}건`);
  }

  if (punctuationCount > 0) {
    reasons.push(`문장부호 ${punctuationCount}건`);
  }

  if (reasons.length > 0) {
    const healthSummaryElement = document.getElementById("healthSummary");
    if (healthSummaryElement) {
      healthSummaryElement.innerHTML = reasons.map(reason => `<li>${reason}</li>`).join("");
    }
  }
}

function analyzeRepeatedWords(text) {
  wordList.innerHTML = "";

  const particles = [
    "에게서", "에게", "한테", "께서", "께",
    "으로서", "으로써", "으로", "로서", "로써", "로",
    "에서", "부터", "까지", "처럼", "보다",
    "이나", "나", "라도", "이라도", "마저", "조차",
    "은", "는", "이", "가", "의", "을", "를",
    "에", "와", "과", "랑", "하고", "도", "만"
  ];

  const characterWords = [];

  characters.forEach(character => {
    characterWords.push(character.name);

    if (character.alias) {
      const aliases = character.alias
        .split(",")
        .map(alias => alias.trim())
        .filter(alias => alias.length > 0);

      aliases.forEach(alias => {
        characterWords.push(alias);
      });
    }
  });

  const characterWordsWithParticles = [];

  characterWords.forEach(word => {
    characterWordsWithParticles.push(word);

    particles.forEach(particle => {
      characterWordsWithParticles.push(word + particle);
    });
  });

  const allExcludeWords = [...excludeWords, ...characterWordsWithParticles];

  const cleanedText = text
    .replace(/[“”"'.?!,~…—\-]/g, " ")
    .replace(/\n/g, " ");

const words = cleanedText
  .split(/\s+/)
  .map(word => word.trim())
  .filter(word => word.length >= 2)
  .map(word => normalizeWord(word, particles))
  .filter(word => word.length >= 2)
  .filter(word => !allExcludeWords.includes(word));

  const countMap = {};

  words.forEach(word => {
    countMap[word] = (countMap[word] || 0) + 1;
  });

  const sortedWords = Object.entries(countMap)
    .filter(([word, count]) => count >= 4)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20);

  if (sortedWords.length === 0) {
    wordList.innerHTML = "<li class=\"empty-message\">반복 단어가 뚜렷하게 발견되지 않았습니다.</li>";
    return;
  }

  const maxCount = sortedWords[0][1];

  sortedWords.forEach(([word, count]) => {
    const barWidth = Math.pow(count / maxCount, 2.5) * 220;
    const li = document.createElement("li");
    
    const wordLabel = document.createElement("span");
    wordLabel.textContent = `${word} : ${count}회`;
    li.appendChild(wordLabel);
    
    const bar = document.createElement("span");
    bar.className = "word-bar";
    bar.style.width = barWidth + "px";
    li.appendChild(bar);
    
    wordList.appendChild(li);
  });
}

addExcludeBtn.addEventListener("click", () => {
  const word = excludeInput.value.trim();

  if (!word) return;

  if (!excludeWords.includes(word)) {
    excludeWords.push(word);
    localStorage.setItem("excludeWords", JSON.stringify(excludeWords));
    renderExcludeWords();
  }

  excludeInput.value = "";
});

function renderExcludeWords() {
  excludeList.innerHTML = "";

  const searchKeyword = excludeSearchInput.value.trim().toLowerCase();

  const filteredWords = excludeWords.filter(word => {
    return word.toLowerCase().includes(searchKeyword);
  });

  if (filteredWords.length === 0) {
    excludeList.innerHTML = "<li class=\"empty-message\">검색 결과가 없습니다.</li>";
    return;
  }

  filteredWords.forEach(word => {
    const originalIndex = excludeWords.indexOf(word);

    const li = document.createElement("li");
    li.innerHTML = `
      ${word}
      <button onclick="deleteExcludeWord(${originalIndex})">×</button>
    `;
    excludeList.appendChild(li);
  });
}

function deleteExcludeWord(index) {
  excludeWords.splice(index, 1);
  localStorage.setItem("excludeWords", JSON.stringify(excludeWords));
  renderExcludeWords();
}

openCharacterBtn.addEventListener("click", () => {
  editingCharacterIndex = null;
  modalTitle.textContent = "캐릭터 추가";
  saveCharacterBtn.textContent = "저장";
  characterName.value = "";
  characterAlias.value = "";
  characterFeature.value = "";
  characterAffiliation.value = "";
  characterModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  characterModal.classList.add("hidden");
});

saveCharacterBtn.addEventListener("click", () => {
  const name = characterName.value.trim();
  const feature = characterFeature.value.trim();

  if (!name || !feature) {
    alert("캐릭터 이름과 특징을 모두 입력해 주세요.");
    return;
  }

  if (editingCharacterIndex === null) {
  characters.push({
    name,
    alias: characterAlias.value.trim(),
    affiliation: characterAffiliation.value.trim(),
    feature
  });
} else {
  characters[editingCharacterIndex] = {
    name,
    alias: characterAlias.value.trim(),
    affiliation: characterAffiliation.value.trim(),
    feature
  };
}

  localStorage.setItem("characters", JSON.stringify(characters));

  characterName.value = "";
  characterAlias.value = "";
  characterAffiliation.value = "";
  characterFeature.value = "";
  characterModal.classList.add("hidden");
  editingCharacterIndex = null;

  renderCharacters();
});

function renderCharacters() {
  characterList.innerHTML = "";

  const nameKeyword = characterSearchInput.value.trim();
  const affiliationKeyword = affiliationSearchInput.value.trim();

  const filteredCharacters = characters.filter(character => {
    const aliasText = character.alias || "";
    const affiliationText = character.affiliation || "";
    const featureText = character.feature || "";

    const nameMatch =
      character.name.includes(nameKeyword) ||
      aliasText.includes(nameKeyword) ||
      featureText.includes(nameKeyword);

    const affiliationMatch =
      affiliationKeyword === "" ||
      affiliationText.includes(affiliationKeyword);

    return nameMatch && affiliationMatch;
  });

  if (filteredCharacters.length === 0) {
    characterList.innerHTML = "<li class=\"empty-message\">검색 결과가 없습니다.</li>";
    return;
  }

  filteredCharacters.forEach(character => {
    const originalIndex = characters.indexOf(character);

    const li = document.createElement("li");
    li.className = "character-item";
    li.setAttribute("data-index", originalIndex);
    
    const header = document.createElement("button");
    header.className = "character-accordion-header";
    header.textContent = character.name;
    
    const content = document.createElement("div");
    content.className = "character-accordion-content";
    content.innerHTML = `
      <small>소속: ${character.affiliation || "없음"}</small><br>
      <small>별칭: ${character.alias || "없음"}</small><br>
      <small>${character.feature}</small>
      <div class="character-action-buttons" style="margin-top: 8px;">
        <button class="tag-close-button" onclick="editCharacter(${originalIndex})">수정</button>
        <button class="tag-close-button" onclick="deleteCharacter(${originalIndex})">삭제</button>
      </div>
    `;
    
    header.addEventListener("click", (e) => {
      e.preventDefault();
      header.classList.toggle("expanded");
      content.classList.toggle("expanded");
    });
    
    li.appendChild(header);
    li.appendChild(content);
    characterList.appendChild(li);
  });
}

function editCharacter(index) {
  editingCharacterIndex = index;

  modalTitle.textContent = "캐릭터 수정";
  saveCharacterBtn.textContent = "수정 저장";

  characterName.value = characters[index].name;
  characterFeature.value = characters[index].feature;
  characterAlias.value = characters[index].alias || "";
  characterAffiliation.value = characters[index].affiliation || "";
  characterModal.classList.remove("hidden");
}

function deleteCharacter(index) {
  characters.splice(index, 1);
  localStorage.setItem("characters", JSON.stringify(characters));
  renderCharacters();
}

function normalizeWord(word, particles) {
  const sortedParticles = [...particles].sort((a, b) => b.length - a.length);

  let normalized = word;

  for (const particle of sortedParticles) {
    if (normalized.endsWith(particle) && normalized.length > particle.length + 1) {
      normalized = normalized.slice(0, -particle.length);
      break;
    }
  }

  return normalized;
}

generatePromptBtn.addEventListener("click", () => {
  generatePrompt();
});

copyPromptBtn.addEventListener("click", async () => {

  await navigator.clipboard.writeText(
    generatedPrompt.value
  );

  alert("프롬프트가 복사되었습니다.");
});

function splitSentences(text) {
  const normalizedText = text
    .replace(/\r/g, "")
    .replace(/\n+/g, "\n");

  const chunks = normalizedText
    .split(/\n|(?<=[.!?。！？…])\s+/)
    .map(chunk => chunk.trim())
    .filter(chunk => chunk.length > 0);

  const sentences = [];

  chunks.forEach(chunk => {
    const parts = chunk.match(/[“"][^”"]+[”"]|[^“”".!?。！？…]+[.!?。！？…]?/g) || [];

    parts.forEach(part => {
      const cleaned = part.trim();

      if (cleaned.length > 0) {
        sentences.push(cleaned);
      }
    });
  });

  return sentences;
}

function analyzeLongSentences(text) {
  longSentenceList.innerHTML = "";

  const limit = Number(longSentenceLimit.value) || 60;
  const sentences = splitSentences(text);

  const longSentences = sentences.filter(sentence => {
    return sentence.replace(/\s/g, "").length >= limit;
  });

  if (longSentences.length === 0) {
    longSentenceList.innerHTML = "<li class=\"empty-message\">긴 문장이 발견되지 않았습니다.</li>";
    return;
  }

  longSentences.forEach(sentence => {
    const length = sentence.replace(/\s/g, "").length;
    const li = document.createElement("li");
    li.textContent = `${sentence} (${length}자)`;
    longSentenceList.appendChild(li);
  });
}

addForbiddenBtn.addEventListener("click", () => {
  const word = forbiddenInput.value.trim();

  if (!word) return;

  if (!forbiddenWords.includes(word)) {
    forbiddenWords.push(word);
    localStorage.setItem("forbiddenWords", JSON.stringify(forbiddenWords));
    renderForbiddenWords();
  }

  forbiddenInput.value = "";
});

function renderForbiddenWords() {
  forbiddenList.innerHTML = "";

  if (forbiddenWords.length === 0) {
    forbiddenList.innerHTML = "<li class=\"empty-message\">등록된 금칙어가 없습니다.</li>";
    return;
  }

  forbiddenWords.forEach((word, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${word}
      <button onclick="deleteForbiddenWord(${index})">×</button>
    `;
    forbiddenList.appendChild(li);
  });
}

function deleteForbiddenWord(index) {
  forbiddenWords.splice(index, 1);
  localStorage.setItem("forbiddenWords", JSON.stringify(forbiddenWords));
  renderForbiddenWords();
}

function analyzeForbiddenWords(text) {
  forbiddenResultList.innerHTML = "";

  if (forbiddenWords.length === 0) {
    forbiddenResultList.innerHTML = "<li class=\"empty-message\">금칙어를 먼저 등록해 주세요.</li>";
    return;
  }

  const sentences = splitSentences(text);
  const results = [];

  forbiddenWords.forEach(word => {
    sentences.forEach(sentence => {
      if (sentence.includes(word)) {
        results.push({
          word,
          sentence
        });
      }
    });
  });

  if (results.length === 0) {
    forbiddenResultList.innerHTML = "<li class=\"empty-message\">금칙어가 발견되지 않았습니다.</li>";
    return;
  }

  results.forEach(result => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${result.word}</strong> : ${result.sentence}`;
    forbiddenResultList.appendChild(li);
  });
}

function generatePrompt() {

  const manuscriptText = manuscript.value.trim();

  const repeatedWords = [];

  document
    .querySelectorAll("#wordList li")
    .forEach(li => {
      repeatedWords.push(li.textContent);
    });

  const longSentences = [];

  document
    .querySelectorAll("#longSentenceList li")
    .forEach(li => {
      longSentences.push(li.textContent);
    });

  const forbiddenSentences = [];

  document
    .querySelectorAll("#forbiddenResultList li")
    .forEach(li => {
      forbiddenSentences.push(li.textContent);
    });
const issues = [];

document.querySelectorAll("#issueList li").forEach(li => {
  issues.push(li.textContent);
});

const characterInfo = characters.map(character => {
  return `- ${character.name} / 소속: ${character.affiliation || "없음"} / 별칭: ${character.alias || "없음"} / 특징: ${character.feature}`;
});
  const prompt = `
당신은 장르문학 전문 편집자입니다.

아래 원고를 수정해 주세요.

수정 원칙

1. 반복 표현을 줄여 주세요.
2. 긴 문장 검사에 걸린 문장을 매끄럽게 다듬어 주세요.
3. 편집자 메모를 최우선으로 반영해 주세요.
4. 금칙어 문장을 자연스럽게 수정해 주세요.
5. 비문, 오탈자, 맞춤법, 조사 오류를 수정해 주세요.
6. 문장과 문장의 연결이 어색한 부분을 자연스럽게 다듬어 주세요.
7. 보조용언 띄어쓰기를 적용해 주세요.
8. 캐릭터의 말투는 유지해 주세요.
9. 수정본 전체를 출력해 주세요.

===================

반복 단어 목록

${repeatedWords.join("\n")}

===================

긴 문장 목록

${longSentences.join("\n")}

===================

금칙어 발견 문장

${forbiddenSentences.join("\n")}

===================

편집자 메모

${editorMemo.value}

===================

캐릭터 사전

${characterInfo.join("\n")}

===================

수정 필요 문장 통합 목록

${issues.join("\n")}

===================

원고 전체

${manuscriptText}
`;

  generatedPrompt.value = prompt;
  expandPromptOutput();
}

openChatGPTBtn.addEventListener("click", () => {
  window.open("https://chatgpt.com", "_blank");
});