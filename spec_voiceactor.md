# 開発者向け仕様書　声優データベース

## 概要
### システムの目的
本システムは，声優の基本情報及び出演作品に関する情報を登録・管理することを目的とする．

### 基本機能
本システムでは，以下の5種類の基本機能を提供する．
| 機能 | 機能の概要 |
|---|---|
| 一覧表示 | 登録されている声優を一覧表示する． |
| 詳細表示 | 選択した声優の詳細情報を表示する． |
| データ追加 | 新たな声優の情報を登録する． |
| データ編集 | 登録済みの声優情報を変更する． |
| データ削除 | 不要となった声優の情報を削除する． |

### 開発方針
開発にはNode.js，Express，EJS，JavaScript，HTMLを使用する．
データはJavaScriptの変数内に記録する．
                      
## データ構造
### データの管理方法
本システムでは，JavaScriptの配列 `voiceactor` を用いてデータを管理する．
配列の各要素は1人分の声優の情報を保持するオブジェクトとする．
データはサーバの実行中にメモリ上で管理する．
データベースやファイルへの保存は行わないため，サーバを再起動するとデータは初期状態に戻る．

### データ項目
本システムで管理するデータ項目を以下に示す．
| 項目名 | プロパティ名 | データ型 | データ例 |
|---|---|---|---|
| ID | id | Number | 1 |
| 氏名 | name | String | 花江夏樹 |
| 生年月日 | birthday | String | 1991/6/26 |
| 出身地 | birthplace | String | 神奈川県 |
| 所属事務所 | agency | String | アクロスエンタテインメント |
| 活動開始年 | debutYear | Number | 2011 |
| 代表作品1 | work1 | String | 鬼滅の刃 |
| 担当キャラクター1 | character1 | String | 竈門炭治郎 |
| 代表作品2 | work2 | String | チェンソーマン |
| 担当キャラクター2 | character2 | String | ビーム |


### データの記述例
配列 `voiceactor` に格納するデータの記述例を以下に示す．
```javascript
let voiceactor = [
    {
        id: 1,
        name: "花江夏樹",
        birthday: "1991/6/26",
        birthplace: "神奈川県",
        agency: "アクロスエンタテインメント",
        debutYear: 2011,
        work1: "鬼滅の刃",
        character1: "竈門炭治郎",
        work2: "チェンソーマン",
        character2: "ビーム",
    },
];    
```

## ページ構造とページ遷移
### ページ構造
本システムは，一覧表示ページ，詳細表示ページ，新規登録ページ，編集ページの4種類のページから構成される．

#### 一覧表示ページ
登録されている声優の情報を表形式で表示する．

- 使用するファイル：`views/voiceactor.ejs`
- 表示項目：
    - ID
    - 氏名
- 操作項目：
    - 氏名をクリックして詳細表示ページに移動する．
    - 声優を追加する．

#### 詳細表示ページ
一覧表示ページで選択した声優の全データ項目を表示する．
代表作品と担当キャラクターについては，対応する情報を表の同じ行に表示する．
- 使用するファイル：`views/voiceactor_detail.ejs`
- 表示内容：全データ項目(IDを除く)   
- 操作項目：
    - 編集
    - 削除
    - 声優一覧に戻る

#### 新規登録ページ
新たな声優を登録するための入力フォームを表示する．
IDは入力項目とせず，データ追加処理の際にサーバ側で設定する．
- 使用するファイル：`public/voiceactor_new.html`
- 入力項目：全データ項目(IDを除く)
- 使用できる操作：
    - 登録
    - 一覧に戻る

#### 編集ページ
既に登録されている声優情報を変更するための入力フォームを表示する．
登録済みの声優情報を入力フォームの初期値として表示する．
IDは編集の対象としない．
- 使用するファイル：`views/voiceactor_edit.ejs`
- 表示内容：登録済みの声優情報
- 入力項目：全データ項目(IDを除く)
- 操作項目：
    - 更新
    - 詳細に戻る．

### ページ遷移図
本システムのページ遷移図を以下に示す．
```mermaid
flowchart TD
    LIST["一覧表示ページ<br/>GET /voiceactor"]
    DETAIL["詳細表示ページ<br/>GET /voiceactor/:number"]
    NEW["新規登録ページ<br/>GET /voiceactor/create"]
    EDIT["編集ページ<br/>GET /voiceactor/edit/:number"]
   
    LIST -->|氏名をクリック| DETAIL
    DETAIL -->|一覧に戻る| LIST

    LIST -->|声優を追加する| NEW
    NEW -->|一覧に戻る| LIST
    NEW -->|登録：POST /voiceactor| LIST

    DETAIL -->|編集| EDIT
    EDIT -->|詳細に戻る| DETAIL
    EDIT -->|更新：POST /voiceactor/update/:number| LIST

    DETAIL -->|削除：GET /voiceactor/delete/:number| LIST
```
なお，`:number` は配列 `voiceactor` の添字を表す．

### データ操作後の表示内容
データの追加，編集，削除を行った後は，いずれの場合も一覧表示ページに移動する．
一覧表示ページには，操作後の最新のデータを表示する．
| 操作 | 遷移先 | 表示内容 |
|---|---|---|
| データ追加 | 一覧表示ページ | 新たに登録した声優を含む一覧 |
| データ編集 | 一覧表示ページ | 編集内容が反映された一覧 |
| データ削除 | 一覧表示ページ | 削除した声優を除いた一覧 |

