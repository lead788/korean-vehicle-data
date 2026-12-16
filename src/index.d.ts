export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface ListVehiclesInput {
	/** 브랜드입니다. 예: `테슬라`, `현대`, `BMW`. 영문 표기(`Tesla`, `Hyundai`)와 `(주)` 같은 꼬리 표기도 받습니다. */
	maker?: string;
	/** 차명입니다. 예: `모델 Y`, `K5`. 영문 차명(`Model Y`)도 표준 차명으로 바꿔 찾습니다. */
	model?: string;
	/** 연식입니다. `2026`, `26`, `26년식` 형식을 받습니다. */
	modelYear?: string;
	/** 등급입니다. 예: `프리미엄 rwd`, `Premium RWD`. 한글·영문 표기를 같은 등급으로 비교합니다. */
	trim?: string;
	/** 제원관리번호(목록의 `제원관리번호`)입니다. 넣으면 그 한 건만 돌려주며 다른 조건은 무시합니다. */
	specId?: number;
	/** `true`면 타이어 규격이 있는 차량만 돌려줍니다. */
	tireOnly?: boolean;
	/** 한 번에 돌려줄 최대 건수입니다. 기본 1,000, 최대 10,000입니다. */
	limit?: number;
	/** 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣어 이어 조회합니다. */
	offset?: number;
}
/** 차량목록 조회 */
export function listVehicles(input: ListVehiclesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVehicleModelInfoInput {
	/** 브랜드입니다. 예: `현대`, `기아`, `제네시스`, `BMW`, `렉서스`. 영문 표기(`Hyundai`, `Mercedes-Benz`)와 `현대자동차`·`(주)` 같은 꼬리 표기도 받습니다. `model` 없이 보내면 그 브랜드의 차종 목록을 돌려줍니다. */
	maker?: string;
	/** 차명 또는 차명·연식·등급·승차인원을 한 줄에 적은 검색어입니다. 예: `더 뉴 K5`, `520i`, `파나메라 gts 4인승 19년식`. 아래 검색어 규칙대로 나눠 읽습니다. 비우면 목록을 돌려줍니다. */
	model?: string;
	/** 연식입니다. `2024`, `24`, `24년식`, `2024년형` 형식만 받습니다. 두 자리는 90~99를 1990년대, 나머지를 2000년대로 봅니다. `model`에 함께 적어도 되지만 두 연식이 다르면 입력 오류입니다. */
	modelYear?: string;
	/** 등급·트림입니다. 예: `프레스티지`, `GTS`. `4인승`처럼 승차인원을 함께 적어도 됩니다. */
	trim?: string;
}
/** 차종별 차량정보 조회 */
export function getVehicleModelInfo(input: GetVehicleModelInfoInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVehicleEmissionInput {
	/** 배출가스인증번호입니다. 영문·숫자·하이픈(`-`)으로 된 6~30자이며 첫 글자는 영문 또는 숫자입니다. 소문자로 보내도 대문자로 바꿔 조회하고, 앞뒤 공백은 지웁니다. 하이픈은 표지판에 적힌 그대로 넣습니다. 예: `KMY-SY-13-24` */
	cert_no?: string;
}
/** 배출가스 인증정보 조회 */
export function getVehicleEmission(input: GetVehicleEmissionInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SearchVehiclePartsInput {
	/** 차명입니다. 예: `코나`, `그랜저`, `K5`. */
	model?: string;
	/** 제조사입니다. 예: `현대`, `기아`, `제네시스`. */
	maker?: string;
	/** 연식입니다. 예: `2022`. 연식을 모르는 부품은 연식 조건과 함께 찾을 때도 포함됩니다. */
	modelYear?: number;
	/** 부품 분류입니다. `wheel`·`headlamp`·`taillamp`·`brake`·`filter`·`engine`·`suspension`·`body`·`other` 중 하나이며 한글 이름도 받습니다. */
	partKind?: string;
	/** 세부분류입니다. 예: `brake_pad`, `oil_filter`, `wiper`, `belt` 또는 한글 이름(`브레이크 패드`). */
	subKind?: string;
	/** 엔진 조건입니다. 예: `GDI`, `디젤`, `하이브리드`, `2.0L`. 적용성 정보에 해당 엔진이 있는 부품만 돌려줍니다. */
	engine?: string;
	/** 바디 조건입니다. 예: `SUV`, `세단`, `4door`. */
	bodyType?: string;
	/** 트림 조건입니다. 예: `Modern`. 적용성 정보의 트림·옵션 문구에 포함되는지 비교합니다. */
	trim?: string;
	/** 한 번에 돌려줄 최대 건수입니다. 기본 50, 최대 500입니다. */
	limit?: number;
	/** 건너뛸 건수입니다. 기본 0입니다. 응답의 `다음오프셋`을 그대로 넣습니다. */
	offset?: number;
}
/** 차량 부품정보 조회 */
export function searchVehicleParts(input: SearchVehiclePartsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetVehiclePartInput {
	/** OEM 품번입니다. 예: `58101J3000`, `52910-H5000`. 공백·하이픈은 자동 정리하며 4자 이상이어야 합니다. */
	partNo?: string;
}
/** 차량 부품 품번 조회 */
export function getVehiclePart(input: GetVehiclePartInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	listVehicles(input: ListVehiclesInput, options?: ApickOptions): Promise<ApickResponse>;
	getVehicleModelInfo(input: GetVehicleModelInfoInput, options?: ApickOptions): Promise<ApickResponse>;
	getVehicleEmission(input: GetVehicleEmissionInput, options?: ApickOptions): Promise<ApickResponse>;
	searchVehicleParts(input: SearchVehiclePartsInput, options?: ApickOptions): Promise<ApickResponse>;
	getVehiclePart(input: GetVehiclePartInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof listVehicles;
export default main;
