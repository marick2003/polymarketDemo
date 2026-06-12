# Git 團隊操作與協作準則 (Git Collaboration Guidelines)

這份文件定義了我們團隊在使用 Git 進行版本控制時的標準作業流程 (SOP)，以確保程式碼庫的穩定性、可讀性以及團隊協作的效率。

## 1. 分支策略 (Branching Strategy)

我們採用簡化的 GitHub Flow / Git Flow 混合模式：

*   **`main` (或 `master`)**: 生產環境 (Production) 程式碼，必須永遠保持可部署、穩定的狀態。**禁止直接 commit 到此分支**。
*   **`develop`** (若專案較大可採用): 開發主分支，包含下一次發佈的最新功能。
*   **`feature/<功能名稱>`**: 新功能開發分支。
    *   來源：`main` (或 `develop`)
    *   範例：`feature/login-page`, `feature/add-payment-gateway`
*   **`bugfix/<問題名稱>`** 或 **`hotfix/<問題名稱>`**: 錯誤修復分支。
    *   來源：發現 Bug 的分支 (通常是 `main` 或 `develop`)
    *   範例：`bugfix/header-layout`, `hotfix/api-crash`

## 2. Commit 訊息規範 (Commit Message Convention)

我們遵循 [Conventional Commits](https://www.conventionalcommits.org/) 規範，這有助於自動生成 Changelog 並讓其他開發者快速理解改動目的。

**格式：**
```
<type>(<scope>): <subject>

<body>
```

**常用的 Type：**
*   `feat`: 新增或修改功能 (Feature)
*   `fix`: 修復 Bug
*   `docs`: 文件修改 (Documentation)
*   `style`: 程式碼格式修改 (不影響邏輯，如空白、格式化、缺少分號等)
*   `refactor`: 程式碼重構 (既不是新增功能，也不是修復 Bug)
*   `perf`: 改善效能的程式碼修改
*   `test`: 新增或修改測試
*   `chore`: 建置過程或輔助工具的變動 (如更新依賴套件、修改設定檔)

**範例：**
*   `feat(auth): 新增 Google 登入功能`
*   `fix(ui): 修正首頁在手機版跑版的問題`
*   `chore: 更新 eslint 相關套件`

## 3. 開發與提交流程 (Workflow)

1.  **確保本地分支為最新狀態**
    ```bash
    git checkout main
    git pull origin main
    ```
2.  **建立並切換至新的開發分支**
    ```bash
    git checkout -b feature/your-feature-name
    ```
3.  **進行開發與 Commit**
    *   保持 Commit 的粒度適中，一個 Commit 最好只做一件邏輯上的事情。
    *   **重要：** 提交前請確保程式碼已通過 Linter (如 ESLint) 與 Formatter (如 Prettier) 的檢查 (建議設定 Husky + lint-staged 在 commit 前自動執行)。
    ```bash
    git add .
    git commit -m "feat(module): your clear message"
    ```
4.  **推送至遠端倉庫**
    ```bash
    git push -u origin feature/your-feature-name
    ```
5.  **建立 Pull Request (PR)**
    *   在 GitHub/GitLab 上建立 PR，目標分支為 `main` (或 `develop`)。

## 4. Pull Request (PR) 與 Code Review 規範

*   **PR 標題與描述**：標題應簡明扼要 (可延續 Commit 格式)。描述需清楚說明這個 PR 解決了什麼問題、新增了什麼功能，以及是否有需要特別注意的地方。
*   **PR 範圍 (Scope)**：一個 PR 盡量保持單一目的且改動不要過大 (建議不超過 300-500 行改動)，這樣 Reviewer 比較容易審查。
*   **Code Review**：
    *   所有合併至 `main` 的 PR 都**至少需要 1 位團隊成員的 Approve**。
    *   Reviewer 應注重程式碼架構、邏輯正確性、命名規範及效能，而非僅是格式 (格式應交由工具處理)。
    *   收到回饋後，請在同一個分支進行修改並再次 Push，PR 會自動更新。

## 5. 衝突解決 (Conflict Resolution)

當 PR 出現衝突 (Conflicts) 時，由**提交 PR 的開發者**負責解決。

1.  切換到你的開發分支。
2.  將目標分支 (如 `main`) 的最新程式碼合併或 Rebase 進來：
    ```bash
    git fetch origin
    git merge origin/main
    # 或推薦使用 rebase 保持線圖乾淨: git rebase origin/main
    ```
3.  手動解決衝突，確保專案能正常運作且測試通過。
4.  完成後重新 Commit 並 Push (`git push --force` 若使用 rebase)。

## 6. 其他好習慣

*   **不要把密碼、API Key 或環境變數 (`.env`) 提交到 Git**。
*   利用 `.gitignore` 排除不必要的檔案 (如 `node_modules`, `.DS_Store`, 編譯後的檔案等)。
*   遇到緊急線上問題 (Hotfix) 時，請依照流程建立 `hotfix/*` 分支修復，不要慌亂直接改 `main`。
