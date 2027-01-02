import { useId } from "react";

interface ProjectSchematicProps {
  id: string;
}

const FONT_SANS = "var(--font-hanken), system-ui, sans-serif";
const FONT_MONO =
  "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace";

function VectoRexSchematic({ titleId }: { titleId: string }) {
  return (
    <svg
      viewBox="0 0 400 166"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-labelledby={titleId}
      className="block h-auto w-full"
    >
      <title id={titleId}>
        VectoRex .dat binary byte offsets 0x00 to 0x18 and HNSW vs exact latency bar chart
      </title>
      <rect
        x={2}
        y={2}
        width={396}
        height={162}
        rx={10}
        fill="var(--surface)"
        stroke="var(--blue-border)"
        strokeWidth={1.2}
      />

      {/* Top section: .dat binary byte map */}
      <text
        x={16}
        y={22}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        .DAT BINARY HEADER (0x00 – 0x18+)
      </text>
      <text
        x={384}
        y={22}
        textAnchor="end"
        fontSize={9}
        fontWeight={600}
        fill="#5b6f95"
        fontFamily={FONT_SANS}
      >
        CRC / format guard
      </text>

      {/* Byte boxes */}
      <rect
        x={14}
        y={31}
        width={78}
        height={44}
        rx={7}
        fill="var(--blue-bg)"
        stroke="#4986e9"
        strokeWidth={1.35}
      />
      <text
        x={53}
        y={45.5}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        0x00 · u32
      </text>
      <text
        x={53}
        y={61.5}
        textAnchor="middle"
        fontSize={9.6}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_MONO}
      >
        &quot;VREX&quot;
      </text>

      <rect
        x={97}
        y={31}
        width={54}
        height={44}
        rx={7}
        fill="var(--blue-bg)"
        stroke="var(--blue-stroke)"
        strokeWidth={1.25}
      />
      <text
        x={124}
        y={45.5}
        textAnchor="middle"
        fontSize={8.3}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        0x04
      </text>
      <text
        x={124}
        y={61.5}
        textAnchor="middle"
        fontSize={9.3}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_MONO}
      >
        ver=1
      </text>

      <rect
        x={156}
        y={31}
        width={60}
        height={44}
        rx={7}
        fill="var(--blue-bg)"
        stroke="var(--blue-stroke)"
        strokeWidth={1.25}
      />
      <text
        x={186}
        y={45.5}
        textAnchor="middle"
        fontSize={8.3}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        0x08
      </text>
      <text
        x={186}
        y={61.5}
        textAnchor="middle"
        fontSize={9.2}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_MONO}
      >
        dim:u64
      </text>

      <rect
        x={221}
        y={31}
        width={62}
        height={44}
        rx={7}
        fill="var(--blue-bg)"
        stroke="var(--blue-stroke)"
        strokeWidth={1.25}
      />
      <text
        x={252}
        y={45.5}
        textAnchor="middle"
        fontSize={8.3}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        0x10
      </text>
      <text
        x={252}
        y={61.5}
        textAnchor="middle"
        fontSize={9.2}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_MONO}
      >
        cnt:u64
      </text>

      <rect
        x={288}
        y={31}
        width={98}
        height={44}
        rx={7}
        fill="var(--blue-deep)"
        stroke="var(--blue-ink)"
        strokeWidth={1.35}
        strokeDasharray="3.5 2.5"
      />
      <text
        x={337}
        y={45.5}
        textAnchor="middle"
        fontSize={8.3}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        0x18 · payload
      </text>
      <text
        x={337}
        y={61.5}
        textAnchor="middle"
        fontSize={8.9}
        fontWeight={700}
        fill="#1e3f7a"
        fontFamily={FONT_MONO}
      >
        id+f32[dim]…
      </text>

      <line x1={16} y1={90} x2={384} y2={90} stroke="#e4eefc" strokeWidth={1.15} />

      {/* Bottom section: Latency comparison */}
      <text
        x={16}
        y={108}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_SANS}
      >
        100K 64-d query latency (vs exact brute force)
      </text>

      <text
        x={16}
        y={128}
        fontSize={9.5}
        fontWeight={600}
        fill="var(--muted-ink)"
        fontFamily={FONT_SANS}
      >
        Exact scan
      </text>
      <rect
        x={86}
        y={118}
        width={232}
        height={14}
        rx={5}
        fill="#e6eefc"
        stroke="var(--blue-border)"
        strokeWidth={1}
      />
      <text
        x={326}
        y={128.5}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--muted-ink)"
        fontFamily={FONT_MONO}
      >
        13.0 ms
      </text>

      <text
        x={16}
        y={150}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_SANS}
      >
        HNSW index
      </text>
      <rect
        x={86}
        y={140}
        width={116}
        height={14}
        rx={5}
        fill="#4986e9"
        stroke="var(--blue-ink)"
        strokeWidth={1}
      />
      <text
        x={210}
        y={150.5}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--blue-ink)"
        fontFamily={FONT_MONO}
      >
        6.5 ms · 90% Recall@10
      </text>
    </svg>
  );
}

