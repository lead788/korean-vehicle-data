# korean-vehicle-data — 차량 제원·부품 정보 (Korean vehicle catalog, emission and parts data)

[![npm](https://img.shields.io/npm/v/korean-vehicle-data.svg)](https://www.npmjs.com/package/korean-vehicle-data) [![license](https://img.shields.io/npm/l/korean-vehicle-data.svg)](LICENSE)

[![차량 제원·부품 정보 — 에이픽 API](https://raw.githubusercontent.com/lead788/korean-vehicle-data/main/assets/hero.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

**차량 목록, 차종별 정보, 배출가스 인증, 부품 품번을 조회하는 Node.js 라이브러리.**

**Korean vehicle catalog, model info, emission certification and parts number lookup.**

> **지금 무료로 시작하세요 / Start free now** — [에이픽 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) 한 번이면 무료 포인트로 바로 호출해 볼 수 있고, 더 쓰고 싶을 때만 충전하면 됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) and call the API right away with free points; top up only when you need more.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

Zero dependencies · Node.js 18+ · TypeScript types included · ESM and CommonJS

[에이픽 사이트 Site](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [인증키 발급 Get a key](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [개발가이드 Guide](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [REST 연동 가이드 REST guide](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [전체 API All APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**
>
> This is one feature of [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data). **One API key gives you every APICK API — account and ID checks, business and corporate data, registry, vehicles, real estate, parcel tracking, OCR and AI generation.**

## 개요 / Overview

`korean-vehicle-data`는 에이픽(APICK) REST API 중 **차량 제원·부품 정보** 기능을 Node.js 에서 바로 호출하도록 감싼 의존성 없는 클라이언트입니다. 차량 목록, 차종별 정보, 배출가스 인증, 부품 품번을 조회하는 Node.js 라이브러리.

- 제공 함수 5개: `listVehicles()`, `getVehicleModelInfo()`, `getVehicleEmission()`, `searchVehicleParts()`, `getVehiclePart()`.
- 대표 함수 `listVehicles()` — 차량목록 조회 (필수 입력: -).
- 요청과 응답은 JSON 입니다. 인증키는 `APICK_API_KEY` 환경변수 또는 `{ apiKey }` 옵션으로 넘깁니다.
- 요금이 차감되지 않는 `{ test: true }` 체험 호출과, 요금 없는 오류 응답을 제공합니다.

`korean-vehicle-data` is a zero-dependency Node.js client for the **Korean vehicle catalog, emission and parts data** feature of the APICK REST API. Korean vehicle catalog, model info, emission certification and parts number lookup.

- 5 functions: `listVehicles()`, `getVehicleModelInfo()`, `getVehicleEmission()`, `searchVehicleParts()`, `getVehiclePart()`.
- Main function `listVehicles()` — Vehicle list lookup (required input: -).
- Requests and responses are JSON. Pass the API key with the `APICK_API_KEY` environment variable or the `{ apiKey }` option.
- A free `{ test: true }` mode returns a fixed sample response without charging points; error responses are never charged.

| 함수 Function | 하는 일 | What it does | 요금 Price |
| --- | --- | --- | --- |
| `listVehicles()` | 차량목록 조회 | Vehicle list lookup | 15P |
| `getVehicleModelInfo()` | 차종별 차량정보 조회 | Vehicle information by model lookup | 30P |
| `getVehicleEmission()` | 배출가스 인증정보 조회 | Emission certification information lookup | 30P |
| `searchVehicleParts()` | 차량 부품정보 조회 | Vehicle part information lookup | 40P |
| `getVehiclePart()` | 차량 부품 품번 조회 | Vehicle part number lookup | 40P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. / Points are charged per successful call; error responses are free. 자세한 단가는 [개발가이드](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에 있습니다. / Full pricing is in the [developer guide](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data).

## 30초 시작 / Quick start

```bash
npm install korean-vehicle-data
```

```js
const { listVehicles } = require('korean-vehicle-data');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
// Pass the API key via the APICK_API_KEY environment variable or the { apiKey } option.
const result = await listVehicles({ maker: 'sample-maker', model: 'sample-model' });
console.log(result.data);
```

[![차량목록 조회 호출 코드와 응답 샘플](https://raw.githubusercontent.com/lead788/korean-vehicle-data/main/assets/sample.png)](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

## 에이픽 인증키 발급받기 / Get an APICK API key

[![가입부터 첫 호출까지 4단계](https://raw.githubusercontent.com/lead788/korean-vehicle-data/main/assets/flow.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다. / Sign up at [APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data). No approval or contract is needed, and free points are granted on sign-up.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)의 내 정보에서 API 인증키를 발급받아 복사합니다. / After logging in, copy your API key from [My page](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data).
3. 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다. / Store it in an environment variable instead of hard-coding it.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. / The same key works for every APICK API. [시작하기 가이드 Getting started](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

## 먼저 요금 없이 체험하기 / Try it for free first

[![무료 포인트와 무료 체험 안내](https://raw.githubusercontent.com/lead788/korean-vehicle-data/main/assets/free-start.png)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

`{ test: true }` 옵션(또는 REST 주소 끝의 `/test`)을 주면 포인트가 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다. / With `{ test: true }` (or `/test` at the end of a REST path) you get a fixed sample response and no points are charged. The values are format examples, not real lookup results.

```js
await listVehicles({ maker: 'sample-maker', model: 'sample-model' }, { test: true });
```

```bash
node -e "require('korean-vehicle-data').listVehicles({'maker':'sample-maker','model':'sample-model'}, { test: true }).then(console.log)"
```

## REST API 로 직접 호출하기 / Call the REST API directly

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app`, 인증은 `Authorization: Bearer <인증키>` 헤더입니다. / You can call it from any language over HTTP. Base URL `https://apick.app`, authentication via the `Authorization: Bearer <API key>` header.

**차량목록 조회 / Vehicle list lookup** — 요금 없이 먼저 확인(`/test`) / free check first (`/test`):

```bash
curl -X POST https://apick.app/rest/vehicle_catalog/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maker":"sample-maker","model":"sample-model"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다. / For a real call, drop `/test` from the URL:

```bash
curl -X POST https://apick.app/rest/vehicle_catalog \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maker":"sample-maker","model":"sample-model"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다. / Success returns JSON (or a PDF file); errors return an HTTP status and `error` details, and are not charged.
- 모든 입력값·응답 예시·오류 코드는 [차량목록 조회 개발가이드](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에 있습니다. / Every input, response example and error code is in the [developer guide](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data).

## 사용법 / Usage

함수마다 호출 방법, 입력값(한국어·영어 설명), 응답 샘플, 응답 필드, 오류를 정리했습니다. / For each function: how to call it, inputs (Korean and English descriptions), a sample response, response fields and errors.

### `listVehicles(input, options?)` — 차량목록 조회 / Vehicle list lookup

- **하는 일 / Purpose**: 차량목록 조회 / Vehicle list lookup. REST `POST /rest/vehicle_catalog`, 15P / 15 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { listVehicles } = require('korean-vehicle-data');
const result = await listVehicles({ maker: 'sample-maker', model: 'sample-model' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `maker` | string | 선택 / Optional | 브랜드입니다. 예: `테슬라`, `현대`, `BMW`. 영문 표기(`Tesla`, `Hyundai`)와 `(주)` 같은 꼬리 표기도 받습니다. | Brand. Example: `테슬라`, `현대`, `BMW`. English names (`Tesla`, `Hyundai`) and suffixes such as `(주)` are also accepted. |
| `model` | string | 선택 / Optional | 차명입니다. 예: `모델 Y`, `K5`. 영문 차명(`Model Y`)도 표준 차명으로 바꿔 찾습니다. | Model name. Example: `모델 Y`, `K5`. English model names (`Model Y`) are also converted to the standard model name for lookup. |
| `modelYear` | string | 선택 / Optional | 연식입니다. `2026`, `26`, `26년식` 형식을 받습니다. | Model year. Accepts the formats `2026`, `26`, `26년식`. |
| `trim` | string | 선택 / Optional | 등급입니다. 예: `프리미엄 rwd`, `Premium RWD`. 한글·영문 표기를 같은 등급으로 비교합니다. | Trim. Example: `프리미엄 rwd`, `Premium RWD`. Korean and English spellings are compared as the same trim. |
| `specId` | integer | 선택 / Optional | 제원관리번호(목록의 `제원관리번호`)입니다. 넣으면 그 한 건만 돌려주며 다른 조건은 무시합니다. | Specification management number (`제원관리번호` in the list). If provided, only that one record is returned and other conditions are ignored. |
| `tireOnly` | boolean | 선택 / Optional | `true`면 타이어 규격이 있는 차량만 돌려줍니다. | If `true`, returns only vehicles that have a tire size. |
| `limit` | integer | 선택 / Optional | 한 번에 돌려줄 최대 건수입니다. 기본 1,000, 최대 10,000입니다. | Maximum number of items to return at once. Default 1,000, maximum 10,000. |
| `offset` | integer | 선택 / Optional | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣어 이어 조회합니다. | Number of items to skip. Default 0. Pass the `다음오프셋` from the response as is to continue the lookup. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "차량목록": [
      {
        "제원관리번호": 13571,
        "제조사": "테슬라",
        "차명": "모델 Y",
        "연식": 2026,
        "등급": "l",
        "항목수": 10,
        "타이어있음": true,
        "전륜타이어": "255/45R19",
        "후륜타이어": "255/45R19"
      },
      {
        "제원관리번호": 13575,
        "제조사": "테슬라",
        "차명": "모델 Y",
        "연식": 2025,
        "등급": "프리미엄 rwd",
        "항목수": 9,
        "타이어있음": false
      }
    ],
    "총건수": 2,
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 35,
    "pl_id": -1
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "차량": {
      "제원관리번호": 13571,
      "제조사": "테슬라",
      "차명": "모델 Y",
      "연식": 2026,
      "등급": "l",
      "항목수": 10,
      "타이어있음": true,
      "전륜타이어": "255/45R19",
      "후륜타이어": "255/45R19"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 15,
    "ms": 12,
    "pl_id": -1
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차량목록[]` | array | 조건에 맞는 차량 키의 평면 목록입니다. 제조사 → 차명 → 연식(최신순) → 등급 순으로 정렬합니다. | Flat list of vehicle keys matching the conditions. Sorted by manufacturer → model name → model year (newest first) → trim. |
| `data.차량목록[].제원관리번호` | integer | 제원 한 건을 가리키는 번호입니다. specId로 다시 조회할 때 씁니다. | Number identifying a single spec record. Use it to look up again by specId. |
| `data.차량목록[].제조사` | string | 표준 브랜드명입니다. | Standard brand name. |
| `data.차량목록[].차명` | string | 표준 차명입니다. | Standard model name. |
| `data.차량목록[].연식` | integer | 연식입니다. 연식 미상은 null입니다. | Model year. null if the model year is unknown. |
| `data.차량목록[].등급` | string | 등급입니다. 등급이 없는 기준 행은 null입니다. | Trim. null for base rows without a trim. |
| `data.차량목록[].항목수` | integer | 그 키에 저장된 제원 항목 수입니다. | Number of spec items stored for that key. |
| `data.차량목록[].타이어있음` | boolean | 타이어 규격이 있으면 true입니다. | true if tire specifications exist. |
| `data.차량목록[].전륜타이어` | string | 전륜 타이어 규격입니다. 없으면 항목이 없습니다. | Front tire specification. The field is omitted if none. |
| `data.차량목록[].후륜타이어` | string | 후륜 타이어 규격입니다. 없으면 항목이 없습니다. | Rear tire specification. The field is omitted if none. |
| `data.차량목록[].휠크기` | string | 휠 크기 표기입니다. 없으면 항목이 없습니다. | Wheel size notation. The field is omitted if none. |
| `data.총건수` | integer | 조건에 맞는 전체 건수입니다. | Total number of matches. |
| `data.다음오프셋` | integer | 다음 페이지가 있으면 다음 요청에 넣을 offset입니다. 마지막 페이지면 항목이 없습니다. | If there is a next page, the offset to use in the next request. The field is omitted on the last page. |
| `data.차량` | object | specId로 조회했을 때만 옵니다. data.차량목록[]의 한 행과 같은 필드(제원관리번호·제조사·차명·연식·등급·항목수·타이어있음 등)입니다. 이때 차량목록·총건수는 오지 않습니다. | Returned only when looking up by specId. Has the same fields as a row of data.차량목록[] (제원관리번호, 제조사, 차명, 연식, 등급, 항목수, 타이어있음, etc.). 차량목록 and 총건수 are not returned in this case. |
| `data.안내` | string | 결과가 0건일 때 다시 조회하는 방법을, specId에 해당하는 차량이 없을 때 그 사실을 알려 줍니다. | Explains how to query again when there are 0 results, or states that no vehicle matches the specId. |
| `data.success` | integer | 정상 조회는 1입니다. specId에 해당하는 차량이 없으면 0입니다. | 1 for a normal lookup. 0 if no vehicle matches the specId. |
| `api.cost` | integer | 차감된 포인트입니다. 차량목록 조회는 무료라 항상 0입니다. | Points deducted. Always 0 because vehicle list lookups are free. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 무료 상품이라 결제 기록이 없어 -1입니다. | Payment record number. -1 because this is a free product with no payment record. |

### `getVehicleModelInfo(input, options?)` — 차종별 차량정보 조회 / Vehicle information by model lookup

- **하는 일 / Purpose**: 차종별 차량정보 조회 / Vehicle information by model lookup. REST `POST /rest/vehicle_model_info`, 30P / 30 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { getVehicleModelInfo } = require('korean-vehicle-data');
const result = await getVehicleModelInfo({ maker: 'sample-maker', model: 'sample-model' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `maker` | string | 선택 / Optional | 브랜드입니다. 예: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. 영문 표기(`Hyundai`, `Mercedes-Benz`)와 `현대자동차`·`(주)` 같은 꼬리 표기도 받습니다. `model` 없이 보내면 그 브랜드의 차종 목록을 돌려줍니다. | Brand. Example: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. English names (`Hyundai`, `Mercedes-Benz`) and suffixes such as `현대자동차` or `(주)` are also accepted. If sent without `model`, the list of models for that brand is returned. |
| `model` | string | 선택 / Optional | 차명 또는 차명·연식·등급·승차인원을 한 줄에 적은 검색어입니다. 예: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. 아래 검색어 규칙대로 나눠 읽습니다. 비우면 목록을 돌려줍니다. | Search query: a model name, or model name, year, trim, and seating capacity written on one line. Example: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. It is split and read according to the query rules below. If empty, the list is returned. |
| `modelYear` | string | 선택 / Optional | 연식입니다. `2024`, `24`, `24년식`, `2024년형` 형식만 받습니다. 두 자리는 90~99를 1990년대, 나머지를 2000년대로 봅니다. `model`에 함께 적어도 되지만 두 연식이 다르면 입력 오류입니다. | Model year. Only the formats `2024`, `24`, `24년식`, `2024년형` are accepted. Two-digit values 90~99 are read as the 1990s, the rest as the 2000s. It may also be written in `model`, but if the two years differ it is an input error. |
| `trim` | string | 선택 / Optional | 등급·트림입니다. 예: `프레스티지`, `GTS`. `4인승`처럼 승차인원을 함께 적어도 됩니다. | Trim. Example: `프레스티지`, `GTS`. Seating capacity such as `4인승` may also be included. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

_예시 / Example_

```json
{
  "data": {
    "차종": {
      "제조사": "기아",
      "그룹": null,
      "차명": "K5"
    },
    "제원": {
      "제조사": "기아",
      "차명": "K5",
      "연식": 2023,
      "등급": "프레스티지",
      "배기량": 1999,
      "연료": "가솔린",
      "차체형상": "세단",
      "변속기": "자동 6단",
      "변속기단수": 6,
      "엔진형식": "직렬 4기통",
      "구동방식": "전륜",
      "최고출력": "152ps",
      "최대토크": "19.6kgf·m",
      "승차정원": 5,
      "전장": 4905,
      "전폭": 1860,
      "전고": 1445,
      "축거": 2850,
      "공차중량": 1470,
      "총중량상한": 2140,
      "복합연비": 13,
      "도심연비": 11.6,
      "고속도로연비": 15,
      "에너지효율등급": "3등급",
      "이산화탄소배출량": 128,
      "연간유류비": 1240000,
      "휠크기": "18인치",
      "전륜타이어": "235/45R18",
      "후륜타이어": "235/45R18",
      "전륜서스펜션": "맥퍼슨 스트럿",
      "후륜서스펜션": "멀티링크",
      "전륜브레이크": "V디스크",
      "후륜브레이크": "디스크",
      "연료탱크용량": 60,
      "보증기간": 3,
      "보증거리": 60000,
      "정비주기": "12개월/15,000km",
      "판매가격": 29800000,
      "사양": {
        "기본": [
          "스마트키",
          "버튼 시동"
        ],
        "선택": [
          "파노라마 선루프",
          "앞좌석 통풍 시트"
        ]
      },
      "차량": {
        "식별코드": "3F9A1C27B04E",
        "브랜드": {
          "제조사": "기아",
          "영문명": "KIA",
          "그룹": null,
          "구분": "국산"
        },
        "차명": "K5",
        "연식": 2023,
        "등급": "프레스티지",
        "차급": "준대형세단",
        "치수": {
          "전장": 4905,
          "전폭": 1860,
          "전고": 1445,
          "축거": 2850,
          "공차중량": 1470,
          "총중량상한": 2140
        },
        "타이어": {
          "전륜": {
            "규격": "235/45R18",
            "폭": 235,
            "편평비": 45,
            "인치": 18
          },
          "후륜": {
            "규격": "235/45R18",
            "폭": 235,
            "편평비": 45,
            "인치": 18
          },
          "목록": [
            {
              "위치": "전륜",
              "규격": "235/45R18",
              "폭": 235,
              "편평비": 45,
              "인치": 18
            },
            {
              "위치": "후륜",
              "규격": "235/45R18",
              "폭": 235,
              "편평비": 45,
              "인치": 18
            }
          ]
        },
        "미제공": [
          "배터리.규격",
          "와이퍼.운전석"
        ]
      },
      "등급후보": [
        {
          "연식": 2023,
          "등급": "프레스티지"
        },
        {
          "연식": 2023,
          "등급": "노블레스"
        }
      ],
      "제원기준일": "2026-10-16T04:00:00.000Z"
    },
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 42,
    "pl_id": 8417706
  }
}
```

_다른 경우 / Another case_

```json
{
  "data": {
    "안내": "입력한 차명·등급과 일치하는 차종이 없습니다. 추천의 대안에서 차명·등급을 골라 다시 조회하세요.",
    "추천": {
      "입력": {
        "제조사": "기아",
        "차명": "K5 2.0 터보",
        "연식": 2023,
        "등급": "2.0 터보"
      },
      "자동선택": false,
      "대안": [
        {
          "제조사": "기아",
          "차명": "K5",
          "유사도": 0.7,
          "제원있음": true,
          "연식": [
            2023
          ],
          "등급": [
            "프레스티지"
          ]
        },
        {
          "제조사": "기아",
          "차명": "K5",
          "유사도": 0.7,
          "제원있음": true,
          "연식": [
            2023
          ],
          "등급": [
            "노블레스"
          ]
        }
      ]
    },
    "success": 0
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 35,
    "pl_id": 8417706
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차종` | object | 찾은 차종 {제조사, 그룹, 차명}입니다. 그룹은 모회사가 따로 있는 브랜드만 채워집니다(예: 렉서스 → 도요타). | The vehicle model found {제조사, 그룹, 차명}. 그룹 is filled only for brands with a separate parent company (e.g., 렉서스 → 도요타). |
| `data.제원` | object | 제조사·차명·연식·등급과 값이 있는 제원 항목입니다. 값이 없는 항목은 싣지 않으므로 항목이 빠질 수 있다고 보고 처리하세요. 항목 이름은 아래 제원 항목 목록에 있습니다. | Manufacturer, model name, model year, trim, and the spec items that have values. Items without a value are not included, so handle possibly missing items. Item names are listed in the spec item list below. |
| `data.제원.사양` | object | 등급의 기본·선택 사양 목록 {기본: [...], 선택: [...]}입니다. 없으면 항목이 없습니다. | List of standard and optional features for the trim {기본: [...], 선택: [...]}. The field is omitted if none. |
| `data.제원.차량` | object | 같은 제원을 묶음으로 정리한 상세 정보입니다. 값이 없어도 키는 항상 있고 값은 null입니다. 주요 키: 식별코드(12자리, 같은 제조사·차명·연식·등급이면 같은 값), 브랜드{제조사, 영문명, 그룹, 구분}, 차급(예: 중형세단), 치수, 연... | Detailed information organized by grouping the same specs. Keys are always present and the value is null if there is no value. Main keys: 식별코드 (12 characters, same for the same manufacturer, model, year, and trim), 브랜드{제조사, 영문명, 그룹, 구분}, 차급 (e.g., 중형세단), 치수, 연... |
| `data.제원.등급후보` | array | 등급을 하나로 정하지 못했거나 입력한 등급과 정확히 맞지 않을 때의 후보 [{연식, 등급}]입니다(최대 20개). 여기서 등급을 골라 trim으로 다시 조회하세요. | Candidates [{연식, 등급}] (up to 20) when a single trim could not be determined or does not exactly match the trim you entered. Pick a trim here and query again with trim. |
| `data.제원.제원기준일` | string | 제원을 마지막으로 갱신한 시각(ISO 8601)입니다. 갱신 기록이 없으면 항목이 없습니다. | Time the specs were last updated (ISO 8601). The field is omitted if there is no update record. |
| `data.제원.타이어기준` | string | 타이어 값을 다른 기준으로 표시할 때만 붙습니다. 2026년 기준·동일 연식 공통: 입력한 등급에 타이어 값이 없어 같은 차명의 다른 연식·등급 값을 보완한 경우입니다. 등급에 따라 다름: 등급이 없거나 정확하지 않아 한 규격을 정할 수 없을 때... | Added only when tire values are shown on a different basis. 2026년 기준·동일 연식 공통: the entered trim has no tire value, so values from another model year or trim of the same model were used to fill in. 등급에 따라 다름: when the trim is missing or inexact and a single specification cannot be determined... |
| `data.제원.타이어옵션` | array | 타이어기준이 등급에 따라 다름일 때만 붙는 규격 후보 목록입니다(예: ["205/60R17", "215/55R17"]). 등급후보에서 등급을 골라 trim으로 다시 조회하면 정확한 단일 규격을 받습니다. | List of specification candidates, attached only when 타이어기준 is 등급에 따라 다름 (e.g., ["205/60R17", "215/55R17"]). Pick a trim from 등급후보 and query again with trim to get the exact single specification. |
| `data.제원.추천타이어` | object | 가장 그럴듯한 타이어 규격 {전륜, 후륜, 기준}입니다. 등급이 확정되면 그 등급의 순정 규격(기준: 등급 확정)이고, 등급이 없거나 정확하지 않으면 같은 연식(·엔진)에서 고를 수 있는 규격 중 상위 사양(가장 큰 휠)을 기준으로 한 추정값입니... | The most likely tire specification {전륜, 후륜, 기준}. If the trim is confirmed, it is that trim's stock specification (기준: 등급 확정); if the trim is missing or inexact, it is an estimate based on the top option (largest wheel) among the specifications available for the same model year (and engine)... |
| `data.제원.등급별타이어` | array | 같은 연식(·엔진)의 등급별 순정 규격 [{등급, 전륜, 후륜}]입니다. 규격이 둘 이상으로 갈릴 때만 옵니다. 사용자가 고른 등급의 줄이 그 차의 순정 규격입니다. | Stock specifications per trim for the same model year (and engine) [{등급, 전륜, 후륜}]. Returned only when the specification splits into two or more. The row for the trim the user chose is the vehicle's stock specification. |
| `data.제원.타이어안내` | string | 추천 규격은 순정 기준 안내값이며 옵션·튜닝·휠 교체에 따라 실제 장착 규격과 다를 수 있다는 문구입니다. 사용자에게 함께 보여 주세요. | A notice that the recommended specification is a stock-based reference value and may differ from the actually installed specification depending on options, tuning, or wheel replacement. Show it to the user together with the result. |
| `data.추천` | object | 입력한 차명이나 연식과 다른 차종·연식으로 찾았을 때, 또는 후보만 안내할 때 붙습니다. {입력, 자동선택, 대안}입니다. | Attached when the result was found for a different model or model year than the one entered, or when only candidates are given. {입력, 자동선택, 대안}. |
| `data.추천.입력` | object | 입력을 읽은 결과 {제조사, 차명, 연식, 등급}입니다. 검색어가 의도대로 나뉘었는지 확인할 때 씁니다. | How your input was parsed {제조사, 차명, 연식, 등급}. Use it to check whether the search term was split as intended. |
| `data.추천.자동선택` | boolean | true면 가장 비슷한 차종의 제원을 함께 돌려준 응답, false면 제원 없이 대안만 알려준 응답입니다. 둘 다 정상 조회로 과금됩니다. | true if the specs of the closest matching model were returned; false if only alternatives were given without specs. Both are billed as normal lookups. |
| `data.추천.대안` | array | 비슷한 순서의 후보 [{제조사, 차명, 유사도, 제원있음, 연식, 등급}]입니다(최대 8개). 유사도는 0~1, 연식·등급은 배열입니다. 고른 값을 model·modelYear·trim으로 다시 보냅니다. | Candidates in order of similarity [{제조사, 차명, 유사도, 제원있음, 연식, 등급}] (up to 8). 유사도 is 0 to 1; 연식 and 등급 are arrays. Send the chosen values back as model, modelYear, and trim. |
| `data.안내` | string | 사용자가 알아야 할 설명입니다. 아래 안내 규칙의 문장이 여러 개면 띄어쓰기로 이어 한 문자열로 옵니다. 있으면 제원과 함께 사용자에게 보여 주세요. | An explanation the user should know. If the sentences of the guidance rules below are multiple, they are joined with spaces into one string. If present, show it to the user along with the specs. |
| `data.success` | integer | 1이면 제원을 돌려준 응답, 0이면 제원 없이 후보만 안내한 응답입니다. 실패는 data.error로 오며 api.cost가 0입니다. | 1 if specs were returned, 0 if only candidates were given without specs. Failures come as data.error with api.cost 0. |
| `api.cost` | integer | 차감된 포인트입니다. 입력·시스템 오류는 0입니다. | Points deducted. 0 for input and system errors. |
| `api.pl_id` | integer | 결제 기록 번호입니다. 무료 목록 조회·실패는 -1입니다. | Payment record number. -1 for free list lookups and failures. |
| `data.제조사목록` | array | maker도 비우면 브랜드 목록 [{제조사, 그룹, 차종수}]입니다. | If maker is also empty, the brand list [{제조사, 그룹, 차종수}]. |
| `data.제조사` | string | maker를 넣었을 때 표준 표기로 바꾼 브랜드 이름입니다. | Brand name converted to the standard notation when maker is given. |
| `data.차종목록` | array | 그 브랜드의 차종 [{차명, 제원연식, 연식별등급}]입니다. 제원연식은 최근 연식부터이며, 빈 배열이면 아직 제원이 없는 차종입니다. | Models of that brand [{차명, 제원연식, 연식별등급}]. 제원연식 starts from the most recent model year; an empty array means a model that has no specs yet. |
| `data.차종목록[].연식별등급` | object | 연식(문자열)을 키로 그 연식에 고를 수 있는 등급 이름 배열입니다. 예: {"2026": ["가솔린 2.5", "하이브리드 1.6 터보"]}. 등급이 따로 없는 연식은 키가 없으며, 그때는 trim 없이 조회합니다. 고른 값을 그대로 trim에... | An object keyed by model year (string), whose value is an array of trim names available for that year. Example: {"2026": ["가솔린 2.5", "하이브리드 1.6 터보"]}. Model years without separate trims have no key; in that case, look up without trim. Use the chosen value as-is in trim... |

### `getVehicleEmission(input, options?)` — 배출가스 인증정보 조회 / Emission certification information lookup

- **하는 일 / Purpose**: 배출가스 인증정보 조회 / Emission certification information lookup. REST `POST /rest/vehicle_emission`, 30P / 30 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { getVehicleEmission } = require('korean-vehicle-data');
const result = await getVehicleEmission({ cert_no: 'sample-cert_no' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `cert_no` | string | 선택 / Optional | 배출가스인증번호입니다. 영문·숫자·하이픈(`-`)으로 된 6~30자이며 첫 글자는 영문 또는 숫자입니다. 소문자로 보내도 대문자로 바꿔 조회하고, 앞뒤 공백은 지웁니다. 하이픈은 표지판에 적힌 그대로 넣습니다. 예: `KMY-SY-13-24` | Emission certification number. 6~30 characters of letters, digits, and hyphens (`-`), starting with a letter or digit. Lowercase is converted to uppercase for the lookup, and leading/trailing spaces are removed. Enter hyphens exactly as written on the plate. Example: `KMY-SY-13-24` |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "result": 1,
    "msg": "배출가스 인증정보를 조회했습니다.",
    "success": 1,
    "info": {
      "certNo": "KMY-SY-13-24",
      "certifiedAt": "2019-05-29",
      "certKind": "FO",
      "certKindName": "정식인증(기본)",
      "standard": "2016년 기준5",
      "vehicleClass": "승용(소형)",
      "vehicleName": "코란도 가솔린 1.5 AT 4WD 저공해3종",
      "manufacturer": "쌍용자동차(주)",
      "origin": "한국",
      "fuel": "휘발유",
      "displacementCc": 1497,
      "power": "170",
      "engineType": "175 950",
      "transmission": "자동6단",
      "curbWeightKg": 1535,
      "grossWeightKg": 1860
    },
    "history": [
      {
        "certifiedAt": "2019-08-29",
        "standard": "2016년 기준5",
        "certKind": "FR",
        "certKindName": "정식인증"
      },
      {
        "certifiedAt": "2019-05-29",
        "standard": "2016년 기준5",
        "certKind": "FO",
        "certKindName": "정식인증(기본)"
      }
    ],
    "count": 40
  },
  "api": {
    "success": true,
    "cost": 30,
    "ms": 412,
    "pl_id": 1234567
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.result` | integer | 조회 결과입니다. 성공하면 항상 1(인증정보 있음)입니다. | Lookup result. Always 1 on success (certification info found). |
| `data.msg` | string | 결과 안내 문구입니다. 예: 배출가스 인증정보를 조회했습니다. | Result message. Example: 배출가스 인증정보를 조회했습니다. |
| `data.success` | integer | 과금 여부입니다. 1 정상 조회(과금), 0 실패(무과금)입니다. | Whether the call was billed. 1 normal lookup (billed), 0 failure (not billed). |
| `data.info` | object | 대표 인증 한 건입니다. 정식인증(기본)의 대표 차량을 우선 고르고, 없으면 개별인증, 그다음 가장 최근 인증을 고릅니다. | One representative certification. Prefers the representative vehicle of a formal certification (default); if none, an individual certification, then the most recent certification. |
| `data.info.certNo` | string | 배출가스인증번호(대문자)입니다. | Emission certification number (uppercase). |
| `data.info.certifiedAt` | string | 인증일자(YYYY-MM-DD)입니다. | Certification date (YYYY-MM-DD). |
| `data.info.certKind` | string | 인증 구분 코드입니다. 아래 certKind 값 표를 보세요. | Certification type code. See the certKind value table below. |
| `data.info.certKindName` | string | 인증 구분 이름입니다. 정식인증(기본)·정식인증·개별인증 중 하나이며, 구분을 알 수 없으면 빈 문자열입니다. | Certification type name. One of 정식인증(기본)·정식인증·개별인증; empty string if the type is unknown. |
| `data.info.standard` | string | 적용된 배출허용기준 표기입니다. 예: 2016년 기준5 | Applied emission standard notation. Example: 2016년 기준5 |
| `data.info.vehicleClass` | string | 배출가스 기준상의 차종입니다. 예: 승용(소형), 화물(중형) | Vehicle category under the emission standard. Example: 승용(소형), 화물(중형) |
| `data.info.vehicleName` | string | 인증받은 차명(세부 모델명 포함)입니다. | Certified model name (including detailed model name). |
| `data.info.manufacturer` | string | 제작사 이름입니다. | Manufacturer name. |
| `data.info.origin` | string | 제작국가입니다. 예: 한국, 독일 | Country of manufacture. Example: 한국, 독일 |
| `data.info.fuel` | string | 사용 연료입니다. 예: 휘발유, 경유, LPG | Fuel used. Example: 휘발유, 경유, LPG |
| `data.info.displacementCc` | number | 배기량(cc)입니다. 값이 없으면 null입니다(전기차 등). | Displacement (cc). null if there is no value (e.g., electric vehicles). |
| `data.info.power` | string | 엔진 출력 표기입니다. 단위 없이 숫자 문자열로 옵니다. | Engine output notation. Returned as a numeric string without units. |
| `data.info.engineType` | string | 엔진 형식 표기입니다. | Engine type notation. |
| `data.info.transmission` | string | 변속기 표기입니다. 예: 자동6단 | Transmission notation. Example: 자동6단 |
| `data.info.curbWeightKg` | number | 공차중량(kg)입니다. 값이 없으면 null입니다. | Curb weight (kg). null if there is no value. |
| `data.info.grossWeightKg` | number | 총중량(kg)입니다. 값이 없으면 null입니다. | Gross weight (kg). null if there is no value. |
| `data.history[]` | array | 같은 인증번호의 인증 이력입니다. 인증일자·기준·구분이 같은 행은 한 번만 넣고, 최근 인증일자부터 정렬합니다. | Certification history for the same certification number. Rows with the same certification date, standard, and type are included only once, sorted from the most recent certification date. |
| `data.history[].certifiedAt` | string | 인증일자(YYYY-MM-DD)입니다. | Certification date (YYYY-MM-DD). |
| `data.history[].standard` | string | 그 인증에 적용된 배출허용기준입니다. | Emission standard applied to that certification. |
| `data.history[].certKind` | string | 인증 구분 코드입니다. | Certification type code. |

### `searchVehicleParts(input, options?)` — 차량 부품정보 조회 / Vehicle part information lookup

- **하는 일 / Purpose**: 차량 부품정보 조회 / Vehicle part information lookup. REST `POST /rest/vehicle_parts`, 40P / 40 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { searchVehicleParts } = require('korean-vehicle-data');
const result = await searchVehicleParts({ model: 'sample-model', maker: 'sample-maker' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `model` | string | 선택 / Optional | 차명입니다. 예: `코나`, `그랜저`, `K5`. | Model name. Example: `코나`, `그랜저`, `K5`. |
| `maker` | string | 선택 / Optional | 제조사입니다. 예: `현대`, `기아`, `제네시스`. | Manufacturer. Example: `현대`, `기아`, `제네시스`. |
| `modelYear` | integer | 선택 / Optional | 연식입니다. 예: `2022`. 연식을 모르는 부품은 연식 조건과 함께 찾을 때도 포함됩니다. | Model year. Example: `2022`. Parts with unknown model year are also included when searching with a year condition. |
| `partKind` | string | 선택 / Optional | 부품 분류입니다. `wheel`·`headlamp`·`taillamp`·`brake`·`filter`·`engine`·`suspension`·`body`·`other` 중 하나이며 한글 이름도 받습니다. | Part category. One of `wheel`, `headlamp`, `taillamp`, `brake`, `filter`, `engine`, `suspension`, `body`, `other`; Korean names are also accepted. |
| `subKind` | string | 선택 / Optional | 세부분류입니다. 예: `brake_pad`, `oil_filter`, `wiper`, `belt` 또는 한글 이름(`브레이크 패드`). | - |
| `engine` | string | 선택 / Optional | 엔진 조건입니다. 예: `GDI`, `디젤`, `하이브리드`, `2.0L`. 적용성 정보에 해당 엔진이 있는 부품만 돌려줍니다. | - |
| `bodyType` | string | 선택 / Optional | 바디 조건입니다. 예: `SUV`, `세단`, `4door`. | - |
| `trim` | string | 선택 / Optional | 트림 조건입니다. 예: `Modern`. 적용성 정보의 트림·옵션 문구에 포함되는지 비교합니다. | - |
| `limit` | integer | 선택 / Optional | 한 번에 돌려줄 최대 건수입니다. 기본 50, 최대 500입니다. | Maximum number of items to return at once. Default 50, maximum 500. |
| `offset` | integer | 선택 / Optional | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣습니다. | Number of items to skip. Default 0. Pass the `다음오프셋` from the response as is. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "차량": {
      "제조사": "현대",
      "차명": "코나",
      "연식": 2022
    },
    "부품목록": [
      {
        "분류": "브레이크",
        "부품명": "코나 브레이크 패드",
        "품번": "58101J3000",
        "제조사": "현대",
        "참고가": {
          "최소": 28900,
          "최대": 32300,
          "통화": "KRW",
          "판매처수": 2,
          "기준일": "2026-11-27"
        },
        "판매처": [
          {
            "이름": "국내 부품몰",
            "가격": 28900,
            "링크": "https://example.com/2"
          }
        ],
        "적용차량": [
          {
            "제조사": "현대",
            "차명": "코나",
            "연식": 2022
          }
        ]
      }
    ],
    "총건수": 1,
    "안내": "참고가는 기준 시점 가격이며 실시간 판매가와 다를 수 있습니다. 구매 전 판매처에서 가격·재고를 확인하세요.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 85,
    "pl_id": 123456
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.차량` | object | 조회한 차량 조건입니다(제조사·차명·연식). | Vehicle conditions queried (manufacturer, model name, model year). |
| `data.부품목록[]` | array | 적용 부품 목록입니다. 품번 순으로 정렬합니다. | List of applicable parts. Sorted by part number. |
| `data.부품목록[].분류` | string | 부품 분류의 한글 이름입니다. | Korean name of the part category. |
| `data.부품목록[].부품명` | string | 부품 이름입니다. | Part name. |
| `data.부품목록[].품번` | string | OEM 품번입니다. 부품 품번 조회에 그대로 넣을 수 있습니다. | OEM part number. Can be passed as-is to the part number lookup. |
| `data.부품목록[].제조사` | string | 부품 제조사 또는 적용 차량 제조사입니다. 없으면 null입니다. | Part manufacturer or the manufacturer of the applicable vehicle. null if none. |
| `data.부품목록[].참고가` | object | 가격 정보가 있는 부품만 옵니다. 최소·최대·통화·판매처수·기준일입니다. | Returned only for parts that have price information. Minimum, maximum, currency, number of sellers, and reference date. |
| `data.부품목록[].판매처[]` | array | 가격과 링크가 있는 판매처입니다. 최대 5건이며 이름·가격·링크입니다. | Sellers that have a price and link. Up to 5; each has name, price, and link. |
| `data.부품목록[].적용차량[]` | array | 그 부품이 맞는 차량입니다. 최대 20건이며 제조사·차명·연식입니다. | Vehicles that the part fits. Up to 20; each has manufacturer, model name, and model year. |
| `data.부품목록[].적용차량수` | integer | 적용차량이 20건을 넘을 때 전체 건수입니다. | Total count when there are more than 20 applicable vehicles. |
| `data.총건수` | integer | 조건에 맞는 전체 부품 수입니다. | Total number of parts matching the conditions. |
| `data.다음오프셋` | integer | 다음 페이지가 있으면 다음 요청에 넣을 offset입니다. 마지막 페이지면 없습니다. | If there is a next page, the offset to use in the next request. Absent on the last page. |
| `data.안내` | string | 참고가 기준 안내, 결과 0건일 때 다시 조회하는 방법입니다. | Guidance that prices are reference prices, and how to query again when there are 0 results. |
| `data.success` | integer | 정상 조회는 1, 결과 0건은 0입니다. 결과 0건도 정상 검색으로 과금됩니다. | - |
| `api.cost` | integer | 차감된 포인트입니다. 입력 오류만 0입니다. | - |

### `getVehiclePart(input, options?)` — 차량 부품 품번 조회 / Vehicle part number lookup

- **하는 일 / Purpose**: 차량 부품 품번 조회 / Vehicle part number lookup. REST `POST /rest/vehicle_part`, 40P / 40 P.
- **필수 입력 / Required input**: -.

호출 예 / Example call:

```js
const { getVehiclePart } = require('korean-vehicle-data');
const result = await getVehiclePart({ partNo: 'sample-partNo' });
console.log(result);
```

**입력값 / Parameters**

| 이름 Name | 타입 Type | 필수 Required | 설명 | Description |
| --- | --- | --- | --- | --- |
| `partNo` | string | 선택 / Optional | OEM 품번입니다. 예: `58101J3000`, `52910-H5000`. 공백·하이픈은 자동 정리하며 4자 이상이어야 합니다. | OEM part number. Example: `58101J3000`, `52910-H5000`. Spaces and hyphens are cleaned up automatically; must be at least 4 characters. |

**응답 샘플 / Sample response** — 값은 개발가이드의 가상 예시이며 개인정보·인증키 모양은 가렸습니다. 실제 값은 조회 대상과 계정에 따라 다릅니다. / Values are fictional examples from the developer guide; personal data and keys are masked. Real values depend on the target and your account.

```json
{
  "data": {
    "부품": {
      "분류": "브레이크",
      "부품명": "코나 브레이크 패드",
      "품번": "58101J3000",
      "제조사": "현대",
      "참고가": {
        "최소": 28900,
        "최대": 32300,
        "통화": "KRW",
        "판매처수": 2,
        "기준일": "2026-11-27"
      },
      "판매처": [
        {
          "이름": "국내 부품몰",
          "가격": 28900,
          "링크": "https://example.com/2"
        }
      ]
    },
    "적용차량": [
      {
        "제조사": "현대",
        "차명": "코나",
        "연식": 2022
      },
      {
        "제조사": "현대",
        "차명": "코나",
        "연식": 2020
      }
    ],
    "총건수": 2,
    "안내": "참고가는 기준 시점 가격이며 실시간 판매가와 다를 수 있습니다. 구매 전 판매처에서 가격·재고를 확인하세요.",
    "success": 1
  },
  "api": {
    "success": true,
    "cost": 40,
    "ms": 40,
    "pl_id": 123457
  }
}
```

**응답 필드 / Response fields** (주요 항목 / main fields)

| 필드 Field | 타입 Type | 설명 | Description |
| --- | --- | --- | --- |
| `data.부품` | object | 품번에 해당하는 부품정보입니다. 찾지 못하면 null입니다. | Part information for the part number. null if not found. |
| `data.부품.분류` | string | 부품 분류의 한글 이름입니다. | Korean name of the part category. |
| `data.부품.부품명` | string | 부품 이름입니다. | Part name. |
| `data.부품.품번` | string | 정리된 OEM 품번입니다. | Normalized OEM part number. |
| `data.부품.제조사` | string | 부품 제조사 또는 적용 차량 제조사입니다. 없으면 null입니다. | Part manufacturer or the manufacturer of the applicable vehicle. null if none. |
| `data.부품.참고가` | object | 가격 정보가 있는 부품만 옵니다. 최소·최대·통화·판매처수·기준일입니다. | Returned only for parts that have price information. Minimum, maximum, currency, number of sellers, and reference date. |
| `data.부품.판매처[]` | array | 가격과 링크가 있는 판매처입니다. 최대 5건이며 이름·가격·링크입니다. | Sellers that have a price and link. Up to 5; each has name, price, and link. |
| `data.적용차량[]` | array | 그 부품이 맞는 차량입니다. 최대 200건이며 제조사·차명·연식입니다. | Vehicles that the part fits. Up to 200; each has manufacturer, model name, and model year. |
| `data.적용적합성[]` | array | 구조화된 적용성입니다. 최대 200건이며 차명·연식 범위·엔진[]·바디[]·트림·옵션입니다. 적용성 정보가 있는 부품만 표시합니다. | - |
| `data.총건수` | integer | 적용 차량 수입니다. 부품을 찾지 못하면 0입니다. | Number of applicable vehicles. 0 if the part is not found. |
| `data.품번후보[]` | array | 정확히 같은 품번이 없을 때 비슷한 품번입니다. 품번·분류·부품명·제조사입니다. | Similar part numbers when there is no exact match. Part number, category, part name, and manufacturer. |
| `data.안내` | string | 참고가 기준 안내, 미발견 시 다시 조회하는 방법입니다. | Guidance that prices are reference prices, and how to query again if not found. |
| `data.success` | integer | 정상 조회는 1, 찾지 못하면 0입니다. 찾지 못해도 정상 검색으로 과금됩니다. | - |
| `api.cost` | integer | 차감된 포인트입니다. 입력 오류만 0입니다. | - |

## 옵션 / Options

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다. / Falls back to the `APICK_API_KEY` environment variable.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다. / `true` uses the free fixed-response test mode.
- `baseUrl`, `timeoutMs` — 주소와 제한 시간(밀리초)을 바꿉니다. / Override the base URL and the timeout in milliseconds.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다. / Failures throw `ApickError` (`status`, `code`, `message`, `response`).

## AI 에이전트로 쓰기 / Use from AI agents

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다. / MCP clients such as Claude or Cursor can use APICK tools directly through [`apick-mcp`](https://www.npmjs.com/package/apick-mcp).

## 에이픽 하나로 모든 API / One key, every API

[![에이픽이 제공하는 API 분야](https://raw.githubusercontent.com/lead788/korean-vehicle-data/main/assets/all-apis.png)](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다. / This package is one of many APICK APIs. Adding another feature needs no new contract, review or integration style.

- **가입 한 번으로 시작 / Start with one sign-up** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다. / No approval or contract.
- **필요한 기능을 그때그때 추가 / Add features as you need** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 같은 인증키와 같은 요청 형식입니다. / Account and identity checks, business data, registry, vehicles, real estate, parcels, addresses, document OCR and voice/image/video generation share one key and one request style.
- **쓴 만큼만, 가격은 모두 공개 / Pay for what you use** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다. / No monthly fee; per-call prices are public and only successful requests are charged.
- **체험부터 무료로 / Free to try** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다. / `test: true` shows the response format at no cost.
- **개발자도, 비개발자도 / For developers and non-developers** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다. / Connect through REST, npm or MCP at the same price, or use many tasks on the website without coding.

[에이픽에서 전체 API 보기 / Browse all APIs](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [다른 기능별 패키지 모음 / More packages](https://github.com/lead788/awesome-korean-api)

## 지금 시작하기 / Get started now

1. **[무료 회원가입](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)** — 승인·계약 없이 1분이면 끝나고 무료 포인트가 지급됩니다. / Sign up in a minute — no approval or contract, free points included.
2. **[인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)** 후 `test: true` 로 무료 체험 → 실제 호출로 전환. / Get your key, try `test: true` for free, then switch to real calls.
3. **필요한 만큼 충전** — 로그인 후 사이트에서 포인트를 충전하면 같은 인증키로 에이픽의 모든 API를 쓸 수 있습니다. 월 고정비 없이 쓴 만큼만 차감됩니다. / Top up points on the site when you need more; one key works for every APICK API, with no monthly fee.

**[→ 에이픽에서 무료로 시작하기 / Start free at APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)**

## 에이픽이 지원하는 전체 상품 (722개)

에이픽의 모든 상품은 **같은 인증키 하나**로 쓸 수 있습니다. 상품마다 이용 방법은 세 가지입니다.

| 이용 방법 | 안내 |
| --- | --- |
| 기능별 패키지 | 아래 표의 "기능별 패키지"에 있는 상품은 `npm install <패키지>` 로 설치해 바로 씁니다. 저장소는 `https://github.com/lead788/<패키지>` 입니다. |
| 통합 SDK [`apick-api`](https://www.npmjs.com/package/apick-api) · AI 도구 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) | 별도 패키지가 없는 상품을 포함해 **모든 상품**을 쓸 수 있습니다. 코드에서는 `apick-api`, Claude·Cursor 같은 AI 에이전트에서는 `apick-mcp` 를 쓰세요. |
| REST API | 어떤 언어에서든 HTTP 로 **모든 상품**을 호출합니다. [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=readme&utm_campaign=korean-vehicle-data)와 [전체 상품 목록](https://apick.app/all_products_list?utm_source=github&utm_medium=readme&utm_campaign=korean-vehicle-data)에서 입력값과 응답을 확인하세요. |

기능별 패키지 109종을 한곳에 모은 목록은 [awesome-korean-api](https://github.com/lead788/awesome-korean-api) 에서도 볼 수 있습니다. 패키지가 없는 상품도 `apick-api`·`apick-mcp`·REST API 로 같은 요금에 쓸 수 있습니다.

<details>
<summary><b>계좌·본인 확인 (171개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 전자세금계산서 발급사실 확인<br>[`korean-id-verify`](https://www.npmjs.com/package/korean-id-verify) — (텍스트) 주민등록증 진위 확인, (텍스트) 운전면허증 진위 확인, (텍스트) 여권 진위 확인, (텍스트) 주민등록등본 진위 확인, (텍스트) 외국인등록증 진위 확인<br>[`korean-id-image-verify`](https://www.npmjs.com/package/korean-id-image-verify) — (이미지·PDF) 주민등록증 진위 확인, (이미지·PDF) 운전면허증 진위 확인, (이미지·PDF) 여권 진위 확인<br>[`korean-document-authenticity`](https://www.npmjs.com/package/korean-document-authenticity) — (이미지·PDF) 주민등록등본 진위 확인, (이미지·PDF) 외국인등록증 진위 확인<br>[`korean-name-rrn-verify`](https://www.npmjs.com/package/korean-name-rrn-verify) — 성명/주민등록번호 실명확인 | - |
| 금융 | [`korean-transfer-1won`](https://www.npmjs.com/package/korean-transfer-1won) — 1원 인증<br>[`korean-interest-rate`](https://www.npmjs.com/package/korean-interest-rate) — 대출금리 조회, 국제금리 조회<br>[`korean-account-holder`](https://www.npmjs.com/package/korean-account-holder) — 계좌 예금주 실명 조회, 은행코드 조회 | KB국민카드 법인카드 이용대금명세서 조회 · KB국민카드 법인카드 결제예정내역 조회 · KB국민카드 법인카드 연체현황 조회 · KB국민카드 법인카드 월별사용액 조회 · KB국민카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용대금명세서 조회 · 하나카드 법인카드 결제예정내역 조회 · 하나카드 법인카드 연체현황 조회 · 하나카드 법인카드 월별사용액 조회 · 하나카드 법인카드 매입전표 조회 · 신한카드 법인카드 이용대금명세서 조회 · 신한카드 법인카드 결제예정내역 조회 · 신한카드 법인카드 연체현황 조회 · 신한카드 법인카드 월별사용액 조회 · 신한카드 법인카드 매입전표 조회 · 롯데카드 법인카드 이용대금명세서 조회 · 롯데카드 법인카드 결제예정내역 조회 · 롯데카드 법인카드 연체현황 조회 · 롯데카드 법인카드 월별사용액 조회 · 롯데카드 법인카드 매입전표 조회 · 우리카드 법인카드 이용대금명세서 조회 · 우리카드 법인카드 결제예정내역 조회 · 우리카드 법인카드 연체현황 조회 · 우리카드 법인카드 월별사용액 조회 · 우리카드 법인카드 매입전표 조회 · NH농협카드 법인카드 이용대금명세서 조회 · NH농협카드 법인카드 결제예정내역 조회 · NH농협카드 법인카드 연체현황 조회 · NH농협카드 법인카드 월별사용액 조회 · NH농협카드 법인카드 매입전표 조회 · 하나카드 법인카드 이용내역상세 조회 · 신한카드 법인카드 이용내역상세 조회 · 롯데카드 법인카드 이용내역상세 조회 · 우리카드 법인카드 이용내역상세 조회 · NH농협카드 법인카드 이용내역상세 조회 · BC카드 법인카드 이용내역상세 조회 · 국민은행 계좌목록 조회 · 국민은행 계좌 거래내역 조회 · 국민은행 기업 계좌목록 조회 · 국민은행 기업 계좌 거래내역 조회 · IBK기업은행 계좌목록 조회 · IBK기업은행 계좌 거래내역 조회 · IBK기업은행 기업 계좌목록 조회 · IBK기업은행 기업 계좌 거래내역 조회 · 하나은행 계좌목록 조회 · 하나은행 계좌 거래내역 조회 · 하나은행 기업 계좌목록 조회 · 하나은행 기업 계좌 거래내역 조회 · NH농협은행 계좌목록 조회 · NH농협은행 계좌 거래내역 조회 · KB국민은행 계좌 상세정보 조회 · KB국민은행 기업 계좌 상세정보 조회 · IBK기업은행 계좌 상세내역 조회 · IBK기업은행 기업 계좌 상세내역 조회 · 하나은행 계좌 상세정보 조회 · 하나은행 기업 계좌 상세정보 조회 · NH농협은행 계좌 상세정보 조회 · KB국민은행 이체한도 조회 · 신한은행 기업 이체한도 조회 · 우리은행 기업 이체한도 조회 · NH농협은행 기업 이체한도 조회 · BC카드 법인카드 한도 조회 · 신한카드 법인카드 한도 조회 · 하나카드 법인카드 한도 조회 · 하나은행 기업 법인카드 한도 조회 · 우리은행 기업 법인카드 한도 조회 · 신한은행 기업 법인카드 한도 조회 · 롯데카드 법인카드 목록 조회 · 롯데카드 법인카드 이용내역 조회 · 롯데카드 법인카드 한도 조회 · 우리카드 법인카드 목록 조회 · 우리카드 법인카드 이용내역 조회 · 우리카드 법인카드 한도 조회 · NH농협카드 법인카드 목록 조회 · NH농협카드 법인카드 이용내역 조회 · NH농협카드 법인카드 한도 조회 · KB국민은행 기업 이체한도 조회 · IBK기업은행 이체한도 조회 · IBK기업은행 기업 이체한도 조회 · 하나은행 출금가능금액·이체한도 조회 · 하나은행 기업 출금가능금액·이체한도 조회 · NH농협은행 이체한도 조회 · KB국민은행 통장사본 조회 · KB국민은행 기업 통장사본 조회 · IBK기업은행 통장사본 조회 · IBK기업은행 기업 통장사본 조회 · 하나은행 통장사본 조회 · 하나은행 기업 통장사본 조회 · NH농협은행 통장사본 조회 · KB국민은행 계좌·거래내역 통합 조회 · KB국민은행 기업 계좌·거래내역 통합 조회 · IBK기업은행 계좌·거래내역 통합 조회 · IBK기업은행 기업 계좌·거래내역 통합 조회 · 하나은행 계좌·거래내역 통합 조회 · 하나은행 기업 계좌·거래내역 통합 조회 · 신한은행 기업 계좌목록 조회 · 신한은행 기업 계좌 거래내역 조회 · 신한은행 기업 계좌 상세내역 조회 · 신한은행 기업 통장사본 조회 · 신한은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌목록 조회 · 우리은행 기업 계좌 거래내역 조회 · 우리은행 기업 계좌상세 조회 · NH농협은행 기업 계좌상세 조회 · NH농협은행 기업 통장사본 조회 · 우리은행 기업 통장사본 조회 · NH농협은행 기업 외화계좌 조회 · NH농협은행 기업 대출계좌 조회 · 우리은행 기업 외화계좌 조회 · 우리은행 기업 대출계좌 조회 · NH농협은행 기업 계좌·거래내역 통합 조회 · 우리은행 기업 계좌·거래내역 통합 조회 · NH농협은행 기업 계좌목록 조회 · NH농협은행 기업 계좌 거래내역 조회 · NH농협은행 계좌·거래내역 통합 조회 · KB국민카드 법인카드 목록 조회 · KB국민카드 법인카드 한도 조회 · KB국민카드 법인카드 카드상세 조회 · KB국민카드 법인카드 이용내역 조회 · KB국민카드 법인카드 이용내역상세 조회 · BC카드 법인카드 목록 조회 · BC카드 법인카드 이용내역 조회 · 신한카드 법인카드 목록 조회 · 신한카드 법인카드 이용내역 조회 · 하나은행 기업 법인카드 목록·결제예정 조회 · 하나은행 기업 법인카드 승인내역 조회 · 하나카드 법인카드 목록 조회 · 하나카드 법인카드 이용내역 조회 · 신한은행 기업 법인카드 목록 조회 · 신한은행 기업 법인카드 이용내역 조회 · 우리은행 기업 법인카드 목록 조회 · IBK기업은행 법인카드 목록 조회 · IBK기업은행 법인카드 한도 조회 · IBK기업은행 법인카드 이용내역 조회 · IBK기업은행 법인카드 이용내역상세 조회 · IBK기업은행 법인카드 월별 결제금액 조회 · IBK기업은행 법인카드 이번 결제예정금액 조회 · IBK기업은행 법인카드 이용대금명세서 조회 · IBK기업은행 법인카드 연체현황 조회 · IBK기업은행 법인카드 매출표매입내역 조회 · IBK기업은행 법인카드 교통·하이패스 이용내역 조회 · 계좌 예금주 일치 확인 |
| 정보 조회 | [`korean-pccc`](https://www.npmjs.com/package/korean-pccc) — 개인통관고유부호, 개인통관고유부호 조회 | - |
| 유효성 검사 | [`korean-email-validator`](https://www.npmjs.com/package/korean-email-validator) — 이메일 유효성 검사, 이메일 위험도 일괄 검사<br>[`korean-phone-validator`](https://www.npmjs.com/package/korean-phone-validator) — 전화번호 유효성 검사, 스팸/광고/범죄 전화번호 조회 | - |
| 자격·진위확인 | [`korean-qualification-verify`](https://www.npmjs.com/package/korean-qualification-verify) — 자격 확인서 진위확인 조회 | - |
| 개인 검증·채용 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 운전직 채용 패키지 조회, 경력 검증 패키지 조회 | 헬스케어 조회 패키지 조회 · 휴대폰 판매 고객확인 패키지 조회 · 중고폰 매입·거래 검증 패키지 조회 |

</details>

<details>
<summary><b>사업자·기업·입찰 (158개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 입찰·조달 | [`korean-bid-notice`](https://www.npmjs.com/package/korean-bid-notice) — 입찰 기회 분석, 낙찰 경쟁 분석<br>[`korean-debarred-company`](https://www.npmjs.com/package/korean-debarred-company) — 부정당제재 업체 조회 | - |
| 기업·공시 | [`korean-corp-disclosure`](https://www.npmjs.com/package/korean-corp-disclosure) — 공시 이벤트 분석, 기업 스냅샷, 재무 건전성 분석<br>[`korean-corp-finance`](https://www.npmjs.com/package/korean-corp-finance) — 기업 재무정보 | 재무 추이 분석 · 주주·임원·자사주 현황 · 기업 종합 리포트 · 기업 개황 조회 |
| 부동산 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 매매 시장 분석, 전월세 시장 분석<br>[`korean-public-price`](https://www.npmjs.com/package/korean-public-price) — 공시가격 추이 분석, 상가·오피스텔 기준시가<br>[`korean-land-analysis`](https://www.npmjs.com/package/korean-land-analysis) — 토지 종합 분석, 주소·필지 입지 분석<br>[`korean-building-register`](https://www.npmjs.com/package/korean-building-register) — 건축물대장 조회, 건축물대장 등본 발급 접수<br>[`korean-tax-verify`](https://www.npmjs.com/package/korean-tax-verify) — 등기·증명서 발급확인, 국세 증명서 원본 확인<br>[`korean-court-auction`](https://www.npmjs.com/package/korean-court-auction) — 법원 경매 사건 조회, 법원 경매 목록 검색, 법원 경매 물건 사진, 법원 경매 신규·변경 피드<br>[`korean-court-auction-analysis`](https://www.npmjs.com/package/korean-court-auction-analysis) — 법원 경매 주소 역조회, 법원 경매 예상 낙찰가, 법원 경매 지역·용도 통계, 법원 경매 시세 비교, 법원 경매 권리관계 요약, 법원 경매 종합 보고서<br>[`korean-court-auction-docs`](https://www.npmjs.com/package/korean-court-auction-docs) — 법원 경매 문서<br>[`korean-building-register-issue`](https://www.npmjs.com/package/korean-building-register-issue) — 건축물대장 초본 발급 접수<br>[`korean-land-register`](https://www.npmjs.com/package/korean-land-register) — 토지(임야)대장 등본 발급 접수<br>[`korean-realestate-registry`](https://www.npmjs.com/package/korean-realestate-registry) — 부동산 등기 검색, 부동산 등기 열람·발급<br>[`korean-corp-registry`](https://www.npmjs.com/package/korean-corp-registry) — 법인 등기 검색, 법인 등기 열람·발급<br>[`korean-registry-watch`](https://www.npmjs.com/package/korean-registry-watch) — 등기 변동 모니터링<br>[`korean-realestate-report`](https://www.npmjs.com/package/korean-realestate-report) — 부동산종합보고서 | 법원 경매 AI 분석 · 법원 경매 입찰가 계산 · 공매 목록 검색 · 공매 신규·변경 피드 · 공매 과거 사건검색 · 공매 주소 역조회 · 공매 예상 낙찰가 · 공매 통계 · 공매 시세 비교 · 공매 종합 보고서 · 공매 입찰가 계산 · 공매 물건 사진 · 공매 문서 · 법원 경매 대량 일괄 분석 · 법원 경매 고객 브리핑 · 법원 경매 조건 맞춤 추천 · 법원 경매 물건 비교 분석 · 법원 경매 수익형 투자·대출 분석 · 법원 경매 시장 리포트 · 법원 경매 감정평가서 · 건축물 소유자 일치 확인 발급 접수 · 지적도 등본 발급 접수 · 임야도 등본 발급 접수 · 렌탈 설치지·계약지 확인 패키지 조회 · 경매 물건 권리분석(등기 직접 입력) · 경매 물건 토탈 권리분석(등기 발급 포함) · 등기부등본 AI 권리분석 · 부동산 등기 열람 + AI 권리분석 · 등기부등본 PDF 분석 · 등기부등본 위험 분석 · 전세·임대차 안전 점검 · 등기신청사건 처리현황 · 건축물 시가표준액 조회 · 주택 시가인정액 조회 · 부동산 거래사례 조회 · 건물 용도 확인(주거용·근생 여부) · 등기부 현재 소유자 일치 확인 · 근저당·전세권 잔존 확인(금액 합계) · 압류·가압류·경매 잔존 확인 · 전세 계약 전 등기부 점검 묶음 · 신탁 등기 여부 확인 · 공유(지분) 소유 여부 확인 · 건물 노후 여부 확인(사용승인 경과 연수) · 매매 계약 전 등기부 점검 묶음 · 건물 전유면적 확인(기준 면적 이상 여부) · 지역지구 지정 확인(용도지역·지구·구역) · 건물 내진설계 적용 확인 · 건물 주차·승강기 확인 · 매물 정보 자동완성 · 전세가율 확인 · 아파트 시세 추이 · 부동산 통합 조회 패키지 |
| 정보 조회 | [`korean-real-estate-trade`](https://www.npmjs.com/package/korean-real-estate-trade) — 부동산 실거래가 조회 | - |
| 사업자 | [`korean-biz-detail`](https://www.npmjs.com/package/korean-biz-detail) — 사업자 정보 조회<br>[`korean-biz-search`](https://www.npmjs.com/package/korean-biz-search) — 사업자 통합 검색<br>[`korean-business-leads`](https://www.npmjs.com/package/korean-business-leads) — 마케팅 채널 사업자 검색, 휴대폰 번호 보유 사업자 검색, 이메일 보유 사업자 검색<br>[`korean-online-seller-search`](https://www.npmjs.com/package/korean-online-seller-search) — 온라인 셀러·쇼핑몰 사업자 검색<br>[`korean-new-closed-business`](https://www.npmjs.com/package/korean-new-closed-business) — 신설 사업자·법인 검색, 휴·폐업 변동 사업자 검색<br>[`korean-industry-business-search`](https://www.npmjs.com/package/korean-industry-business-search) — 외식·요식업 사업자 검색, 카페·디저트 사업자 검색, 병원·약국·의료기관 검색, 뷰티·미용·헬스 사업자 검색, 교육·학원·교습소 검색, 전국 등록공장·제조업 검색, IT·소프트웨어·스타트업 검색, 건설·건축·인테리어 사업자 검색, 부동산·공인중개사 검색<br>[`korean-business-by-area`](https://www.npmjs.com/package/korean-business-by-area) — 지역별 사업자 검색, 위치 반경 기반 사업자 검색, 근로자수·기업 규모별 검색<br>[`korean-business-search-pro`](https://www.npmjs.com/package/korean-business-search-pro) — 기업 재무·상장사 검색, 벤처기업·투자유치 기업 검색, 공공 입찰 참여 기업 검색, 사업자 통계·시장 분석 API<br>[`korean-venture-check`](https://www.npmjs.com/package/korean-venture-check) — 벤처기업 정보조회<br>[`korean-ecommerce-registration`](https://www.npmjs.com/package/korean-ecommerce-registration) — 통신판매업 신고 조회 | B2B 영업 리드 패키지 API · 거래처 목록 일괄 정제 · 주소 영업 이력 조회 · 사업장 인원 지표 조회 · 조달 실적 프로필 조회 · 개업·폐업 업체 조회 · 지역×업종 사업자 데이터 파일 · 기업 종합 분석 패키지 API · 상권·지역 분석 패키지 API · 거래처 컴플라이언스 리포트 · 부정당 제재 여부 확인(예/아니오) · 사업자 정상 영업 확인(예/아니오) · 사업자 대표자 일치 확인(예/아니오) · 거래처 온보딩 점검 묶음(영업·대표자·제재) · 세금계산서 발행 가능 판정 · 법인등기 요약 · 사업자 인허가 조회 · 조달청 계약 현황 조회 |
| 라이선스 정보 | - | 라이선스 정보 조회 · 이용내역 조회 · 결제내역 조회 |
| 기업·B2B | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 폐업 정리 패키지 조회 | 가맹점 매출 정산 패키지 조회 · 거래처 검증 서류 패키지 조회 · 온라인 판매업자 온보딩 패키지 조회 · 렌탈 법인·사업자 계약 검증 패키지 조회 |
| 사업자·금융 | - | 제재명단 조회(AML 스크리닝) |
| 사업 | - | 상권 밀도 확인 · 사업자 서류 유효 확인 |
| 상권 | - | 개폐업 추이 확인 · 업종 생존율 확인 · 공실 위험 확인 · 가게 영업상태 확인 · 상권 A/B 비교 · 신규 개업 확인 |
| 부동산·자동차 | - | 학교 기본정보·위치 조회 · 상권 업종 분석 · 경매 수익성 분석 · 지역 부동산 뉴스 |

</details>

<details>
<summary><b>차량 (42개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 자동차 | [`korean-car-flooding-check`](https://www.npmjs.com/package/korean-car-flooding-check) — 차량 침수차 여부 조회, 차량 폐차사고처리 여부 조회<br>**[`korean-vehicle-data`](https://www.npmjs.com/package/korean-vehicle-data) (이 패키지)** — 차종별 차량정보 조회, 차량목록 조회, 배출가스 인증정보 조회, 차량 부품정보 조회, 차량 부품 품번 조회<br>[`korean-vehicle-history`](https://www.npmjs.com/package/korean-vehicle-history) — 자동차등록원부 발급 접수, 차량 통합이력 조회<br>[`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전경력증명서 발급 접수, 대여 자격 확인 패키지 조회, 교통사고 처리 패키지 조회<br>[`korean-vehicle-recall`](https://www.npmjs.com/package/korean-vehicle-recall) — 자동차 리콜 여부<br>[`korean-hipass-unpaid`](https://www.npmjs.com/package/korean-hipass-unpaid) — 하이패스 미납 여부<br>[`korean-vehicle-tax-calc`](https://www.npmjs.com/package/korean-vehicle-tax-calc) — 자동차세 계산 | 차량 차대번호 해석 · 차량 정비 소모품 키트 · 차량 부품 적용성 확인 · 운전면허 벌점 조회 · 무인단속내역 조회 · 차량 소유자 확인 발급 접수 · 운전면허 유효 확인 조회 · 차량 말소·검사유효 여부 확인 발급 접수 · 차량 영업용 여부 확인 발급 접수 · 차량 차대번호 일치 확인 발급 접수 · 차량 정기검사 만료 확인 발급 접수 · 차량 압류·저당 여부 확인 조회 · 자동차세 체납 여부 확인 조회 · 의무보험 가입 여부 확인 조회 · 튜닝 이력 확인 조회 · 전손 처리 이력 확인 조회 · 침수 이력 확인(예/아니오) · 리콜·무상점검 대상 확인(예/아니오) · 중고차 매입 점검 묶음(침수·리콜) · 차대번호 해독 확인 · 타이어 규격 일치 확인 · 고속도로 통행료 조회 · 전기차 충전소 조회 · 유가 조회 · 자동차 종합 조회 패키지 |
| 부동산·자동차 | - | 중고차 시세 · 차종별 시세 추이 |

</details>

<details>
<summary><b>문서·서식·변환 (72개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 진위 확인 | [`korean-id-masking`](https://www.npmjs.com/package/korean-id-masking) — 개인정보 마스킹(주민등록번호), 외국인등록증 개인정보 마스킹, 여권 개인정보 마스킹, 주민등록증 개인정보 마스킹, 운전면허증 개인정보 마스킹 | - |
| OCR | [`korean-ocr`](https://www.npmjs.com/package/korean-ocr) — 이미지 텍스트 추출(OCR)<br>[`korean-card-ocr`](https://www.npmjs.com/package/korean-card-ocr) — 사업자 서류 판독(OCR), 결제카드 판독(OCR)<br>[`korean-id-ocr`](https://www.npmjs.com/package/korean-id-ocr) — 주민등록증 텍스트 추출(OCR), 운전면허증 텍스트 추출(OCR)<br>[`korean-passport-ocr`](https://www.npmjs.com/package/korean-passport-ocr) — 여권 텍스트 추출(OCR)<br>[`korean-resident-register-ocr`](https://www.npmjs.com/package/korean-resident-register-ocr) — 주민등록등본 텍스트 추출(OCR)<br>[`korean-foreigner-id-ocr`](https://www.npmjs.com/package/korean-foreigner-id-ocr) — 외국인등록증 텍스트 추출(OCR) | - |
| 파일 변환 | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 얼굴 모자이크 처리<br>[`korean-pdf-tools`](https://www.npmjs.com/package/korean-pdf-tools) — PDF 파일 DOCX 변환, PDF 파일 이미지 변환, PDF 파일 합치기, HTML PDF 변환, DOCX 파일을 PDF 파일로 변환<br>[`korean-excel-converter`](https://www.npmjs.com/package/korean-excel-converter) — JSON 데이터 EXCEL 파일 변환, base64 이미지 변환 | 파일 형식 변환 · 한글(HWP) 파일을 PDF로 변환 · 파일을 Markdown으로 변환 |
| 파일 추출 | [`korean-image-moderation`](https://www.npmjs.com/package/korean-image-moderation) — 선정적인 컨텐츠(NSFW) 탐지, 이미지 유사도 비교<br>[`korean-video-tools`](https://www.npmjs.com/package/korean-video-tools) — 동영상 MP3 추출, 동영상 미리보기 이미지 추출, 워드클라우드 생성 | - |
| 워터마크 | [`korean-watermark`](https://www.npmjs.com/package/korean-watermark) — 비가시성 워터마크 삽입, 비가시성 워터마크 조회, PDF 워터마크 삽입, Image 워터마크 삽입 | 이미지 워터마크 제거 · PDF 워터마크 제거 · 동영상 워터마크 제거 |
| 물체 인식 AI | [`korean-face-compare`](https://www.npmjs.com/package/korean-face-compare) — 이미지 얼굴 인식, 얼굴 유사도 비교<br>[`korean-ekyc`](https://www.npmjs.com/package/korean-ekyc) — eKYC 본인확인 | eKYC 임시 토큰 · eKYC 촬영 세션 · eKYC 촬영 서명 |
| 문서 | [`korean-form-document`](https://www.npmjs.com/package/korean-form-document) — 서식 자동작성, 서식 AI 채우기 | 문서 구조화 준비 확인 · 서식 자동채움 입력 정리 · 문서 만들기 · 내 문서 목록 · 내 문서 열기 · 문서 수정 · 문서 삭제 · AI 문서 작성 · 문서 다운로드 견적 · 문서 DOCX 다운로드 · 문서 AI 이용 기준 · 서식·판본 불러오기 · 핵심 문서 작성 기준 · 문서 작성 보조 · 문서 검토 · 문서 첨부 목록 · 문서 첨부 추가 · 문서 첨부 삭제 · 문서·첨부 ZIP 다운로드 · 문서 PDF 다운로드 · 문서 작성 단계 견적 · 대화 문서 작성 시작 · 문서 작성 상태 · 문서 작성 추가 답변 · 문서 초안 저장 · 문서 작성 취소 · 문서 자료·규칙 검증 · 문서 완성본 확정 |

</details>

<details>
<summary><b>생활·행정·세금·보험 증명서 (122개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 금융 | [`korean-crypto-market`](https://www.npmjs.com/package/korean-crypto-market) — 암호화폐 통합 시세·김치프리미엄<br>[`korean-exchange-rate`](https://www.npmjs.com/package/korean-exchange-rate) — 환율 조회(월평균·연평균·일별) | - |
| 사회보험 | [`korean-employment-cert`](https://www.npmjs.com/package/korean-employment-cert) — 재직·보험료 확인 조회<br>[`korean-pension-history`](https://www.npmjs.com/package/korean-pension-history) — 국민연금 가입내역 조회, 국민연금 경력 이력 조회, 국민연금 연금산정용 가입내역 확인서 발급 접수, 국민연금 일시금 지급내역 발급 접수, 국민연금 개인회생 신청용 확인서 발급 접수, 국민연금 연금소득 원천징수영수증 발급 접수, 국민연금 수급증명서 재 발급 접수<br>[`korean-pension-cert`](https://www.npmjs.com/package/korean-pension-cert) — 국민연금 소득공제용 납부확인서 조회, 국민연금 가입자 가입증명 발급 접수, 국민연금 가입자증명서 발급 접수, 국민연금보험료 납부확인서 발급 접수, 국민연금보험료 미납증명 발급 접수, 국민연금 통합 조회<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 국가 건강검진 결과 조회, 사업장 4대 사회보험료 조회, 건강·연금보험료 납부 현황 조회, 건강보험 통합조회· 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 국민연금 증명서 통합 발급 접수, 개인회생 국민연금 증빙 통합 발급 접수 | - |
| 국세 | [`korean-personal-tax-records`](https://www.npmjs.com/package/korean-personal-tax-records) — 금융소득(이자·배당) 조회, 소득자료 확인 조회, 국세 신고내역 조회, 지급명세서 제출내역 조회, 근로소득지급명세서 조회, 국세 신고서 원본 PDF 조회, 소득 통합 조회, 국세 신고·납부 통합 조회<br>[`korean-cash-receipt`](https://www.npmjs.com/package/korean-cash-receipt) — 현금영수증 소득공제 내역 조회, 현금영수증 발급 접수, 현금영수증 취소 조회, 현금영수증 정정 조회, 현금영수증 발급내역 조회<br>[`korean-income-cert`](https://www.npmjs.com/package/korean-income-cert) — 일용·간이·용역 소득내역 조회<br>[`korean-tax-cert`](https://www.npmjs.com/package/korean-tax-cert) — 국세 납부·환급·체납 조회<br>[`korean-business-sales-purchase`](https://www.npmjs.com/package/korean-business-sales-purchase) — 가맹점 매출내역 누계 조회, 사업자 매입내역 누계 조회, 소비자 사용내역 누계 조회, 사업자 매출 조회, 사업자 매입 조회, 사업자 증빙서류 통합 발급 접수<br>[`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 소득금액증명 발급 접수, 부가가치세 과세표준증명 발급 접수, 표준재무제표증명 발급 접수, 납부내역증명(납세사실증명) 발급 접수, 납세증명서 발급 접수, 폐업사실증명 발급 접수<br>[`korean-pension-certificates`](https://www.npmjs.com/package/korean-pension-certificates) — 연금보험료등 소득세액 공제확인서 발급 접수<br>[`korean-biz-registration-cert`](https://www.npmjs.com/package/korean-biz-registration-cert) — 사업자등록증명 발급 접수<br>[`korean-etax-invoice`](https://www.npmjs.com/package/korean-etax-invoice) — 전자세금계산서 매출내역 조회, 전자세금계산서 매입내역 조회, 전자세금계산서 매출 합계표 조회, 전자세금계산서 매입 합계표 조회, 전자세금계산서 매입·매출 통계 조회, 전자세금계산서 발급 접수, 수정세금계산서 발급 접수, 전자세금계산서 전송 상태 조회<br>[`korean-tax-invoice-partners`](https://www.npmjs.com/package/korean-tax-invoice-partners) — 전자세금계산서 거래처 목록 조회, 전자세금계산서 내품목 목록 조회 | 소득 증빙서류 통합 발급 접수 · 개인 국세 통합 조회 · 사업자 국세 통합 조회 |
| 증명서 | [`korean-family-cert`](https://www.npmjs.com/package/korean-family-cert) — 기본증명서 발급 접수, 가족관계증명서 발급 접수, 혼인관계증명서 발급 접수, 가족관계 증명서 통합 발급 접수<br>[`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 건강보험료 납부확인서 발급 접수 | 기본증명서 상세 발급 접수 · 가족관계증명서 상세 발급 접수 · 혼인관계증명서 상세 발급 접수 · 입양관계증명서 발급 접수 · 입양관계증명서 상세 발급 접수 · 친양자입양관계증명서 발급 접수 · 친양자입양관계증명서 상세 발급 접수 |
| 운전면허·범칙금 | [`korean-driver-license-check`](https://www.npmjs.com/package/korean-driver-license-check) — 운전면허 조회, 기납 과태료·범칙금 조회, 7년 무사고 조회, 운전·차량 행정 통합 조회 | 운전면허 보유·상태 조회 · 운전면허 정지기간 조회 · 운전면허 결격기간 조회 · 국제운전면허 발급 조회 · 교통 미납과태료 조회 · 교통 기납과태료 조회 · 교통 미납범칙금 조회 · 교통 기납범칙금 조회 · 교통법규 위반 사실확인 요청 조회 · 교통사고 사실확인원 대상 조회 · 교통민원 통합 조회 |
| 지방세 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 지방세 납부·환급 조회 | 지방세 내역 조회 |
| 주택금융 | [`korean-housing-finance`](https://www.npmjs.com/package/korean-housing-finance) — 주택담보대출 조회, 주택자금대출 보증료 미환급금 조회, 주택연금 보증잔액 조회, 주택금융 대출진행단계 조회, 모기지론 신청결과 조회, 주택금융 통합 조회 | - |
| 행정·과태료 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 주정차 과태료 납부 대상 확인 조회, 국가기술자격증 진위확인 조회<br>[`korean-resident-registration`](https://www.npmjs.com/package/korean-resident-registration) — 주민등록표등본 발급 접수, 주민등록표초본 발급 접수 | - |
| 전력요금 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 전기요금 납부내역 조회 | - |
| 세금 | [`korean-tax-clearance-cert`](https://www.npmjs.com/package/korean-tax-clearance-cert) — 지방세 납세증명서 발급 접수 | 건강·연금보험료 체납 확인 조회 · 지방세 체납 확인 발급 접수 · 임대인 국세 체납 확인 발급 접수 |
| 출입국 | [`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 출입국에 관한 사실증명 발급 접수 | - |
| 민원서류 | - | 민원서류 통합 조회 |
| 금융·대출·보험·세무 | [`korean-verification-packages`](https://www.npmjs.com/package/korean-verification-packages) — 연말정산·종소세 패키지 조회, 개인회생·파산 신청 패키지 조회, 사업자 대출·정책자금 패키지 조회 | 법인 대출·정책자금 패키지 조회 · 부가가치세 통합 조회 패키지 조회 · 렌탈 고객 확인 패키지 조회 |
| 통신 | - | SKT 휴대폰 가입정보 조회 · KT 휴대폰 가입정보 조회 · LG U+ 휴대폰 가입정보 조회 · SKT 가입·약정·단말·청구 통합 조회 · KT 가입·약정·단말·청구 통합 조회 · LG U+ 가입·약정·단말·청구 통합 조회 |

</details>

<details>
<summary><b>AI·LLM·생성 (31개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 파일 변환 | [`korean-stt`](https://www.npmjs.com/package/korean-stt) — 오디오 텍스트 변환(STT)<br>[`korean-voice-change`](https://www.npmjs.com/package/korean-voice-change) — 음성 변조 | - |
| AI | [`korean-llm-chat`](https://www.npmjs.com/package/korean-llm-chat) — LLM 모델 카탈로그·가격·컨텍스트, LLM 채팅 API 레퍼런스<br>[`korean-chat-session`](https://www.npmjs.com/package/korean-chat-session) — LLM 대화 세션 관리 API<br>[`korean-text-summary`](https://www.npmjs.com/package/korean-text-summary) — 텍스트 요약 AI, 텍스트 다듬기 AI<br>[`korean-text-normalize`](https://www.npmjs.com/package/korean-text-normalize) — 한글 표기 정규화 AI | LLM 단발 호출 가이드 · LLM 멀티챗 가이드 · LLM 챗봇 구축 가이드 · AI 에이전트(비서) 구축 가이드 · DeepSeek Flash·Pro 대화 API · 문서 스키마 값 추출 · 계약 핵심 조항 추출 · 텍스트 번역 · 텍스트 임베딩 벡터 |
| AI•LLM | [`korean-ai-narration`](https://www.npmjs.com/package/korean-ai-narration) — 한국어 AI 내레이션 TTS<br>[`korean-image-ai`](https://www.npmjs.com/package/korean-image-ai) — 에이픽 이미지 AI<br>[`korean-ai-video`](https://www.npmjs.com/package/korean-ai-video) — Seedance 영상 생성 AI, Veo 영상 생성 AI, Kling 영상 생성 AI | Gemini Omni 영상 생성 AI · Wan 3.0 영상 생성 AI · MiniMax H3 영상 생성 AI · Grok Imagine Video 영상 생성 AI · Vidu Q4 Preview 영상 생성 AI · Magi 2 영상 생성 AI · HappyWan 영상 생성 AI · HappyHorse 영상 생성 AI · 문서 정형화 추출 |

</details>

<details>
<summary><b>업무 유틸리티 (93개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 정보 조회 | [`korean-insurance-premium-cert`](https://www.npmjs.com/package/korean-insurance-premium-cert) — 고용·산재보험 사업장 부과내역 조회, 중소기업사업주 기준보수이력 조회<br>[`korean-life-records`](https://www.npmjs.com/package/korean-life-records) — 여권 발급 상태 조회, 여권 발급 이력 조회, 병적증명서 발급 접수 | 나의사건검색 조회 · 광주 상수도요금 전자고지 신청 결과 조회 · 조회 API 공통 가이드 |
| 배송 | [`korean-parcel-tracking`](https://www.npmjs.com/package/korean-parcel-tracking) — 택배 배송조회<br>[`korean-parcel-auto-tracking`](https://www.npmjs.com/package/korean-parcel-auto-tracking) — 택배 배송조회(자동) | - |
| 도메인·IP 정보 조회 | [`korean-domain-whois`](https://www.npmjs.com/package/korean-domain-whois) — 도메인으로 IP 조회, IP로 도메인 조회, IP 변경 이력 조회, WHOIS 조회<br>[`korean-geocode`](https://www.npmjs.com/package/korean-geocode) — 도메인/IP 위치 조회<br>[`korean-ip-intel`](https://www.npmjs.com/package/korean-ip-intel) — IP 평판 통합 조회 | IP 위협·악성 행위 조회 · IP 대량 위협 조회 · IP 위협 피드 · IP 위치 기본 조회 · IP 위치·네트워크 상세 조회 · IP ASN 조회 · IP ISP 조회 · IP 도메인 조회 · IP 연결 유형 조회 · IP 네트워크 대역 조회 · IP 위치 정확도 조회 · IP EU 국가 여부 조회 · IP 기업·조직 정보 조회 · IP VPN 여부 판정 · IP 프록시 여부 판정 · IP 호스팅 여부 판정 · IP Tor 출구 여부 판정 · IP 익명 네트워크 종합 판정 · IP 위험도 점수 · IP 지역 정책 판정 · IP 봇 가능성 점수 · IP 위치·위험 일괄 조회 |
| 사이트 정보 | [`korean-url-screenshot`](https://www.npmjs.com/package/korean-url-screenshot) — URL HTML 추출, URL 화면캡처<br>[`korean-url-to-markdown`](https://www.npmjs.com/package/korean-url-to-markdown) — URL을 Markdown·JSON으로 변환<br>[`korean-url-tools`](https://www.npmjs.com/package/korean-url-tools) — 웹페이지 캡처+텍스트 좌표, URL 유사도 비교 | - |
| 기타 | [`korean-holiday`](https://www.npmjs.com/package/korean-holiday) — 공휴일 조회<br>[`korean-address-search`](https://www.npmjs.com/package/korean-address-search) — 도로명주소 조회 | - |
| 공간정보 | [`korean-address-tools`](https://www.npmjs.com/package/korean-address-tools) — 주소 표준화·코드 변환, 주소 검색·정규화, 행정구역 코드 조회, 주소 동일성 판정, 주소 품질 진단, 주소 자동완성, 주소록 중복·권역 정비<br>[`korean-geocode-batch`](https://www.npmjs.com/package/korean-geocode-batch) — 대량 주소 좌표 변환, 좌표→주소·행정구역, 장소 검색·거리 정렬<br>[`korean-geo-measure`](https://www.npmjs.com/package/korean-geo-measure) — 좌표 거리·면적 측량, GeoJSON 면적·포함 분석, 행정구역 경계·면적 분석<br>[`korean-location-score`](https://www.npmjs.com/package/korean-location-score) — 주변 생활시설 분석, 입지 종합 점수 | 행정동 인구 통계 · 행정동 가구 통계 · 행정동 사업체 통계 · 행정동 경계 GeoJSON · 좌표계 변환 (WGS84·UTM-K) · 좌표 → 행정동·도로명 주소 · 서울 생활인구 (행정동) · 서울 생활인구 (자치구 일별) · 서울 골목상권 추정매출 · 지하철역 승하차 유동 · 상권 사업체 밀도 · 상권 업종 구성비 · 상권 개폐업 추이 · 상권 경쟁 사업체 목록 · 상권 빈 점포·폐업 스캔 · 사업체 영업상태 조회 · 업종 생존 통계 · 두 상권 비교 · 상권 밀도 격자 · 최근 신규 점포 스캔 · 경매 입지 브리핑 · 상권 월매출 추정 · 골목상권 피크타임 리포트 · 입지 A/B 비교 · 유동인구 시계열 · 연령구조·고령화 · 소멸위험 진단 · 지하철역 혼잡도 확인 · 저녁 유동인구 확인 |
| 보안·위협 조회 | - | IP 위협 이력 조회 · 가상자산 지갑 위협 이력 조회 · 해외 발신번호 신고 이력 조회 · 악성 해킹 IP 목록 조회 |

</details>

<details>
<summary><b>웹·검색·SNS (33개)</b></summary>

| 분류 | 기능별 패키지 (npm·GitHub) | 패키지 없이 `apick-api`·`apick-mcp`·REST API 로 쓰는 상품 |
| --- | --- | --- |
| 커머스 | [`korean-commerce-watch`](https://www.npmjs.com/package/korean-commerce-watch) — 가격 변동 감지, 네이버 검색 순위 | 쿠팡 상품 조회 · 네이버 브랜드스토어 상품 조회 · 쇼핑몰 비교 검색 |
| 구글 검색 | [`korean-google-search`](https://www.npmjs.com/package/korean-google-search) — 구글 키워드 검색<br>[`korean-google-media-search`](https://www.npmjs.com/package/korean-google-media-search) — 구글 이미지 검색(키워드로 검색), 구글 뉴스 검색, 구글 쇼핑 검색, 구글 지도 장소 검색, 구글 검색 순위 확인<br>[`korean-reverse-image-search`](https://www.npmjs.com/package/korean-reverse-image-search) — 구글 렌즈 검색(이미지로 검색) | - |
| 웹 | - | 웹 페이지 변경 확인 |
| 개발 | - | 웹훅 서명 확인 |
| 사이트 정보 | - | 웹페이지 본문 추출(Markdown·JSON) · URL 리더(Jina 호환) · 사이트 URL 지도 · 페이지 링크 추출 · 페이지 메타데이터 · 사이트맵 URL 목록 · PDF 텍스트 추출 · 페이지 변경 감지 · 구조화 데이터 추출 · 사이트 내 검색 · 한국형 웹 검색 · 사이트 전체 페이지 탐색 · 여러 URL 한 번에 · llms.txt 생성 · 딥 리서치(근거 링크 포함 종합 답변) |
| B2B 리드 | - | 채용공고 검색 · 채용 증가 신호 · 정부 지원사업 공고 · 기업 뉴스 조회 |

</details>

## 자주 묻는 질문 / FAQ

**어떤 함수부터 쓰면 되나요?**

`listVehicles`로 차량 목록을 찾은 뒤 차종 정보·배출가스·부품 조회 함수로 이어서 호출하는 흐름을 권장합니다.

**Which function should I start with?**

We recommend finding vehicles with `listVehicles`, then continuing with the vehicle model info, emissions, and parts lookup functions.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**Are error responses charged?**

No. Error responses are not charged; points are deducted only for successfully processed requests.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

**Can I check the integration first without being charged?**

With the `{ test: true }` option, you can check the request and response format using a fixed response that is not charged.

## 함께 쓰는 라이브러리 / Related packages

| 패키지 Package | npm | GitHub |
| --- | --- | --- |
| korean-vehicle-history | [npm](https://www.npmjs.com/package/korean-vehicle-history) | [GitHub](https://github.com/lead788/korean-vehicle-history) |
| korean-vehicle-tax-calc | [npm](https://www.npmjs.com/package/korean-vehicle-tax-calc) | [GitHub](https://github.com/lead788/korean-vehicle-tax-calc) |

## 링크 / Links

- [개발가이드 Developer guide](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)
- [에이픽 APICK](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)
- 통합 SDK(모든 상품) / Unified SDK: [`apick-api`](https://www.npmjs.com/package/apick-api) · [GitHub](https://github.com/lead788/apick-api)
- AI 도구(MCP, 모든 상품) / MCP tools: [`apick-mcp`](https://www.npmjs.com/package/apick-mcp) · [GitHub](https://github.com/lead788/apick-mcp)
- 기능별 패키지 전체 모음 / All feature packages: [awesome-korean-api](https://github.com/lead788/awesome-korean-api)

## 라이선스 / License

MIT