また，データの追加や編集を行わずに元のページに戻る場合は，以下のように遷移する．

- 新規登録ページから戻る場合は，一覧表示ページに移動する．
- 編集ページから戻る場合は，詳細表示ページに移動する．

## HTTPメソッドとリソース名一覧
リソース名の基本部分を `/voiceactor` とする．
なお，`:number` は配列 `voiceactor` の添字を表す．
| HTTPメソッド | リソース名 | 処理内容 |
|---|---|---|
| GET | `/voiceactor` | 声優の一覧表示 |
| GET | `/voiceactor/:number` | 声優の詳細表示 |
| GET | `/voiceactor/create` | 新規登録画面の表示 |
| POST | `/voiceactor` | 声優の追加 |
| GET | `/voiceactor/edit/:number` | 編集画面の表示 |
| POST | `/voiceactor/update/:number` | 声優情報の更新 |
| GET | `/voiceactor/delete/:number` | 声優の削除 |

### リソース名ごとの機能の詳細
#### 一覧表示
- HTTPメソッド：GET
- リソース名：`/voiceactor`
- 入力：なし
- 処理内容：
    - 配列 `voiceactor` の全データを取得する．
    - 取得したデータをEJSファイルに渡す．
    - ID，氏名を表形式で表示する．
    - 氏名に詳細表示ページへのリンクを設定する．
    - 新規登録ページへのリンクを設ける．
- 出力：一覧表示ページ
- 使用するファイル：
    - `app5.js`
    - `views/voiceactor.ejs`

#### 詳細表示
- HTTPメソッド：GET
- リソース名：`/voiceactor/:number`
- 入力：配列の添字 `number`
- 処理内容：
    - `req.params.number` により配列の添字を取得する．
    - 配列 `voiceactor` から指定された声優のデータを取得する．
    - 取得したデータをEJSファイルに渡す．
    - 選択した声優の全データ項目を表示する．
    - 編集，削除及び一覧表示ページへのリンクを設定する．
- 出力：詳細表示ページ
- 使用するファイル：
    - `app5.js`
    - `views/voiceactor_detail.ejs`

#### 新規登録画面の表示
- HTTPメソッド：GET
- リソース名：`/voiceactor/create`
- 入力：なし
- 処理内容：
    - 新規登録用HTMLファイル`/public/voiceactor_new.html` にリダイレクトする．
    - IDを除く項目の入力フォームを表示する．
    - 登録ボタン及び一覧表示ページへのリンクを設ける．
- 出力：新規登録ページ
- 使用するファイル：
    - `app5.js`
    - `public/voiceactor_new.html`

#### データ追加
- HTTPメソッド：POST
- リソース名：`/voiceactor`
- 入力：全データ項目(IDを除く)
- 処理内容：
    - `req.body` により入力フォームから
      送信されたデータを取得する．
    - 新たなIDを設定する．
    - 取得したデータとIDを用いて
      新たなオブジェクトを作成する．
    - `push` メソッドを用いて配列 `voiceactor`の末尾にオブジェクトを追加する．
    - 追加後のデータをEJSファイルに渡す．
- 出力：追加した声優を含む一覧表示ページ
- 使用するファイル：
    - `app5.js`
    - `public/voiceactor_new.html`
    - `views/voiceactor.ejs`

#### 編集画面の表示
- HTTPメソッド：GET
- リソース名：`/voiceactor/edit/:number`
- 入力：配列の添字 `number`
- 処理内容：
    - `req.params.number` により配列の添字を取得する．
    - 配列 `voiceactor` から指定された声優の
      データを取得する．
    - 取得したデータをEJSファイルに渡す．
    - 登録済みのデータを入力フォームの初期値として
      表示する．
    - IDは編集対象には含めない．
    - 更新ボタン及び詳細表示ページへの
      リンクを設ける．
- 出力：編集ページ
- 使用するファイル：
    - `app5.js`
    - `views/voiceactor_edit.ejs`

#### データ更新
- HTTPメソッド：POST
- リソース名：`/voiceactor/update/:number`
- 入力：
    - 配列の添字 `number`
    - データ追加時と同様の項目
- 処理内容：
    - `req.params.number` により配列の添字を取得する．
    - `req.body` により入力フォームから
      送信されたデータを取得する．
    - 配列 `voiceactor` 内の指定された
      オブジェクトの各プロパティを更新する．
    - IDは変更しない．
    - 一覧表示ページ `/voiceactor` に
      リダイレクトする．
- 出力：更新内容が反映された一覧表示ページ
- 使用するファイル：
    - `app5.js`
    - `views/voiceactor_edit.ejs`
    - `views/voiceactor.ejs`

#### データ削除
- HTTPメソッド：GET
- リソース名：`/voiceactor/delete/:number`
- 入力：配列の添字 `number`
- 処理内容：
    - `req.params.number` により配列の添字を取得する．
    - `splice` メソッドを用いて配列 `voiceactor`
      から指定されたオブジェクトを削除する．
    - 一覧表示ページ `/voiceactor` にリダイレクトする．
- 出力：削除した声優を除いた一覧表示ページ
- 使用するファイル：
    - `app5.js`
    - `views/voiceactor_detail.ejs`
    - `views/voiceactor.ejs`