function TalkFlowSchematic({ titleId }: { titleId: string }) {
  return (
    <svg
      viewBox="0 0 400 166"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-labelledby={titleId}
      className="block h-auto w-full"
    >
      <title id={titleId}>
        TalkFlow 16 kHz PCM16 WebSocket pipeline splitting into WavLM CTC ASR and wav2vec2 phoneme-CTC alignment
      </title>
      <rect
        x={2}
        y={2}
        width={396}
        height={162}
        rx={10}
        fill="var(--surface)"
        stroke="var(--mint-border)"
        strokeWidth={1.2}
      />
      <text
        x={16}
        y={22}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_MONO}
      >
        ACOUSTIC ALIGNMENT PIPELINE
      </text>
      <text
        x={384}
        y={22}
        textAnchor="end"
        fontSize={9}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_SANS}
      >
        HMAC WebSockets
      </text>

      {/* Input stream box */}
      <rect
        x={14}
        y={54}
        width={84}
        height={58}
        rx={8}
        fill="var(--mint-bg)"
        stroke="#383942"
        strokeWidth={1.35}
      />
      <text
        x={56}
        y={75}
        textAnchor="middle"
        fontSize={9.6}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        16 kHz PCM16
      </text>
      <text
        x={56}
        y={89}
        textAnchor="middle"
        fontSize={8.7}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_SANS}
      >
        NumPy VAD
      </text>
      <text
        x={56}
        y={102}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={700}
        fill="#b43e25"
        fontFamily={FONT_MONO}
      >
        &quot;try zat…&quot;
      </text>

      {/* Fork arrows */}
      <path d="M98 74 C114 74, 114 54, 130 54" stroke="var(--mint-ink)" strokeWidth={1.5} />
      <path d="M126 50.8 131.5 54 126 57.2" stroke="var(--mint-ink)" strokeWidth={1.5} />
      <path d="M98 92 C114 92, 114 112, 130 112" stroke="var(--mint-ink)" strokeWidth={1.5} />
      <path d="M126 108.8 131.5 112 126 115.2" stroke="var(--mint-ink)" strokeWidth={1.5} />

      {/* Upper branch: WavLM ASR */}
      <rect
        x={134}
        y={34}
        width={128}
        height={42}
        rx={8}
        fill="#f6fcfa"
        stroke="var(--mint-stroke)"
        strokeWidth={1.25}
      />
      <text
        x={198}
        y={50}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        WavLM CTC ASR
      </text>
      <text
        x={198}
        y={65}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={600}
        fill="var(--muted-ink)"
        fontFamily={FONT_MONO}
      >
        base-plus 1.12 s
      </text>

      {/* Lower branch: wav2vec2 phoneme-CTC */}
      <rect
        x={134}
        y={90}
        width={128}
        height={46}
        rx={8}
        fill="#fff4f0"
        stroke="#e8856b"
        strokeWidth={1.35}
      />
      <text
        x={198}
        y={107}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--danger-ink)"
        fontFamily={FONT_SANS}
      >
        wav2vec2 phoneme-CTC
      </text>
      <text
        x={198}
        y={123}
        textAnchor="middle"
        fontSize={8.8}
        fontWeight={700}
        fill="#b43e25"
        fontFamily={FONT_MONO}
      >
        flags ð → z (&quot;zat&quot;)
      </text>

      {/* Join arrows */}
      <path d="M262 55 C277 55, 277 83, 292 83" stroke="var(--mint-ink)" strokeWidth={1.5} />
      <path d="M262 113 C277 113, 277 83, 292 83" stroke="#b43e25" strokeWidth={1.5} />
      <path d="M287.5 79.8 293.5 83 287.5 86.2" stroke="var(--mint-ink)" strokeWidth={1.55} />

      {/* Output Alignment & Score */}
      <rect
        x={295}
        y={47}
        width={91}
        height={72}
        rx={8}
        fill="var(--mint-deep)"
        stroke="#383942"
        strokeWidth={1.35}
      />
      <text
        x={340.5}
        y={66}
        textAnchor="middle"
        fontSize={9}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        CMUDict + NW
      </text>
      <text
        x={340.5}
        y={80}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_SANS}
      >
        GOP align
      </text>
      <rect
        x={307}
        y={90}
        width={67}
        height={19}
        rx={5}
        fill="var(--surface)"
        stroke="var(--mint-stroke)"
        strokeWidth={1}
      />
      <text
        x={340.5}
        y={103}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_MONO}
      >
        89.57
      </text>

      {/* Bottom bar */}
      <line x1={16} y1={145} x2={384} y2={145} stroke="#dff3ec" strokeWidth={1.1} />
      <text
        x={200}
        y={158}
        textAnchor="middle"
        fontSize={8.8}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_SANS}
      >
        Gates: 80 / 88 / 93 · Unmeasured metrics return null · 267 offline unit tests
      </text>
    </svg>
  );
}

