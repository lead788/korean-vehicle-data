# korean-vehicle-data — 차량 제원·부품 정보 (Korean vehicle catalog, emission and parts data)

[![npm](https://img.shields.io/npm/v/korean-vehicle-data.svg)](https://www.npmjs.com/package/korean-vehicle-data) [![license](https://img.shields.io/npm/l/korean-vehicle-data.svg)](LICENSE)

**차량 목록, 차종별 정보, 배출가스 인증, 부품 품번을 조회하는 Node.js 라이브러리.** Korean vehicle catalog, model info, emission certification and parts number lookup.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [개발가이드](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-vehicle-data
```

```js
const { listVehicles } = require('korean-vehicle-data');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await listVehicles({ maker: 'sample-maker', model: 'sample-model' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await listVehicles({ maker: 'sample-maker', model: 'sample-model' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**차량목록 조회** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/vehicle_catalog/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maker":"sample-maker","model":"sample-model"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/vehicle_catalog \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maker":"sample-maker","model":"sample-model"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [차량목록 조회 개발가이드](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-vehicle-data` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-vehicle-data').listVehicles({'maker':'sample-maker','model':'sample-model'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { listVehicles } = require('korean-vehicle-data');

const result = await listVehicles({ maker: 'sample-maker', model: 'sample-model' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `listVehicles()` | 차량목록 조회 | 10P |
| `getVehicleModelInfo()` | 차종별 차량정보 조회 | 20P |
| `getVehicleEmission()` | 배출가스 인증정보 조회 | 20P |
| `searchVehicleParts()` | 차량 부품정보 조회 | 40P |
| `getVehiclePart()` | 차량 부품 품번 조회 | 40P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `listVehicles(input, options?)` — 차량목록 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `maker` | string | 선택 | 브랜드입니다. 예: `테슬라`, `현대`, `BMW`. 영문 표기(`Tesla`, `Hyundai`)와 `(주)` 같은 꼬리 표기도 받습니다. |
| `model` | string | 선택 | 차명입니다. 예: `모델 Y`, `K5`. 영문 차명(`Model Y`)도 표준 차명으로 바꿔 찾습니다. |
| `modelYear` | string | 선택 | 연식입니다. `2026`, `26`, `26년식` 형식을 받습니다. |
| `trim` | string | 선택 | 등급입니다. 예: `프리미엄 rwd`, `Premium RWD`. 한글·영문 표기를 같은 등급으로 비교합니다. |
| `specId` | integer | 선택 | 제원관리번호(목록의 `제원관리번호`)입니다. 넣으면 그 한 건만 돌려주며 다른 조건은 무시합니다. |
| `tireOnly` | boolean | 선택 | `true`면 타이어 규격이 있는 차량만 돌려줍니다. |
| `limit` | integer | 선택 | 한 번에 돌려줄 최대 건수입니다. 기본 1,000, 최대 10,000입니다. |
| `offset` | integer | 선택 | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣어 이어 조회합니다. |

응답 예시:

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
    "cost": 10,
    "ms": 35,
    "pl_id": -1
  }
}
```

### `getVehicleModelInfo(input, options?)` — 차종별 차량정보 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `maker` | string | 선택 | 브랜드입니다. 예: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. 영문 표기(`Hyundai`, `Mercedes-Benz`)와 `현대자동차`·`(주)` 같은 꼬리 표기도 받습니다. `model` 없이 보내면 그 브랜드의 차종 목록을 돌려줍니다. |
| `model` | string | 선택 | 차명 또는 차명·연식·등급·승차인원을 한 줄에 적은 검색어입니다. 예: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. 아래 검색어 규칙대로 나눠 읽습니다. 비우면 목록을 돌려줍니다. |
| `modelYear` | string | 선택 | 연식입니다. `2024`, `24`, `24년식`, `2024년형` 형식만 받습니다. 두 자리는 90~99를 1990년대, 나머지를 2000년대로 봅니다. `model`에 함께 적어도 되지만 두 연식이 다르면 입력 오류입니다. |
| `trim` | string | 선택 | 등급·트림입니다. 예: `프레스티지`, `GTS`. `4인승`처럼 승차인원을 함께 적어도 됩니다. |

### `getVehicleEmission(input, options?)` — 배출가스 인증정보 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `cert_no` | string | 선택 | 배출가스인증번호입니다. 영문·숫자·하이픈(`-`)으로 된 6~30자이며 첫 글자는 영문 또는 숫자입니다. 소문자로 보내도 대문자로 바꿔 조회하고, 앞뒤 공백은 지웁니다. 하이픈은 표지판에 적힌 그대로 넣습니다. 예: `KMY-SY-13-24` |

### `searchVehicleParts(input, options?)` — 차량 부품정보 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `model` | string | 선택 | 차명입니다. 예: `코나`, `그랜저`, `K5`. |
| `maker` | string | 선택 | 제조사입니다. 예: `현대`, `기아`, `제네시스`. |
| `modelYear` | integer | 선택 | 연식입니다. 예: `2022`. 연식을 모르는 부품은 연식 조건과 함께 찾을 때도 포함됩니다. |
| `partKind` | string | 선택 | 부품 분류입니다. `wheel`·`headlamp`·`taillamp`·`brake`·`filter`·`engine`·`suspension`·`body`·`other` 중 하나이며 한글 이름도 받습니다. |
| `limit` | integer | 선택 | 한 번에 돌려줄 최대 건수입니다. 기본 50, 최대 500입니다. |
| `offset` | integer | 선택 | 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣습니다. |

응답 예시:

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

### `getVehiclePart(input, options?)` — 차량 부품 품번 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `partNo` | string | 선택 | OEM 품번입니다. 예: `58101J3000`, `52910-H5000`. 공백·하이픈은 자동 정리하며 4자 이상이어야 합니다. |

응답 예시:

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

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 함수부터 쓰면 되나요?**

`listVehicles`로 차량 목록을 찾은 뒤 차종 정보·배출가스·부품 조회 함수로 이어서 호출하는 흐름을 권장합니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-vehicle-history | [npm](https://www.npmjs.com/package/korean-vehicle-history) | [GitHub](https://github.com/lead788/korean-vehicle-history) |
| korean-vehicle-tax-calc | [npm](https://www.npmjs.com/package/korean-vehicle-tax-calc) | [GitHub](https://github.com/lead788/korean-vehicle-tax-calc) |

## 링크

- [개발가이드](https://apick.app/dev_guide/vehicle_catalog?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-vehicle-data)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
