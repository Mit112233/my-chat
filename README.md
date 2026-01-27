# My Chat

# React + TypeScript + Vite
## 概要
React + TypeScript + Vite を用いて作成した、シンプルなチャットアプリケーションです。  
フロントエンド開発の学習を目的として、コンポーネント設計や状態管理を意識しながら実装しました。

---

## 開発目的
- React + TypeScript を用いたフロントエンド開発の理解を深めるため
- コンポーネント分割や状態管理の基礎を学ぶため
- ユーザー操作に応じた画面更新（チャット表示）を実装する経験を積むため
- Vite を用いたモダンなフロントエンド開発環境に慣れるため

---

## 主な機能
- メッセージの入力・送信
- チャット履歴の表示
- React コンポーネントによる画面構成
- TypeScript による型安全な実装

※ 学習用アプリケーションのため、機能はシンプルに構成しています。

---

## 使用技術
- フレームワーク：React
- 言語：TypeScript
- ビルドツール：Vite
- スタイル：CSS
- 開発補助：ESLint

---

## ディレクトリ構成
```text
my-chat/
├── public/ # 静的ファイル
├── src/
│ ├── components/ # UIコンポーネント
│ ├── App.tsx # アプリケーションのルートコンポーネント
│ └── main.tsx # エントリーポイント
├── index.html # HTMLテンプレート
├── package.json # パッケージ管理
├── tsconfig.json # TypeScript設定
├── vite.config.ts # Vite設定
└── eslint.config.js # ESLint設定
```

---

## 学習を通して得たこと
- React におけるコンポーネント設計の基礎
- useState を用いた状態管理
- TypeScript による型定義の重要性
- ユーザー入力に応じた動的なUI更新の実装方法
- フロントエンド開発の基本的な構成理解

---

## 補足
本アプリケーションは個人学習用として作成したものであり、  
今後は以下のような機能追加も検討しています。

- メッセージの永続化（API / DB連携）
- ユーザー識別機能
- WebSocket を用いたリアルタイム通信

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },

])
```