function SevaLinkSchematic({ titleId }: { titleId: string }) {
  return (
    <svg
      viewBox="0 0 400 166"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-labelledby={titleId}
      className="block h-auto w-full"
    >
      <title id={titleId}>
        SevaLink AWS Mumbai ap-south-1 architecture from min-cost max-flow allocator through DynamoDB conditional writes and Streams to Telegram alerts
      </title>
      <rect
        x={2}
        y={2}
        width={396}
        height={162}
        rx={10}
        fill="var(--surface)"
        stroke="var(--apricot-border)"
        strokeWidth={1.2}
      />
      <text
        x={16}
        y={22}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--apricot-ink)"
        fontFamily={FONT_MONO}
      >
        AWS MUMBAI (ap-south-1) DISPATCH
      </text>
      <text
        x={384}
        y={22}
        textAnchor="end"
        fontSize={9}
        fontWeight={600}
        fill="var(--apricot-text)"
        fontFamily={FONT_SANS}
      >
        383 DUSIB records
      </text>

      {/* Step 1: Allocator */}
      <rect
        x={14}
        y={38}
        width={104}
        height={58}
        rx={8}
        fill="var(--apricot-bg)"
        stroke="#383942"
        strokeWidth={1.35}
      />
      <text
        x={66}
        y={56}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--apricot-ink)"
        fontFamily={FONT_SANS}
      >
        Python Lambda
      </text>
      <text
        x={66}
        y={70}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={600}
        fill="var(--apricot-text)"
        fontFamily={FONT_SANS}
      >
        Min-cost max-flow
      </text>
      <text
        x={66}
        y={84}
        textAnchor="middle"
        fontSize={8}
        fontWeight={700}
        fill="var(--apricot-ink)"
        fontFamily={FONT_MONO}
      >
        CRIT→HIGH→MED
      </text>

      {/* Arrow 1 */}
      <path d="M118 67h20" stroke="var(--apricot-ink)" strokeWidth={1.6} />
      <path d="M133 63.5 139 67 133 70.5" stroke="var(--apricot-ink)" strokeWidth={1.6} />

      {/* Step 2: DynamoDB conditional lock */}
      <rect
        x={141}
        y={35}
        width={114}
        height={64}
        rx={8}
        fill="var(--apricot-deep)"
        stroke="#383942"
        strokeWidth={1.4}
      />
      <text
        x={198}
        y={53}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_SANS}
      >
        DynamoDB
      </text>
      <text
        x={198}
        y={67}
        textAnchor="middle"
        fontSize={8.6}
        fontWeight={700}
        fill="var(--apricot-ink)"
        fontFamily={FONT_MONO}
      >
        if version == v
      </text>
      <rect
        x={155}
        y={75}
        width={86}
        height={16}
        rx={4.5}
        fill="var(--surface)"
        stroke="#e8b891"
        strokeWidth={1}
      />
      <text
        x={198}
        y={86.2}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        1 atomic claim
      </text>

      {/* Arrow 2 */}
      <path d="M255 67h20" stroke="#1b7f69" strokeWidth={1.6} />
      <path d="M270 63.5 276 67 270 70.5" stroke="#1b7f69" strokeWidth={1.6} />

      {/* Step 3: Streams -> Telegram */}
      <rect
        x={278}
        y={38}
        width={108}
        height={58}
        rx={8}
        fill="var(--mint-bg)"
        stroke="#1b7f69"
        strokeWidth={1.35}
      />
      <text
        x={332}
        y={56}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        DDB Streams
      </text>
      <text
        x={332}
        y={70}
        textAnchor="middle"
        fontSize={8.6}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_SANS}
      >
        Alerts Lambda
      </text>
      <text
        x={332}
        y={84}
        textAnchor="middle"
        fontSize={8.5}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_MONO}
      >
        → Telegram Bot
      </text>

      {/* Bottom confirmation chain */}
      <line x1={16} y1={114} x2={384} y2={114} stroke="#f5dfd0" strokeWidth={1.1} />
      <text
        x={16}
        y={130}
        fontSize={8.8}
        fontWeight={700}
        fill="var(--apricot-ink)"
        fontFamily={FONT_SANS}
      >
        Separate /trip confirmations (shortages stay visible):
      </text>

      <rect
        x={16}
        y={137}
        width={104}
        height={20}
        rx={5.5}
        fill="var(--apricot-bg)"
        stroke="var(--apricot-border)"
        strokeWidth={1}
      />
      <text
        x={68}
        y={150.3}
        textAnchor="middle"
        fontSize={8.7}
        fontWeight={600}
        fill="var(--apricot-ink)"
        fontFamily={FONT_SANS}
      >
        1. Volunteer delivery
      </text>
      <path d="M124 147h16" stroke="#a77858" strokeWidth={1.35} />
      <rect
        x={144}
        y={137}
        width={108}
        height={20}
        rx={5.5}
        fill="var(--apricot-bg)"
        stroke="var(--apricot-border)"
        strokeWidth={1}
      />
      <text
        x={198}
        y={150.3}
        textAnchor="middle"
        fontSize={8.7}
        fontWeight={600}
        fill="var(--apricot-ink)"
        fontFamily={FONT_SANS}
      >
        2. Shelter receipt
      </text>
      <path d="M256 147h16" stroke="#a77858" strokeWidth={1.35} />
      <rect
        x={276}
        y={137}
        width={108}
        height={20}
        rx={5.5}
        fill="var(--apricot-bg)"
        stroke="var(--apricot-border)"
        strokeWidth={1}
      />
      <text
        x={330}
        y={150.3}
        textAnchor="middle"
        fontSize={8.7}
        fontWeight={600}
        fill="var(--apricot-ink)"
        fontFamily={FONT_SANS}
      >
        3. Handout log
      </text>
    </svg>
  );
}

function FastCrudSchematic({ titleId }: { titleId: string }) {
  return (
    <svg
      viewBox="0 0 400 166"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-labelledby={titleId}
      className="block h-auto w-full"
    >
      <title id={titleId}>
        FastCRUD PR 309 pre-SQL SQLAlchemy column metadata cursor validation guard
      </title>
      <rect
        x={2}
        y={2}
        width={396}
        height={162}
        rx={10}
        fill="var(--surface)"
        stroke="var(--lav-border)"
        strokeWidth={1.2}
      />
      <text
        x={16}
        y={22}
        fontSize={9.5}
        fontWeight={700}
        fill="var(--lav-ink)"
        fontFamily={FONT_MONO}
      >
        PRE-SQL CURSOR GUARD (PR #309)
      </text>
      <text
        x={384}
        y={22}
        textAnchor="end"
        fontSize={9}
        fontWeight={600}
        fill="var(--lav-ink)"
        fontFamily={FONT_SANS}
      >
        +687 / -8 · 8 files
      </text>

      {/* Incoming request */}
      <rect
        x={14}
        y={54}
        width={84}
        height={54}
        rx={8}
        fill="var(--lav-bg)"
        stroke="#383942"
        strokeWidth={1.35}
      />
      <text
        x={56}
        y={74}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--ink)"
        fontFamily={FONT_SANS}
      >
        FastAPI
      </text>
      <text
        x={56}
        y={88}
        textAnchor="middle"
        fontSize={8.6}
        fontWeight={600}
        fill="var(--lav-ink)"
        fontFamily={FONT_MONO}
      >
        ?cursor=…
      </text>
      <text
        x={56}
        y={100}
        textAnchor="middle"
        fontSize={8.2}
        fontWeight={600}
        fill="var(--soft-ink)"
        fontFamily={FONT_SANS}
      >
        issue #296
      </text>

      <path d="M98 81h20" stroke="var(--lav-ink)" strokeWidth={1.6} />
      <path d="M113 77.5 119 81 113 84.5" stroke="var(--lav-ink)" strokeWidth={1.6} />

      {/* SQLAlchemy metadata inspector */}
      <rect
        x={121}
        y={38}
        width={134}
        height={86}
        rx={9}
        fill="var(--lav-bg)"
        stroke="var(--lav-ink)"
        strokeWidth={1.45}
      />
      <text
        x={188}
        y={56}
        textAnchor="middle"
        fontSize={9.4}
        fontWeight={700}
        fill="var(--lav-text)"
        fontFamily={FONT_SANS}
      >
        SQLAlchemy inspector
      </text>
      <text
        x={188}
        y={71}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={600}
        fill="var(--lav-ink)"
        fontFamily={FONT_MONO}
      >
        INT16 · INT32 · INT64
      </text>
      <text
        x={188}
        y={85}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={600}
        fill="var(--lav-ink)"
        fontFamily={FONT_MONO}
      >
        datetime · UUID
      </text>
      <rect
        x={135}
        y={95}
        width={106}
        height={19}
        rx={5}
        fill="var(--surface)"
        stroke="var(--lav-border)"
        strokeWidth={1}
      />
      <text
        x={188}
        y={107.8}
        textAnchor="middle"
        fontSize={8.3}
        fontWeight={700}
        fill="var(--lav-text)"
        fontFamily={FONT_SANS}
      >
        before query runs
      </text>

      {/* Branch valid */}
      <path d="M255 64 C272 64, 272 55, 287 55" stroke="#1b7f69" strokeWidth={1.55} />
      <path d="M283 51.8 288.5 55 283 58.2" stroke="#1b7f69" strokeWidth={1.55} />
      <rect
        x={291}
        y={37}
        width={95}
        height={36}
        rx={7.5}
        fill="var(--mint-bg)"
        stroke="#1b7f69"
        strokeWidth={1.3}
      />
      <text
        x={338.5}
        y={52.5}
        textAnchor="middle"
        fontSize={9.2}
        fontWeight={700}
        fill="var(--mint-ink)"
        fontFamily={FONT_SANS}
      >
        Valid bounds
      </text>
      <text
        x={338.5}
        y={65}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={600}
        fill="var(--mint-text)"
        fontFamily={FONT_MONO}
      >
        → SQL executes
      </text>

      {/* Branch invalid */}
      <path
        d="M255 98 C272 98, 272 106, 287 106"
        stroke="#d9534f"
        strokeWidth={1.55}
        strokeDasharray="3 2.5"
      />
      <path d="M283 102.8 288.5 106 283 109.2" stroke="#d9534f" strokeWidth={1.55} />
      <rect
        x={291}
        y={88}
        width={95}
        height={36}
        rx={7.5}
        fill="#fff5f5"
        stroke="#d9534f"
        strokeWidth={1.3}
      />
      <text
        x={338.5}
        y={103.5}
        textAnchor="middle"
        fontSize={9.2}
        fontWeight={700}
        fill="#b42318"
        fontFamily={FONT_SANS}
      >
        Overflow / bad
      </text>
      <text
        x={338.5}
        y={116}
        textAnchor="middle"
        fontSize={8.4}
        fontWeight={700}
        fill="#b42318"
        fontFamily={FONT_MONO}
      >
        ✕ rejected early
      </text>

      {/* Bottom bar */}
      <line x1={16} y1={142} x2={384} y2={142} stroke="var(--lav-border)" strokeWidth={1.1} />
      <text
        x={200}
        y={156}
        textAnchor="middle"
        fontSize={8.8}
        fontWeight={600}
        fill="var(--lav-ink)"
        fontFamily={FONT_SANS}
      >
        Merged Jan 27, 2026 into benavlabs/fastcrud (1,602 stars) · pytest suite
      </text>
    </svg>
  );
}

export function ProjectSchematic({ id }: ProjectSchematicProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${safeId}-schematic-title`;

  switch (id) {
    case "vectorex":
      return <VectoRexSchematic titleId={titleId} />;
    case "talkflow":
      return <TalkFlowSchematic titleId={titleId} />;
    case "sevalink":
      return <SevaLinkSchematic titleId={titleId} />;
    case "fastcrud":
      return <FastCrudSchematic titleId={titleId} />;
    default:
      return null;
  }
}
