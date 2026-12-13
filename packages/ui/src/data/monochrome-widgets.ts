export interface WidgetDefinition {
  title: string;
  desc: string;
  kind: string;
  foot: [string, string];
  art?: string;
  visual?: string;
  largeChart?: boolean;
}

export interface SheetDefinition {
  title: string;
  range: string;
  offset: number;
}

export const widgets: WidgetDefinition[] = [
  {
    title: 'Distributed trace waterfall',
    desc: 'Cross-service span timing and parentage',
    kind: 'TRACE',
    foot: ['TRACE tr_7A91F0', 'P95 284 MS'],
    art: `┌ REQUEST /api/v2/checkout ─────────┐
│ edge-gw     ├────────────── 284ms │
│   auth      ├───── 42ms           │
│   catalog   ├──────── 91ms        │
│   pricing   ├── 18ms              │
│   payment   ├──────────── 126ms   │
└─────────────┴─────────────────────┘
   0ms       100       200       300`,
  },
  {
    title: 'Service mesh topology',
    desc: 'East-west traffic across three zones',
    kind: 'TOPOLOGY',
    foot: ['MESH v3.8', '12 LINKS / HEALTHY'],
    art: `                  ┌──────────┐
       ┌──────────┤ ingress  ├──────────┐
       │          └────┬─────┘          │
┌──────▼─────┐   ┌─────▼─────┐   ┌─────▼─────┐
│ edge / iad │◄─►│ core / ord│◄─►│ data / sfo│
│  4 pods    │   │  8 pods   │   │  6 pods   │
└──────┬─────┘   └─────┬─────┘   └─────┬─────┘
       └───────────────┴───────────────┘
         <span class="accent">mTLS ENFORCED · 0 POLICY DRIFT</span>`,
  },
  {
    title: 'Progressive deployment rings',
    desc: 'Canary to fleet promotion gates',
    kind: 'ROLLOUT',
    foot: ['RELEASE rel-2026.14', 'RING 02 / 04'],
    art: `┌─ RELEASE RINGS ─────────────────────┐
│ <span class="accent">●</span> R0 / INTERNAL  12 nodes  100%     │
│ <span class="accent">●</span> R1 / CANARY    48 nodes  100%     │
│ <span class="warn">◉</span> R2 / REGIONAL 240 nodes   62%     │
│ <span class="dim">○</span> R3 / GLOBAL 1,920 nodes queued    │
├─────────────────────────────────────┤
│ ERROR BUDGET <span class="accent">████████░░</span> 82% REMAIN  │
│ GATE: P99 < 250ms · 5m soak         │
└─────────────────────────────────────┘`,
  },
  {
    title: 'Incident command deck',
    desc: 'Roles, timeline, and live impact',
    kind: 'INCIDENT',
    foot: ['SEV-2 / API DEGRADED', 'OPEN 00:18:42'],
    art: `┌─ INC-2841 / PAYMENT LATENCY ────────┐
│ LEAD    m.chen  <span class="accent">● ACTIVE</span>            │
│ COMMS   s.owens <span class="accent">● ACTIVE</span>            │
│ OPS     r.patel <span class="warn">◉ MITIGATING</span>        │
├─────────────────────────────────────┤
│ 14:02 detect ── 14:06 page ── 14:11 │
│ 14:14 pool scaled +4 [verified]     │
├─────────────────────────────────────┤
│ IMPACT 3.2% CHECKOUTS · US-EAST     │
└─────────────────────────────────────┘`,
  },
  {
    title: 'Live request inspector',
    desc: 'Headers, route, and response summary',
    kind: 'INSPECT',
    foot: ['REQ req_8C12A', '200 OK / 43 MS'],
    art: `┌─ POST /v1/infer ───── req_8C12A ─────┐
│ host       api.neuform.dev           │
│ x-region   us-west-2                 │
│ x-trace    tr_7A91F0                 │
├─ ROUTE ──────────────────────────────┤
│ gateway → auth → model-router → gpu-4│
├─ RESPONSE ───────────────────────────┤
│ status 200     bytes 1,248           │
│ tokens 384     cache HIT <span class="accent">✓</span>           │
└──────────────────────────────────────┘`,
  },
  {
    title: 'Distributed trace flamegraph',
    desc: 'Nested work, sampled CPU time',
    kind: 'PROFILE',
    foot: ['SAMPLE 30 SECONDS', 'CPU 68.4%'],
    art: `process_request                         100% 284ms
├─ middleware                              8%  22ms
│  ├─ auth.verify                          6%  17ms
│  └─ quota.check                          2%   5ms
├─ checkout.execute                       86% 244ms
│  ├─ catalog.fetch            ███         18%  51ms
│  ├─ pricing.calculate        ██          11%  31ms
│  └─ payment.authorize        ███████     52% 148ms
└─ serialize                                6%  18ms
  <span class="dim">0──────────80────────160────────240ms</span>`,
  },
  {
    title: 'Memory map / page regions',
    desc: 'Heap segments and allocation pressure',
    kind: 'MEMORY',
    foot: ['HEAP 2.0 GIB', 'FRAGMENTATION 4.8%'],
    art: `0x0000  ┌──────────────────────────┐
        │ text / rodata     128 MB │  <span class="dim">R-X</span>
0x2000  ├──────────────────────────┤
        │ heap / active     1.2 GB │  <span class="accent">RW-</span>
        │ heap / reserved   512 MB │  <span class="warn">░░░</span>
0xA000  ├──────────────────────────┤
        │ mmap / cache      160 MB │  <span class="dim">R--</span>
0xD000  ├──────────────────────────┤
        │ stack / worker-04  16 MB │  <span class="accent">RW-</span>
0xFFFF  └──────────────────────────┘
        COMMIT 1.54 / 2.00 GB (77%)`,
  },
  {
    title: 'Build pipeline graph',
    desc: 'Artifact gates from source to publish',
    kind: 'BUILD',
    foot: ['RUN bld-02941', '7M 14S / PASSED'],
    art: `┌────────┐   ┌────────┐   ┌────────┐
│ SOURCE │──▶│ LINT   │──▶│ TEST   │
└────────┘   └────────┘   └───┬────┘
                              │
┌────────┐   ┌────────┐   ┌───▼────┐
│ DEPLOY │◀──│ SIGN   │◀──│ BUILD  │
└───┬────┘   └────────┘   └────────┘
    │
    └────▶ <span class="accent">PROD / VERIFIED</span>     6 / 6 STAGES
           sha256: 7c2a…e41b`,
  },
  {
    title: 'Cluster resource heatmap',
    desc: 'Node pressure by compute pool',
    kind: 'CAPACITY',
    foot: ['CLUSTER iad-bm-042', '24 NODES / 2 WARN'],
    art: `          01  02  03  04  05  06  07  08
API       <span class="accent">▂</span>   <span class="accent">▃</span>   <span class="accent">▃</span>   ▄   <span class="accent">▂</span>   ▃   <span class="accent">▂</span>   ▄
WORKER    ▄   ▅   <span class="warn">▇</span>   <span class="warn">▆</span>   ▅   ▄   ▅   ▃
GPU       ▆   ▅   ▆   ▇   <span class="warn">▉</span>   ▇   ▆   ▅
CACHE     ▃   ▃   ▄   ▂   ▃   ▄   ▃   ▂
          └──────────────────────────────┘
                 NODE / MEMORY PRESSURE
<span class="dim">▂ < 40%   ▄ 40–70%   ▇ > 70%</span>   <span class="warn">WARN 02</span>`,
  },
  {
    title: 'Consensus quorum map',
    desc: 'Raft leader, followers, and commit index',
    kind: 'CONSENSUS',
    foot: ['TERM 1842', 'QUORUM 5 / 7'],
    art: `              ┌─────────────┐
              │ node-03     │
              │ LEADER 184  │
              └──────┬──────┘
         ┌───────────┼───────────┐
         ▼           ▼           ▼
    ┌─────────┐ ┌─────────┐ ┌─────────┐
    │ node-01 │ │ node-05 │ │ node-06 │
    │ commit  │ │ commit  │ │ <span class="warn">lag 2</span>   │
    └─────────┘ └─────────┘ └─────────┘
       9128        9128        9126
  <span class="accent">COMMIT INDEX 9128 / APPENDS STABLE</span>`,
  },
  {
    title: 'Packet route journey',
    desc: 'Hop-by-hop path across edge and core',
    kind: 'ROUTE',
    foot: ['PACKET 0x4F2A', 'RTT 21.4 MS'],
    art: `CLIENT / SJC
   │  0.8ms  <span class="dim">10.4.0.8</span>
   ▼
EDGE / SFO ─── TLS terminate ─── <span class="accent">✓</span>
   │  4.2ms  <span class="dim">172.18.2.14</span>
   ▼
CORE / LAX ─── route 0x09a ───── <span class="accent">✓</span>
   │  7.1ms  <span class="dim">10.88.1.22</span>
   ▼
ORIGIN / PHX ── service mesh ──── <span class="accent">✓</span>
   │  9.3ms  <span class="dim">10.92.4.4</span>
   ▼
200 OK / 21.4ms / 1,248 bytes`,
  },
  {
    title: 'Model inference pipeline',
    desc: 'Feature, model, and response stages',
    kind: 'INFERENCE',
    foot: ['MODEL M-7B-Q4', 'TOTAL 118 MS'],
    art: `┌────────────┐   ┌─────────────┐
│ REQUEST    │──▶│ TOKENIZE    │  4ms
│ 1.2 KB     │   │ 384 tokens  │
└────────────┘   └──────┬──────┘
                        ▼
┌────────────┐   ┌─────────────┐
│ RESPONSE   │◀──│ DECODE      │ 92ms
│ 384 tokens │   │ 41 tok/s    │
└─────▲──────┘   └──────▲──────┘
      └──────┬──────────┘
         ┌───┴────────┐
         │ GPU / H100 │ 22ms prefill
         └────────────┘`,
  },
  {
    title: 'Binary diff viewer',
    desc: 'Patch summary with changed byte windows',
    kind: 'DIFF',
    foot: ['SHA 3F9A…91D2 → A112…70C8', '+18 / −6 BYTES'],
    art: `00004A20  7F 45 4C 46 02 01 01 00  │ .ELF....
00004A28  00 00 00 00 00 00 00 00  │ ........
00004A30  48 83 EC 18 48 89 7C 24  │ H...H.|$
         ───────────────────────────
00004A30 - 48 83 EC 18 48 89 7C 24  │ old
00004A30 + 48 83 EC 20 48 89 7C 24  │ new
          <span class="warn">          ^^</span>
         <span class="accent">PATCH APPLIED · ELF64 / X86_64</span>`,
  },
  {
    title: 'Scheduler execution lanes',
    desc: 'Worker allocation over a short horizon',
    kind: 'SCHEDULER',
    foot: ['WINDOW 0—60 S', 'QUEUE DEPTH 12'],
    art: `worker-01  [compile A██████] [test A██] ──
worker-02  [compile B████]   [link B██]  ────
worker-03  [────── idle ──────] [deploy] ────
worker-04  [gpu task ████████]             ──
           0s        15s       30s       60s
queue      <span class="accent">▣ A</span>  <span class="accent">▣ B</span>  <span class="warn">▣ C</span>  ▣ D …
<span class="dim">LOCKS 0   RETRIES 1   UTILIZATION</span> 78%`,
  },
  {
    title: 'Runtime lifecycle state',
    desc: 'Process states and transition causes',
    kind: 'LIFECYCLE',
    foot: ['PROCESS worker-17', 'UPTIME 4D 03H'],
    art: `          ┌─────────────┐
          │   CREATED   │
          └──────┬──────┘
                 │ spawn
                 ▼
┌─────────┐  ┌─────────────┐  ┌──────────┐
│ BLOCKED │◀─│   RUNNING   │─▶│ STOPPING │
└────┬────┘  └──────┬──────┘  └────┬─────┘
     │ io ready     │ signal       │ exit 0
     ▼              ▼              ▼
┌─────────┐  ┌─────────────┐  ┌──────────┐
│ RUNNABLE │  │  RUNNABLE   │  │ EXITED   │
└─────────┘  └─────────────┘  └──────────┘`,
  },
  {
    title: 'Attestation and key chain',
    desc: 'Signed workload identity verification',
    kind: 'TRUST',
    foot: ['MEASUREMENT MATCH', 'ATTESTED 00:04 AGO'],
    art: `┌───────────┐   ┌─────────────┐
│ image     │──▶│ sha256 hash │
│ v2.14.0   │   │ 9a1c…e08f   │
└───────────┘   └──────┬──────┘
                       ▼
                ┌─────────────┐  verify
                │ TPM quote   │──────────┐
                │ EK / AK     │          │
                └─────────────┘          ▼
                               ┌────────────────┐
                               │TRUSTED IDENTITY│
                               │ spiffe://prod  │
                               └────────────────┘
                 <span class="accent">SIG VALID · POLICY PASS</span>`,
  },
  {
    title: 'Queue load balancer',
    desc: 'Backlog routing across healthy workers',
    kind: 'QUEUE',
    foot: ['QUEUE inference.high', 'DRAIN 230 / S'],
    art: `INCOMING       router / least-pending
  ▣ ▣ ▣ ▣ ──────────────┬─────────┐
                        │         │
             ┌──────────▼─┐   ┌───▼────────┐
             │ worker-01  │   │ worker-02  │
             │ q=02  <span class="accent">●</span>    │   │ q=04  <span class="accent">●</span>    │
             └─────┬──────┘   └─────┬──────┘
                   └──────┬─────────┘
                    <span class="warn">worker-03 / draining</span>
                    retries 0 · p95 wait 8ms`,
  },
  {
    title: 'Log correlation matrix',
    desc: 'Signal alignment across sources',
    kind: 'CORRELATION',
    foot: ['WINDOW 14:02—14:12 UTC', '3 SIGNALS / 1 EVENT'],
    art: `             14:02  14:04  14:06  14:08  14:10
gateway         ·      ·      <span class="accent">●</span>      ─      ·
payments        ·      ─      <span class="warn">●</span>      ▂      ▃
database        ·      ·      ─      <span class="warn">●</span>      ▂
deploy       <span class="dim">v2.14</span>      ·      ·      ·      ·
             └──────── event correlation ───────┘
<span class="warn">INC-2841</span> begins 14:06 · deployment 4m prior
             matched by trace id, region, and release hash`,
  },
  {
    title: 'Fleet capacity grid',
    desc: 'Regional headroom by workload',
    kind: 'FLEET',
    foot: ['FLEET 3,840 VCPU', 'HEADROOM 28%'],
    art: `REGION       CPU        MEM        GPU       NODES
us-east-1    <span class="accent">██████░░</span>   █████░░░   ███░░░░░      128
us-west-2    <span class="accent">█████░░░</span>   ██████░░   ████░░░░       96
eu-central   <span class="warn">███████░</span>   ██████░░   ██░░░░░░       72
ap-south     <span class="accent">████░░░░</span>   ████░░░░   ███░░░░░       48
             0        25         50         75       100%
<span class="warn">! eu-central crosses 70% CPU alert line</span>`,
  },
  {
    title: 'Network interface spectrum',
    desc: 'Packet mix and throughput by protocol',
    kind: 'PACKETS',
    foot: ['IFACE eth0 / 10 GbE', 'RX 2.84 Gbps · TX 0.92 Gbps'],
    art: `RX / 10s      0     2     4     6     8    10
TCP           ▂     ▄     ▆     ▅     ▇     ▆
UDP           ▂     ▃     ▃     ▄     ▃     ▃
ICMP          ▁     ▁     ▁     ▁     ▂     ▁
DROP          ▁     ▁     ▁     ▁     ▁     ▁
              └──────── packets / second ────────┘
TCP 82.4%  UDP 17.1%  ICMP 0.5%  DROP 0.02%
<span class="accent">LINK STATE UP</span> · MTU 9000 · ERRORS 0`,
  },
  {
    title: 'Zero-trust access graph',
    desc: 'Identity checks before service-to-service access',
    kind: 'IDENTITY',
    foot: ['POLICY zt-prod-18', 'DENY BY DEFAULT'],
    art: `┌───────────┐  device  ┌───────────┐
│ operator  │─────────▶│ identity  │
└─────┬─────┘          └─────┬─────┘
      │ mfa / posture        │ token
      └───────────┬──────────┘
                  ▼
           ┌──────────────┐  scope check
           │ policy point │──────────────┐
           └──────┬───────┘              │
                  ▼                      ▼
           ┌─────────────┐         <span class="bad">DENY / default</span>
           │ billing api │
           └─────────────┘  <span class="accent">ALLOW · 15m TTL</span>`,
  },
  {
    title: 'Kubernetes pod lifecycle',
    desc: 'Scheduling, readiness, and termination state',
    kind: 'ORCHESTRATION',
    foot: ['DEPLOY api-v4', 'READY 18 / 20'],
    art: `PENDING ──schedule──▶ INIT ──▶ RUNNING
   ▲                               │
   │                               ├── probe ok ──▶ READY <span class="accent">●</span>
   │                               │                 │
   │                         probe fail             │ drain
   │                               ▼                 ▼
   └── backoff ◀── CRASHED     UNREADY ◀────── TERMINATING
        3 / 5                    │               grace 30s
                                 └── probe ok ──▶ READY
<span class="dim">RESTART POLICY: Always · ROLLING MAX UNAVAILABLE: 1</span>`,
  },
  {
    title: 'Event sourcing ledger',
    desc: 'Commands, append-only events, and projections',
    kind: 'EVENTS',
    foot: ['STREAM order/9471', 'OFFSET 006,214'],
    art: `COMMAND              EVENT LOG             VIEW
PlaceOrder ─────┐   ┌─────────────┐   ┌──────────┐
                ├──▶│ OrderPlaced │──▶│ order db │
AddPayment ─────┘   │ PaymentAuth │   └──────────┘
                    │ StockHeld   │──▶┌──────────┐
                    │             │   │analytics │
                    └──────┬──────┘   └──────────┘
                           │ replay from 006,180
                    <span class="accent">APPEND ONLY · 34 EVENTS</span>
                    idempotency key: ord_9471`,
  },
  {
    title: 'Data lineage DAG',
    desc: 'Source-to-model lineage and freshness',
    kind: 'LINEAGE',
    foot: ['DATASET customer_360', 'FRESH 02:14 AGO'],
    art: `┌──────────┐     ┌──────────┐     ┌──────────┐
│ postgres │────▶│ cdc raw  │────▶│ clean v3 │
└──────────┘     └────┬─────┘     └────┬─────┘
                      │                 │
                      ▼                 ▼
                ┌──────────┐     ┌──────────┐
                │ lake / s3│────▶│model 360 │
                └──────────┘     └────┬─────┘
                                      ▼
                               ┌────────────┐
                               │ dashboard  │
                               └────────────┘
<span class="accent">5 NODES · 6 EDGES</span>  OWNER data-platform`,
  },
  {
    title: 'GPU kernel timeline',
    desc: 'Launch, compute, and transfer intervals',
    kind: 'ACCELERATOR',
    foot: ['DEVICE gpu-04 / H100', 'UTIL 84% · MEM 71%'],
    art: `host   │ launch 2ms │ wait  │ launch 1ms │ wait       │
copy   │ H2D ▒▒▒▒▒▒▒▒│       │ D2H ▒▒      │            │
sm-00  │            └───────┤ kernel A ███│ idle       │
sm-01  │                    ├ kernel B ██ │ idle       │
sm-02  │                    └─────────────┤ kernel C   │
       0ms          5ms     10ms         20ms        30ms
<span class="dim">STREAM 0 / 3   BATCH 128   OCCUPANCY</span> <span class="accent">84%</span>`,
  },
  {
    title: 'Edge sync conflict resolver',
    desc: 'Version reconciliation at disconnected sites',
    kind: 'SYNC',
    foot: ['SITE edge-17 / OFFLINE 8M', '3 MERGED · 1 REVIEW'],
    art: `CENTRAL / v42      EDGE / v39        MERGE
────────────      ────────────      ────────────
profile.name=Lee   profile.name=Lee  <span class="accent">same · keep</span>
cart.items=4       cart.items=5      <span class="warn">conflict · review</span>
theme=dark         theme=dark        <span class="accent">same · keep</span>
note=empty         note=packed       edge newer · accept
                         │
                    <span class="accent">VECTOR CLOCK OK</span>
                    local-first / policy: field-aware`,
  },
  {
    title: 'Secrets rotation cycle',
    desc: 'Key versions, consumers, and retirement gate',
    kind: 'SECRETS',
    foot: ['SECRET db/primary', 'OLD KEY RETIRE IN 6H'],
    art: `┌────────┐   create v18   ┌──────────┐
│ vault  │───────────────▶│ staged   │
└───▲────┘                └────┬─────┘
    │                          │ distribute
    │                          ▼
    │                    ┌──────────┐
    └──── revoke v17 ◀───│ consumers│
         after drain     └────┬─────┘
                              │ verify all nodes
                              ▼
                       <span class="accent">ACTIVE v18 / 48 OF 48</span>
                       rotate every 30 days`,
  },
  {
    title: 'Chaos blast-radius map',
    desc: 'Fault injection scope and protected boundaries',
    kind: 'RESILIENCE',
    foot: ['EXPERIMENT exp-042', 'ABORT THRESHOLD 5%'],
    art: `                  ┌────────────┐
                  │ fault: 20% │
                  │ packet loss│
                  └──────┬─────┘
                         ▼
             ┌───────────▼──────────┐
             │ edge pool / canary 2 │
             └───────┬────────┬─────┘
                     │        └──────▶ <span class="accent">fallback cache</span>
                     ▼
              ┌────────────┐  ║
              │ api / test │  ║ <span class="dim">PROTECTED</span>
              └──────┬─────┘  ║ payments
          <span class="warn">blast radius: 2%</span>  ║ identity`,
  },
  {
    title: 'Rate-limit budget board',
    desc: 'Token bucket usage across client classes',
    kind: 'THROTTLE',
    foot: ['LIMIT 12,000 REQ / MIN', 'GLOBAL USE 63%'],
    art: `CLIENT          LIMIT / MIN   USED       STATE
interactive        6,000      ▓▓▓▓▓░░░   <span class="accent">NORMAL</span>
batch              3,000      ▓▓▓▓▓▓░░   <span class="accent">NORMAL</span>
partner            2,000      ▓▓▓▓▓▓▓░   <span class="warn">NEAR</span>
internal           1,000      ▓▓░░░░░░   <span class="accent">NORMAL</span>
                ─────────────────────────────
burst capacity      500       refills 200/s
429 responses       0.08%     retry-after 1s`,
  },
  {
    title: 'FinOps allocation tree',
    desc: 'Spend attribution by service and environment',
    kind: 'COST',
    foot: ['MONTH TO DATE $84,210', 'FORECAST $119,400'],
    art: `platform / $84.2k
├─ inference / $38.4k  <span class="warn">████████░░</span> 46%
│  ├─ prod  $31.1k
│  └─ stage  $7.3k
├─ storage / $22.8k    <span class="accent">█████░░░░░</span> 27%
├─ compute / $16.2k    <span class="accent">████░░░░░░</span> 19%
└─ network / $6.8k     <span class="accent">██░░░░░░░░</span>  8%
   <span class="dim">+4.2% VS PRIOR MONTH · TAG COVERAGE 96%</span>
   top driver: gpu-hours / us-west-2`,
  },
  {
    title: 'Agent tool-call trace',
    desc: 'Reasoning run through tools and checkpoints',
    kind: 'AGENT',
    foot: ['RUN ag_18C4 / 2.8 S', '3 TOOLS · 1 RETRY'],
    art: `00.000  user prompt accepted
00.082  plan / 4 steps
00.114  ├─ search_docs(query) ───────── <span class="accent">ok</span> 421ms
00.602  ├─ inspect_schema(table) ────── <span class="accent">ok</span>  88ms
00.721  ├─ execute_query(sql) ───────── <span class="warn">retry</span> 301ms
01.044  │    └─ narrowed scope / retry
01.381  ├─ execute_query(sql) ───────── <span class="accent">ok</span> 337ms
02.612  answer composed / 184 tokens
<span class="dim">TRACE REDACTED · POLICY CHECK PASS</span>`,
  },
  {
    title: 'Retrieval index pipeline',
    desc: 'Chunking, embedding, and vector search stages',
    kind: 'RETRIEVAL',
    foot: ['INDEX docs-prod-v7', 'LAG 42 S · 98.6% READY'],
    art: `docs ─▶ parse ─▶ chunk ─▶ embed ─▶ vector
          │              │        │      store
          ▼              ▼        ▼       │
      18 formats       512 tok  e5-large  │
      2.4k files       overlap 64          │
                                          ▼
query ─▶ embed ─▶ ANN search ─▶ rerank ─▶ cite
                    k=40        top=8      <span class="accent">✓</span>
<span class="dim">DIM 1024 · COSINE · ACL FILTER BEFORE RETRIEVAL</span>`,
  },
  {
    title: 'Streaming backpressure flow',
    desc: 'Buffer depth and flow-control thresholds',
    kind: 'STREAM',
    foot: ['TOPIC telemetry.v2', 'CONSUMER LAG 0.8 S'],
    art: `producer ──▶ [buffer 4,096] ──▶ consumer
                ███████░░░
                2,940 / 4k
                    │
         70% ───────┤ <span class="warn">THROTTLE</span>
         90% ───────┤ <span class="bad">PAUSE PRODUCER</span>
                    └── ack window 256
rate in  4.8k msg/s   rate out 4.6k msg/s
<span class="accent">WATERMARKS NORMAL</span> · drop policy: none`,
  },
  {
    title: 'Database replication map',
    desc: 'Primary, replicas, and measured lag',
    kind: 'REPLICATION',
    foot: ['CLUSTER pg-prod-3', 'SYNC QUORUM 2 / 3'],
    art: `                 ┌──────────────┐
                 │ primary / iad│
                 │ LSN 7A/91C200│
                 └──────┬───────┘
            sync ┌──────┴──────┐ async
                 ▼             ▼
        ┌─────────────┐ ┌─────────────┐
        │ ord / 12ms  │ │ sfo / 840ms │
        │ <span class="accent">replay ok</span>   │ │ <span class="warn">lagging</span>     │
        └─────────────┘ └─────────────┘
            WAL retained 24h · slots 3 / 4`,
  },
  {
    title: 'Feature-flag matrix',
    desc: 'Flag exposure by cohort and environment',
    kind: 'FLAGS',
    foot: ['FLAG checkout.v3', 'ROLLOUT 25% / HOLD'],
    art: `COHORT         DEV      STAGE      PROD
staff          <span class="accent">ON</span>       <span class="accent">ON</span>         <span class="accent">ON</span>
internal       <span class="accent">ON</span>       <span class="accent">ON</span>         <span class="accent">ON</span>
beta           <span class="accent">ON</span>       <span class="accent">ON</span>         <span class="warn">25%</span>
general        <span class="accent">ON</span>       <span class="accent">ON</span>         <span class="dim">OFF</span>
               └──────── targeting ────────┘
RULE: region=us-east AND account_age>7d
KILL SWITCH <span class="accent">ARMED</span> · owner checkout-platform`,
  },
  {
    title: 'Storage tier and cache path',
    desc: 'Hot reads through cache to durable storage',
    kind: 'STORAGE',
    foot: ['DATASET events-2026', 'CACHE HIT 91.2%'],
    art: `read ──▶ ┌──────────┐  miss  ┌──────────┐
         │ L1 / RAM │───────▶│ L2 / SSD │
         │  4 MB    │◀───────│ 128 GB   │
         └────┬─────┘        └────┬─────┘
              │ miss              │ miss
              └──────────┬────────┘
                         ▼
                 ┌──────────────┐
                 │ object store │  12 ms
                 │  42.8 TB     │  durable
                 └──────────────┘`,
  },
  {
    title: 'CI dependency critical path',
    desc: 'Task graph and parallel build opportunities',
    kind: 'CI GRAPH',
    foot: ['PIPELINE build-main', 'CRITICAL PATH 8M 32S'],
    art: `checkout ─▶ lint ───────┐
     ├─▶ unit tests ─────┤─▶ package ─▶ sign
     │                   └─▶ publish
     └─▶ compile ─▶ ui ─────────────┘
         └── integration / 3m 48s
<span class="accent">PARALLEL: lint + tests + compile</span>
BOTTLENECK: integration suite`,
  },
  {
    title: 'SLO burn-rate monitor',
    desc: 'Error-budget pace across alert windows',
    kind: 'RELIABILITY',
    foot: ['SLO 99.95% / 30D', 'BUDGET LEFT 68%'],
    art: `window       burn      budget consumed     signal
1h           0.4×      ░░░░░░░░░░  2%      <span class="accent">OK</span>
6h           1.1×      ██░░░░░░░░ 18%      <span class="accent">OK</span>
24h          2.8×      ████░░░░░░ 32%      <span class="warn">WATCH</span>
30d          0.7×      ███░░░░░░░ 32%      <span class="accent">OK</span>
target 99.95% · error ratio 0.042%
<span class="dim">PAGE: multi-window burn > 14× for 5m</span>`,
  },
  {
    title: 'Infrastructure drift diff',
    desc: 'Declared configuration compared to live state',
    kind: 'DRIFT',
    foot: ['PLAN infra/prod-usw2', '3 DRIFTS / 1 BLOCKING'],
    art: `RESOURCE        DECLARED         LIVE      STATE
replicas/api       8                8          <span class="accent">=</span>
cpu/api          1000m            1500m       <span class="warn">~</span>
public ingress   false             true        <span class="bad">!</span>
db backup        14d               14d         <span class="accent">=</span>
──────────────────────────────────────────────────
<span class="bad">BLOCKING: ingress exposure differs from policy</span>
drift source: console change / actor ops-17`,
  },
  {
    title: 'Multi-region failover state',
    desc: 'Promotion gates and traffic redistribution',
    kind: 'FAILOVER',
    foot: ['SERVICE api.global', 'AUTO PROMOTION ARMED'],
    art: `             PRIMARY                 SECONDARY
         ┌────────────┐          ┌────────────┐
         │ us-east-1  │─────────▶│ us-west-2  │
         │ serving 70%│repl 80ms │ warm 30%   │
         └──────┬─────┘          └──────┬─────┘
                │ health <span class="accent">OK</span>              │ ready <span class="accent">OK</span>
                └──────────┬────────────┘
                           ▼
                    <span class="warn">EU / standby</span>
         PROMOTE IF: 3 failed probes · 30s
         RPO 5m · RTO target 90s`,
  },
  {
    title: 'Capability radar',
    desc: 'Five dimensions of platform resilience',
    kind: 'RADAR',
    foot: ['PROFILE edge-runtime-04', 'READINESS 86 / 100'],
    visual: `<figure class="visual-diagram" aria-label="Radar chart comparing reliability, latency, security, observability, and recovery"><svg viewBox="0 0 360 164" role="img" aria-label="Capability radar chart"><title>Capability radar</title><g class="svg-grid"><polygon points="180,22 241,66 218,137 142,137 119,66"/><polygon points="180,42 223,73 207,122 153,122 137,73"/><polygon points="180,62 205,80 196,108 164,108 155,80"/><path d="M180 82V22M180 82L241 66M180 82L218 137M180 82L142 137M180 82L119 66"/></g><polygon points="180,33 224,70 207,120 151,126 137,70" fill="#a7f3c1" fill-opacity=".13" stroke="#a7f3c1" stroke-width="2"/><g class="svg-accent"><circle cx="180" cy="33" r="3"/><circle cx="224" cy="70" r="3"/><circle cx="207" cy="120" r="3"/><circle cx="151" cy="126" r="3"/><circle cx="137" cy="70" r="3"/></g><text x="180" y="12" text-anchor="middle">RELIABILITY</text><text x="248" y="65">LATENCY</text><text x="221" y="148">SECURITY</text><text x="99" y="148">OBSERVABILITY</text><text x="77" y="65">RECOVERY</text></svg><figcaption><span>BASELINE / 2026.12</span><span>5 SIGNALS · NORMALIZED</span></figcaption></figure>`,
  },
  {
    title: 'Request-flow Sankey',
    desc: 'Traffic volume split through cache and inference tiers',
    kind: 'FLOW',
    foot: ['WINDOW 5 MIN / 18.4K REQS', 'CACHE ABSORBS 61%'],
    visual: `<figure class="visual-diagram" aria-label="Sankey diagram of request traffic through cache, model tiers, and fallback"><svg viewBox="0 0 360 150" role="img" aria-label="Request flow Sankey diagram"><title>Request flow Sankey</title><path d="M68 66 C112 66 112 42 158 42" stroke="#a7f3c1" stroke-opacity=".62" stroke-width="30" fill="none"/><path d="M68 72 C112 72 112 112 158 112" stroke="#717b86" stroke-opacity=".65" stroke-width="15" fill="none"/><path d="M204 42 C248 42 250 30 292 30" stroke="#a7f3c1" stroke-opacity=".55" stroke-width="19" fill="none"/><path d="M204 47 C248 47 250 78 292 78" stroke="#f0d89c" stroke-opacity=".62" stroke-width="10" fill="none"/><path d="M204 113 C250 113 252 119 292 119" stroke="#717b86" stroke-opacity=".55" stroke-width="12" fill="none"/><rect x="18" y="48" width="50" height="48" class="svg-fill"/><rect x="158" y="20" width="46" height="46" class="svg-fill"/><rect x="158" y="91" width="46" height="43" class="svg-fill"/><rect x="292" y="14" width="54" height="32" class="svg-fill"/><rect x="292" y="62" width="54" height="32" class="svg-fill"/><rect x="292" y="103" width="54" height="32" class="svg-fill"/><text x="43" y="69" text-anchor="middle">EDGE</text><text x="43" y="82" text-anchor="middle">18.4K</text><text x="181" y="39" text-anchor="middle">CACHE</text><text x="181" y="53" text-anchor="middle">61%</text><text x="181" y="110" text-anchor="middle">MODEL</text><text x="181" y="123" text-anchor="middle">39%</text><text x="319" y="34" text-anchor="middle">HIT</text><text x="319" y="82" text-anchor="middle">GPU</text><text x="319" y="123" text-anchor="middle">FALLBACK</text></svg><figcaption><span>EDGE → CACHE → SERVING TIER</span><span>VOLUME / REQUESTS</span></figcaption></figure>`,
  },
  {
    title: 'Orbital service cluster',
    desc: 'Core control plane with satellite services and links',
    kind: 'ILLUSTRATION',
    foot: ['CONTROL PLANE / 4 ACTIVE LINKS', 'ALL SERVICES REACHABLE'],
    visual: `<figure class="visual-diagram" aria-label="Orbital-style illustration of a control plane and connected satellite services"><svg viewBox="0 0 360 150" role="img" aria-label="Orbital service cluster illustration"><title>Orbital service cluster</title><ellipse cx="180" cy="76" rx="119" ry="48" class="svg-grid" transform="rotate(-12 180 76)"/><ellipse cx="180" cy="76" rx="88" ry="28" class="svg-grid" transform="rotate(24 180 76)"/><path d="M180 76L97 38M180 76L268 43M180 76L112 117M180 76L265 112" class="svg-line" stroke-dasharray="3 4"/><circle cx="180" cy="76" r="25" class="svg-fill"/><circle cx="180" cy="76" r="15" fill="#111820" stroke="#a7f3c1"/><text x="180" y="74" text-anchor="middle">CORE</text><text x="180" y="86" text-anchor="middle">CTRL</text><circle cx="97" cy="38" r="11" class="svg-fill"/><circle cx="268" cy="43" r="11" class="svg-fill"/><circle cx="112" cy="117" r="11" class="svg-fill"/><circle cx="265" cy="112" r="11" class="svg-fill"/><circle cx="97" cy="38" r="3" class="svg-accent"/><circle cx="268" cy="43" r="3" class="svg-accent"/><circle cx="112" cy="117" r="3" class="svg-accent"/><circle cx="265" cy="112" r="3" class="svg-accent"/><text x="70" y="22">AUTH</text><text x="274" y="30">QUEUE</text><text x="75" y="141">STORE</text><text x="270" y="137">METRICS</text></svg><figcaption><span>CONTROL PLANE / MESH 7</span><span>4 SATELLITES</span></figcaption></figure>`,
  },
  {
    title: 'Signal throughput chart',
    desc: 'Ingest, process, and delivery rates over one hour',
    kind: 'TIMESERIES',
    foot: ['STREAM telemetry.v4', 'PEAK 12.8K / SEC'],
    visual: `<figure class="visual-diagram" aria-label="Line chart showing ingest, processing, and delivery rates over one hour"><svg viewBox="0 0 360 150" role="img" aria-label="Throughput chart"><title>Signal throughput over one hour</title><g class="svg-grid"><path d="M34 20H345M34 48H345M34 76H345M34 104H345M34 132H345"/><path d="M34 18V132H345" class="svg-axis"/></g><path d="M38 104L78 92L118 95L158 63L198 71L238 43L278 50L318 28L342 35" class="svg-line"/><path d="M38 113L78 105L118 109L158 78L198 82L238 58L278 64L318 47L342 51" fill="none" stroke="#a7f3c1" stroke-width="2"/><path d="M38 121L78 115L118 119L158 97L198 101L238 78L278 85L318 68L342 73" fill="none" stroke="#f0d89c" stroke-width="1.5"/><text x="38" y="145">14:00</text><text x="129" y="145">14:15</text><text x="224" y="145">14:30</text><text x="319" y="145">14:45</text><rect x="260" y="10" width="88" height="43" fill="#202333"/><text x="265" y="20">● INGEST</text><text x="265" y="34" fill="#a7f3c1">● PROCESS</text><text x="265" y="48" fill="#f0d89c">● DELIVER</text></svg><figcaption><span>MESSAGES / SECOND</span><span>ROLLING 60 MIN</span></figcaption></figure>`,
  },
  {
    title: 'Telemetry fingerprint',
    desc: 'Regional telemetry across six signal families',
    kind: 'HEATMAP',
    foot: ['7 REGIONS / 6 SIGNALS', '2 CELLS ABOVE THRESHOLD'],
    visual: `<figure class="visual-diagram" aria-label="Heatmap comparing six telemetry signals across seven regions"><svg viewBox="0 0 360 150" role="img" aria-label="Telemetry heatmap"><title>Signal by region heatmap</title><text x="91" y="18">LAT</text><text x="131" y="18">ERR</text><text x="171" y="18">CPU</text><text x="211" y="18">MEM</text><text x="251" y="18">QPS</text><text x="291" y="18">SAT</text><g fill="#151a20" stroke="#30363e"><rect x="74" y="26" width="34" height="15"/><rect x="114" y="26" width="34" height="15"/><rect x="154" y="26" width="34" height="15"/><rect x="194" y="26" width="34" height="15"/><rect x="234" y="26" width="34" height="15"/><rect x="274" y="26" width="34" height="15"/><rect x="74" y="46" width="34" height="15"/><rect x="114" y="46" width="34" height="15"/><rect x="154" y="46" width="34" height="15"/><rect x="194" y="46" width="34" height="15"/><rect x="234" y="46" width="34" height="15"/><rect x="274" y="46" width="34" height="15"/><rect x="74" y="66" width="34" height="15"/><rect x="114" y="66" width="34" height="15"/><rect x="154" y="66" width="34" height="15"/><rect x="194" y="66" width="34" height="15"/><rect x="234" y="66" width="34" height="15"/><rect x="274" y="66" width="34" height="15"/><rect x="74" y="86" width="34" height="15"/><rect x="114" y="86" width="34" height="15"/><rect x="154" y="86" width="34" height="15"/><rect x="194" y="86" width="34" height="15"/><rect x="234" y="86" width="34" height="15"/><rect x="274" y="86" width="34" height="15"/><rect x="74" y="106" width="34" height="15"/><rect x="114" y="106" width="34" height="15"/><rect x="154" y="106" width="34" height="15"/><rect x="194" y="106" width="34" height="15"/><rect x="234" y="106" width="34" height="15"/><rect x="274" y="106" width="34" height="15"/></g><g fill="#a7f3c1"><rect x="75" y="27" width="32" height="13"/><rect x="155" y="27" width="32" height="13" opacity=".45"/><rect x="235" y="27" width="32" height="13" opacity=".7"/><rect x="115" y="47" width="32" height="13" opacity=".65"/><rect x="195" y="47" width="32" height="13" opacity=".55"/><rect x="275" y="47" width="32" height="13" opacity=".4"/><rect x="75" y="67" width="32" height="13" opacity=".6"/><rect x="155" y="67" width="32" height="13" opacity=".8"/><rect x="235" y="67" width="32" height="13" opacity=".5"/><rect x="115" y="87" width="32" height="13" opacity=".35"/><rect x="195" y="87" width="32" height="13" opacity=".7"/><rect x="275" y="87" width="32" height="13" opacity=".65"/><rect x="75" y="107" width="32" height="13" opacity=".45"/><rect x="155" y="107" width="32" height="13" opacity=".55"/><rect x="235" y="107" width="32" height="13" opacity=".9"/></g><rect x="115" y="67" width="32" height="13" class="svg-warn"/><rect x="195" y="107" width="32" height="13" class="svg-warn"/><text x="12" y="37">iad</text><text x="12" y="57">ord</text><text x="12" y="77">sfo</text><text x="12" y="97">fra</text><text x="12" y="117">sin</text></svg><figcaption><span>REGION × SIGNAL</span><span>LOW → HIGH INTENSITY</span></figcaption></figure>`,
  },
  {
    title: 'Circuit-board route map',
    desc: 'Signal path through a modular control board',
    kind: 'HARDWARE',
    foot: ['BOARD rev-C / 8 LAYERS', 'TRACE INTEGRITY 100%'],
    visual: `<figure class="visual-diagram" aria-label="Illustrated circuit board with routed traces, chips, and status nodes"><svg viewBox="0 0 360 150" role="img" aria-label="Circuit board illustration"><title>Modular control board</title><rect x="33" y="18" width="294" height="114" rx="3" fill="#0b100f" stroke="#3b4b46"/><path d="M46 40H107V54H150M46 82H95V66H150M210 42H267V54H314M210 92H259V76H314M180 94V116H229M86 116V101H150" fill="none" stroke="#65736e" stroke-width="2"/><path d="M46 40H107V54H150M210 42H267V54H314" fill="none" stroke="#a7f3c1" stroke-width="2"/><rect x="150" y="42" width="60" height="58" fill="#151a20" stroke="#717b86"/><text x="180" y="66" text-anchor="middle">FPGA</text><text x="180" y="81" text-anchor="middle">CTRL</text><rect x="66" y="54" width="29" height="25" class="svg-fill"/><rect x="267" y="72" width="30" height="25" class="svg-fill"/><circle cx="46" cy="40" r="4" class="svg-accent"/><circle cx="46" cy="82" r="4" class="svg-warn"/><circle cx="314" cy="54" r="4" class="svg-accent"/><circle cx="314" cy="76" r="4" class="svg-accent"/><circle cx="86" cy="116" r="4" class="svg-muted"/><circle cx="229" cy="116" r="4" class="svg-accent"/><text x="45" y="31">RX</text><text x="292" y="47">BUS A</text><text x="235" y="128">CLOCK / 400MHz</text></svg><figcaption><span>TRACE OVERLAY / ACTIVE</span><span>THERMAL 42°C</span></figcaption></figure>`,
  },
  {
    title: 'Service cost treemap',
    desc: 'Relative infrastructure spend by service domain',
    kind: 'TREEMAP',
    foot: ['MONTH TO DATE / $84.2K', 'INFERENCE 46% OF TOTAL'],
    visual: `<figure class="visual-diagram" aria-label="Treemap of service spending by domain"><svg viewBox="0 0 360 150" role="img" aria-label="Service cost treemap"><title>Service cost allocation</title><rect x="20" y="18" width="156" height="111" fill="#121a18" stroke="#a7f3c1"/><text x="30" y="40">INFERENCE</text><text x="30" y="61">$38.4K</text><text x="30" y="118">46%</text><rect x="179" y="18" width="94" height="63" fill="#151a20" stroke="#69727d"/><text x="188" y="40">STORAGE</text><text x="188" y="58">$22.8K</text><rect x="276" y="18" width="64" height="63" fill="#17191d" stroke="#69727d"/><text x="282" y="40">NET</text><text x="282" y="58">$6.8K</text><rect x="179" y="84" width="161" height="45" fill="#151a20" stroke="#69727d"/><text x="190" y="103">COMPUTE</text><text x="190" y="119">$16.2K · 19%</text></svg><figcaption><span>AREA = MONTHLY SPEND</span><span>VS PLAN +4.2%</span></figcaption></figure>`,
  },
  {
    title: 'Protocol state machine',
    desc: 'Handshake states, transitions, and retry path',
    kind: 'STATE FLOW',
    foot: ['SESSION TLS-1.3 / 9F31', 'HANDSHAKE 38 MS'],
    visual: `<figure class="visual-diagram" aria-label="State machine diagram of a secure session handshake"><svg viewBox="0 0 360 150" role="img" aria-label="Secure session state machine"><title>Protocol state machine</title><path d="M79 48H140M208 48H270M302 68V105H208M141 106H80V68" class="svg-line" marker-end="url(#arrow)"/><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#a4adb7"/></marker></defs><rect x="20" y="30" width="60" height="38" rx="3" class="svg-fill"/><rect x="140" y="30" width="69" height="38" rx="3" class="svg-fill"/><rect x="270" y="30" width="69" height="38" rx="3" fill="#111a16" stroke="#a7f3c1"/><rect x="140" y="88" width="69" height="38" rx="3" class="svg-fill"/><text x="50" y="53" text-anchor="middle">INIT</text><text x="174" y="53" text-anchor="middle">AUTH</text><text x="304" y="53" text-anchor="middle">ESTABLISHED</text><text x="174" y="111" text-anchor="middle">RETRY</text><text x="110" y="41" text-anchor="middle">hello</text><text x="239" y="41" text-anchor="middle">verified</text><text x="238" y="97" text-anchor="middle">timeout</text><text x="110" y="97" text-anchor="middle">resume</text></svg><figcaption><span>SESSION NEGOTIATION</span><span>RETRY BUDGET 2</span></figcaption></figure>`,
  },
  {
    title: 'Latency-error scatter',
    desc: 'Request cohorts against the objective boundary',
    kind: 'SCATTER',
    foot: ['SAMPLE 50K REQUESTS', 'OUTLIERS 0.18%'],
    visual: `<figure class="visual-diagram" aria-label="Scatter plot of request latency and error rate with objective boundaries"><svg viewBox="0 0 360 150" role="img" aria-label="Latency versus error-rate scatter plot"><title>Latency and error distribution</title><g class="svg-grid"><path d="M44 20H343M44 48H343M44 76H343M44 104H343M44 132H343"/><path d="M44 18V132H344" class="svg-axis"/></g><path d="M44 48H344M284 18V132" fill="none" stroke="#f0d89c" stroke-dasharray="4 4"/><g fill="#a7f3c1" opacity=".75"><circle cx="78" cy="108" r="3"/><circle cx="97" cy="100" r="3"/><circle cx="112" cy="116" r="3"/><circle cx="134" cy="92" r="3"/><circle cx="150" cy="105" r="3"/><circle cx="166" cy="81" r="3"/><circle cx="183" cy="99" r="3"/><circle cx="201" cy="71" r="3"/><circle cx="220" cy="89" r="3"/><circle cx="244" cy="64" r="3"/><circle cx="264" cy="92" r="3"/></g><g class="svg-red"><circle cx="303" cy="31" r="4"/><circle cx="319" cy="39" r="4"/></g><text x="48" y="145">0ms</text><text x="310" y="145">500ms</text><text x="292" y="27">SLO EDGE</text><text x="257" y="60">P95 BOUNDARY</text><text x="271" y="11">0.5%</text><text x="9" y="24">ERR</text><text x="160" y="144">LATENCY →</text></svg><figcaption><span>LATENCY / ERROR RATE</span><span>OBJECTIVE BOUNDARY</span></figcaption></figure>`,
  },
  {
    title: 'Isometric compute rack',
    desc: 'Rack geometry with active thermal zones',
    kind: 'INFRASTRUCTURE',
    foot: ['RACK row-07 / 12U ACTIVE', 'POWER 4.8 KW · 42°C'],
    visual: `<figure class="visual-diagram" aria-label="Isometric compute rack with aligned front bays, side depth, and thermal indicators"><svg viewBox="0 0 360 160" role="img" aria-label="Perspective-correct isometric compute rack"><title>Compute rack row 07</title><polygon points="126,37 188,13 258,36 195,60" fill="#1a2026" stroke="#69727d"/><polygon points="126,37 195,60 195,143 126,120" fill="#101419" stroke="#69727d"/><polygon points="195,60 258,36 258,119 195,143" fill="#14191e" stroke="#69727d"/><g fill="#19211e" stroke="#59636e"><polygon points="129,44 192,65 192,78 129,57"/><polygon points="195,65 255,43 255,55 195,78"/><polygon points="129,62 192,83 192,96 129,75"/><polygon points="195,83 255,61 255,73 195,96"/><polygon points="129,80 192,101 192,114 129,93"/><polygon points="195,101 255,79 255,91 195,114"/><polygon points="129,98 192,119 192,132 129,111"/><polygon points="195,119 255,97 255,109 195,132"/></g><path d="M126 37V120L195 143V60L126 37M195 60L258 36V119L195 143" fill="none" stroke="#85909b"/><g class="svg-accent"><circle cx="181" cy="70" r="2.5"/><circle cx="181" cy="88" r="2.5"/><circle cx="181" cy="106" r="2.5"/><circle cx="181" cy="124" r="2.5"/></g><g class="svg-warn"><circle cx="246" cy="51" r="2.5"/><circle cx="246" cy="69" r="2.5"/></g><text x="20" y="41">GPU / 04</text><text x="20" y="57">FAN 82%</text><path d="M65 49L126 62" class="svg-line"/><text x="270" y="89">HOT AISLE</text><path d="M258 85L281 85" class="svg-line"/><text x="115" y="153">ROW 07 · POD C</text></svg><figcaption><span>FRONT + SIDE / 12U</span><span>4 NODES · N+1</span></figcaption></figure>`,
  },

  {
    title: 'Signal ridgeline profile',
    desc: 'Layered event rates reveal a synchronized burst',
    kind: 'DENSITY',
    foot: ['WINDOW 14:00—15:00 UTC', 'PEAK ALIGNED AT 14:32'],
    visual: `<figure class="visual-diagram" aria-label="Ridgeline chart showing signal density by service"><svg viewBox="0 0 360 150" role="img" aria-label="Service signal ridgeline"><title>Signal ridgeline profile</title><g class="svg-grid"><path d="M48 31H344M48 53H344M48 75H344M48 97H344M48 119H344"/></g><path d="M48 31 C80 31 86 22 112 24 S151 43 179 27 S218 14 245 24 S293 33 344 20 L344 31Z" fill="#a7f3c1" fill-opacity=".2" stroke="#a7f3c1"/><path d="M48 53 C86 53 98 43 125 47 S159 63 186 50 S229 35 254 47 S298 55 344 42 L344 53Z" fill="#a7f3c1" fill-opacity=".14" stroke="#9ba8a4"/><path d="M48 75 C80 75 92 65 119 69 S160 85 187 72 S226 57 255 69 S302 78 344 64 L344 75Z" fill="#9ba8a4" fill-opacity=".12" stroke="#717b86"/><path d="M48 97 C84 97 94 87 124 91 S161 107 190 94 S226 82 260 91 S302 101 344 86 L344 97Z" fill="#f0d89c" fill-opacity=".12" stroke="#f0d89c"/><path d="M48 119 C90 119 101 110 129 113 S167 129 195 116 S233 103 263 113 S309 122 344 108 L344 119Z" fill="#9ba8a4" fill-opacity=".1" stroke="#59636e"/><text x="5" y="28">API</text><text x="5" y="50">AUTH</text><text x="5" y="72">DB</text><text x="5" y="94">QUEUE</text><text x="5" y="116">EDGE</text><text x="48" y="141">14:00</text><text x="174" y="141">14:30</text><text x="309" y="141">15:00</text></svg><figcaption><span>EVENT DENSITY / SERVICE</span><span>UTC / 1M BINS</span></figcaption></figure>`,
  },
  {
    title: 'Dependency chord map',
    desc: 'Shared libraries and consumers across service domains',
    kind: 'RELATIONSHIP',
    foot: ['12 MODULES / 28 EDGES', '3 SHARED HOTSPOTS'],
    visual: `<figure class="visual-diagram" aria-label="Chord diagram showing shared dependencies between service groups"><svg viewBox="0 0 360 164" role="img" aria-label="Dependency chord diagram"><title>Shared dependency chord map</title><circle cx="180" cy="78" r="53" fill="none" stroke="#30363e" stroke-width="9" stroke-dasharray="22 10 32 12 26 12 22 10 31 11" transform="rotate(-90 180 78)"/><path d="M180 25Q195 77 226 39M180 25Q146 70 134 115M226 39Q155 75 134 115M226 39Q202 100 180 131M134 115Q171 54 226 39M134 115Q172 111 180 131M180 131Q193 80 237 94" fill="none" stroke="#a7f3c1" stroke-opacity=".42" stroke-width="2"/><path d="M180 25Q197 52 226 39M134 115Q180 81 237 94" fill="none" stroke="#f0d89c" stroke-opacity=".8" stroke-width="2"/><g class="svg-accent"><circle cx="180" cy="25" r="5"/><circle cx="226" cy="39" r="5"/><circle cx="237" cy="94" r="5"/><circle cx="180" cy="131" r="5"/><circle cx="134" cy="115" r="5"/></g><text x="180" y="13" text-anchor="middle">AUTH</text><text x="240" y="34">API</text><text x="249" y="100">DATA</text><text x="180" y="149" text-anchor="middle">EDGE</text><text x="100" y="126">CORE</text><text x="8" y="50">LINE WIDTH</text><text x="8" y="64">= DEPENDENCY</text></svg><figcaption><span>MODULE COUPLING</span><span>AMBER = HOT PATH</span></figcaption></figure>`,
  },
  {
    title: 'Regional route atlas',
    desc: 'Schematic traffic paths across global edge regions',
    kind: 'GEO / NETWORK',
    foot: ['EDGES 7 / ORIGINS 3', 'ROUTE HEALTH 99.98%'],
    visual: `<figure class="visual-diagram" aria-label="Schematic global route map linking edge regions and service origins"><svg viewBox="0 0 360 150" role="img" aria-label="Regional traffic route map"><title>Global edge route atlas</title><path d="M28 62Q49 33 79 40L95 52 89 70 71 75 62 94 43 88ZM114 46L135 36 151 43 162 54 153 67 137 65 129 79 113 70ZM174 50L200 38 225 43 241 56 234 69 216 66 208 81 186 75ZM245 79L268 73 290 83 299 99 285 110 260 103ZM110 105L129 98 145 107 140 120 120 123ZM311 45L329 50 335 62 321 70 307 61Z" fill="#11161b" stroke="#59636e"/><path d="M69 58Q140 15 198 53M69 58Q174 114 272 91M145 110Q205 34 272 91M198 53Q259 33 321 58" fill="none" stroke="#a7f3c1" stroke-opacity=".58" stroke-width="1.6"/><path d="M69 58Q135 99 198 53" fill="none" stroke="#f0d89c" stroke-dasharray="4 3"/><g class="svg-accent"><circle cx="69" cy="58" r="4"/><circle cx="145" cy="110" r="4"/><circle cx="198" cy="53" r="4"/><circle cx="272" cy="91" r="4"/><circle cx="321" cy="58" r="4"/></g><text x="48" y="49">SFO</text><text x="127" y="132">GRU</text><text x="185" y="42">FRA</text><text x="264" y="108">SIN</text><text x="311" y="48">TYO</text><text x="14" y="20">DASHED: FAILOVER ROUTE</text></svg><figcaption><span>EDGE POPS / LIVE PATHS</span><span>5 OF 7 SHOWN</span></figcaption></figure>`,
  },
  {
    title: 'Tiered object vault',
    desc: 'Hot, warm, and archive tiers with retrieval paths',
    kind: 'STORAGE',
    foot: ['OBJECTS 82.4M / 64 TB', 'ARCHIVE RETRIEVAL 4.2 S'],
    visual: `<figure class="visual-diagram" aria-label="Storage illustration showing hot, warm, and archive object tiers"><svg viewBox="0 0 360 150" role="img" aria-label="Tiered object storage illustration"><title>Tiered object vault</title><g stroke="#59636e"><ellipse cx="82" cy="38" rx="44" ry="12" fill="#18201d"/><path d="M38 38V92C38 99 58 105 82 105S126 99 126 92V38" fill="#111713"/><ellipse cx="82" cy="92" rx="44" ry="12" fill="#111713"/><ellipse cx="180" cy="47" rx="44" ry="12" fill="#171d22"/><path d="M136 47V101C136 108 156 114 180 114S224 108 224 101V47" fill="#101419"/><ellipse cx="180" cy="101" rx="44" ry="12" fill="#101419"/><ellipse cx="278" cy="58" rx="44" ry="12" fill="#17191d"/><path d="M234 58V112C234 119 254 125 278 125S322 119 322 112V58" fill="#111318"/><ellipse cx="278" cy="112" rx="44" ry="12" fill="#111318"/></g><path d="M126 62H136M224 73H234" class="svg-line" marker-end="url(#vaultArrow)"/><defs><marker id="vaultArrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#a4adb7"/></marker></defs><circle cx="62" cy="70" r="3" class="svg-accent"/><circle cx="161" cy="80" r="3" class="svg-warn"/><circle cx="259" cy="91" r="3" class="svg-muted"/><text x="82" y="25" text-anchor="middle">HOT / SSD</text><text x="180" y="34" text-anchor="middle">WARM / HDD</text><text x="278" y="45" text-anchor="middle">ARCHIVE</text><text x="82" y="132" text-anchor="middle">1.2 TB</text><text x="180" y="140" text-anchor="middle">18 TB</text><text x="278" y="142" text-anchor="middle">45 TB</text></svg><figcaption><span>AGE-BASED LIFECYCLE</span><span>3 RETENTION TIERS</span></figcaption></figure>`,
  },
  {
    title: 'Sharded database cluster',
    desc: 'Three data partitions with replicas and a router',
    kind: 'DATABASE',
    foot: ['SHARDS 03 / REPLICAS 06', 'REBALANCE IDLE'],
    visual: `<figure class="visual-diagram" aria-label="Isometric database illustration showing a router, shards, and replicas"><svg viewBox="0 0 360 164" role="img" aria-label="Isometric sharded database"><title>Sharded database cluster</title><polygon points="180,18 228,36 180,54 132,36" fill="#171e24" stroke="#69727d"/><path d="M132 36V55L180 73V54M228 36V55L180 73" fill="#101419" stroke="#69727d"/><text x="180" y="42" text-anchor="middle">ROUTER</text><path d="M180 73L82 92M180 73L180 92M180 73L278 92" class="svg-line"/><g><polygon points="45,94 82,80 119,94 82,108" fill="#19211e" stroke="#a7f3c1"/><path d="M45 94V119L82 134V108M119 94V119L82 134" fill="#101713" stroke="#59636e"/><polygon points="143,94 180,80 217,94 180,108" fill="#171d22" stroke="#a7f3c1"/><path d="M143 94V119L180 134V108M217 94V119L180 134" fill="#101419" stroke="#59636e"/><polygon points="241,94 278,80 315,94 278,108" fill="#171d22" stroke="#a7f3c1"/><path d="M241 94V119L278 134V108M315 94V119L278 134" fill="#101419" stroke="#59636e"/></g><text x="82" y="100" text-anchor="middle">S0</text><text x="180" y="100" text-anchor="middle">S1</text><text x="278" y="100" text-anchor="middle">S2</text><text x="82" y="147" text-anchor="middle">2 REPLICAS</text><text x="180" y="147" text-anchor="middle">2 REPLICAS</text><text x="278" y="147" text-anchor="middle">2 REPLICAS</text></svg><figcaption><span>PARTITION / REPLICA TOPOLOGY</span><span>READ QUORUM 2</span></figcaption></figure>`,
  },
  {
    title: 'Digital timing trace',
    desc: 'Clock, request, grant, and data-valid transitions',
    kind: 'SIGNAL TRACE',
    foot: ['BUS WIDTH 32 BIT', 'SETUP MARGIN 0.8 NS'],
    visual: `<figure class="visual-diagram" aria-label="Digital timing chart for clock, request, grant, and data-valid signals"><svg viewBox="0 0 360 150" role="img" aria-label="Digital logic timing diagram"><title>Digital timing trace</title><g class="svg-grid"><path d="M54 28H348M54 54H348M54 80H348M54 106H348M54 132H348"/></g><text x="6" y="39">CLK</text><text x="6" y="65">REQ</text><text x="6" y="91">GNT</text><text x="6" y="117">DATA</text><path d="M54 48V30H78V48H102V30H126V48H150V30H174V48H198V30H222V48H246V30H270V48H294V30H318V48H342" fill="none" stroke="#a7f3c1" stroke-width="2"/><path d="M54 74H92V56H164V74H342" fill="none" stroke="#d2d7dc" stroke-width="2"/><path d="M54 100H164V82H238V100H342" fill="none" stroke="#f0d89c" stroke-width="2"/><path d="M54 126H164V108H238V126H342" fill="none" stroke="#9ba8a4" stroke-width="2"/><path d="M92 19V133M164 19V133M238 19V133" stroke="#59636e" stroke-dasharray="3 3"/><text x="88" y="15">T0</text><text x="158" y="15">T1</text><text x="232" y="15">T2</text><text x="174" y="120">VALID</text></svg><figcaption><span>BUS TRANSACTION / 3 CYCLES</span><span>RISING EDGE SAMPLED</span></figcaption></figure>`,
  },
  {
    title: 'Incident sequence timeline',
    desc: 'Detection, mitigation, and recovery across teams',
    kind: 'SEQUENCE',
    foot: ['INC-2910 / DEGRADED CACHE', 'RECOVERY 11M 24S'],
    visual: `<figure class="visual-diagram" aria-label="Sequence timeline showing incident events across monitor, on-call, and service teams"><svg viewBox="0 0 360 150" role="img" aria-label="Incident response sequence timeline"><title>Incident response timeline</title><g class="svg-grid"><path d="M69 35H345M69 74H345M69 113H345"/></g><text x="4" y="38">MONITOR</text><text x="4" y="77">ON-CALL</text><text x="4" y="116">SERVICE</text><path d="M94 35V74M159 74V113M226 35V74M291 74V113" stroke="#69727d" stroke-dasharray="3 3"/><circle cx="94" cy="35" r="5" class="svg-warn"/><circle cx="159" cy="74" r="5" class="svg-accent"/><circle cx="226" cy="35" r="5" class="svg-accent"/><circle cx="291" cy="74" r="5" class="svg-accent"/><circle cx="326" cy="113" r="5" class="svg-accent"/><text x="78" y="23">ALERT</text><text x="141" y="61">PAGE</text><text x="207" y="23">ACK</text><text x="270" y="61">MITIGATE</text><text x="306" y="101">HEALTHY</text><text x="72" y="140">14:02</text><text x="145" y="140">14:04</text><text x="218" y="140">14:08</text><text x="293" y="140">14:13</text></svg><figcaption><span>EVENT ORDER / UTC</span><span>5 VERIFIED MILESTONES</span></figcaption></figure>`,
  },
  {
    title: 'Attention weight matrix',
    desc: 'Token-to-token influence in a sampled model head',
    kind: 'MODEL VIEW',
    foot: ['LAYER 08 / HEAD 03', 'ATTENTION SPAN 12 TOKENS'],
    visual: `<figure class="visual-diagram" aria-label="Attention matrix showing relative token influence for a model head"><svg viewBox="0 0 360 150" role="img" aria-label="Model attention weight matrix"><title>Attention weight matrix</title><text x="106" y="16">QUERY TOKEN →</text><text x="7" y="42">KEY ↓</text><g fill="#12171c" stroke="#30363e"><rect x="85" y="23" width="34" height="20"/><rect x="121" y="23" width="34" height="20"/><rect x="157" y="23" width="34" height="20"/><rect x="193" y="23" width="34" height="20"/><rect x="229" y="23" width="34" height="20"/><rect x="265" y="23" width="34" height="20"/><rect x="85" y="45" width="34" height="20"/><rect x="121" y="45" width="34" height="20"/><rect x="157" y="45" width="34" height="20"/><rect x="193" y="45" width="34" height="20"/><rect x="229" y="45" width="34" height="20"/><rect x="265" y="45" width="34" height="20"/><rect x="85" y="67" width="34" height="20"/><rect x="121" y="67" width="34" height="20"/><rect x="157" y="67" width="34" height="20"/><rect x="193" y="67" width="34" height="20"/><rect x="229" y="67" width="34" height="20"/><rect x="265" y="67" width="34" height="20"/><rect x="85" y="89" width="34" height="20"/><rect x="121" y="89" width="34" height="20"/><rect x="157" y="89" width="34" height="20"/><rect x="193" y="89" width="34" height="20"/><rect x="229" y="89" width="34" height="20"/><rect x="265" y="89" width="34" height="20"/></g><g fill="#a7f3c1"><rect x="86" y="24" width="32" height="18" opacity=".75"/><rect x="122" y="24" width="32" height="18" opacity=".2"/><rect x="158" y="24" width="32" height="18" opacity=".1"/><rect x="194" y="24" width="32" height="18" opacity=".1"/><rect x="230" y="24" width="32" height="18" opacity=".1"/><rect x="266" y="24" width="32" height="18" opacity=".1"/><rect x="86" y="46" width="32" height="18" opacity=".2"/><rect x="122" y="46" width="32" height="18" opacity=".7"/><rect x="158" y="46" width="32" height="18" opacity=".3"/><rect x="194" y="46" width="32" height="18" opacity=".15"/><rect x="230" y="46" width="32" height="18" opacity=".1"/><rect x="266" y="46" width="32" height="18" opacity=".1"/><rect x="86" y="68" width="32" height="18" opacity=".1"/><rect x="122" y="68" width="32" height="18" opacity=".25"/><rect x="158" y="68" width="32" height="18" opacity=".65"/><rect x="194" y="68" width="32" height="18" opacity=".3"/><rect x="230" y="68" width="32" height="18" opacity=".2"/><rect x="266" y="68" width="32" height="18" opacity=".1"/><rect x="86" y="90" width="32" height="18" opacity=".1"/><rect x="122" y="90" width="32" height="18" opacity=".1"/><rect x="158" y="90" width="32" height="18" opacity=".3"/><rect x="194" y="90" width="32" height="18" opacity=".6"/><rect x="230" y="90" width="32" height="18" opacity=".25"/><rect x="266" y="90" width="32" height="18" opacity=".7"/></g><text x="102" y="126" text-anchor="middle">I</text><text x="138" y="126" text-anchor="middle">LIKE</text><text x="174" y="126" text-anchor="middle">SYS</text><text x="210" y="126" text-anchor="middle">THAT</text><text x="246" y="126" text-anchor="middle">SHOW</text><text x="282" y="126" text-anchor="middle">WHY</text></svg><figcaption><span>CAUSAL ATTENTION / SAMPLE</span><span>BRIGHTER = HIGHER WEIGHT</span></figcaption></figure>`,
  },
  {
    title: 'Radial capacity partition',
    desc: 'Workload allocation across a shared accelerator pool',
    kind: 'RADIAL',
    foot: ['POOL gpu-shared-02', 'ALLOCATED 78% / 24 GPU'],
    visual: `<figure class="visual-diagram" aria-label="Radial chart showing accelerator capacity partition by workload"><svg viewBox="0 0 360 150" role="img" aria-label="Radial capacity partition"><title>Accelerator pool allocation</title><circle cx="177" cy="75" r="48" fill="none" stroke="#252a31" stroke-width="17"/><circle cx="177" cy="75" r="48" fill="none" stroke="#a7f3c1" stroke-width="17" stroke-dasharray="115 302" transform="rotate(-90 177 75)"/><circle cx="177" cy="75" r="48" fill="none" stroke="#929ca6" stroke-width="17" stroke-dasharray="72 302" stroke-dashoffset="-119" transform="rotate(-90 177 75)"/><circle cx="177" cy="75" r="48" fill="none" stroke="#f0d89c" stroke-width="17" stroke-dasharray="43 302" stroke-dashoffset="-197" transform="rotate(-90 177 75)"/><text x="177" y="73" text-anchor="middle">24 GPU</text><text x="177" y="90" text-anchor="middle">78% USED</text><circle cx="259" cy="43" r="4" class="svg-accent"/><text x="270" y="47">INFERENCE 38%</text><circle cx="259" cy="67" r="4" fill="#929ca6"/><text x="270" y="71">TRAINING 24%</text><circle cx="259" cy="91" r="4" class="svg-warn"/><text x="270" y="95">BATCH 16%</text><circle cx="259" cy="115" r="4" class="svg-muted"/><text x="270" y="119">FREE 22%</text></svg><figcaption><span>CAPACITY BY QUEUE</span><span>ALLOCATED GPU-HOURS</span></figcaption></figure>`,
  },

  {
    title: 'Packet arrival raster',
    desc: 'Burst spacing across broker partitions and consumers',
    kind: 'PACKET FLOW',
    foot: ['WINDOW 2 SEC / 4 PARTITIONS', 'P99 GAP 18 MS'],
    visual: `<figure class="visual-diagram" aria-label="Raster chart showing packet arrival events across four broker partitions"><svg viewBox="0 0 360 150" role="img" aria-label="Packet arrival raster chart"><title>Packet arrival intervals</title><g class="svg-grid"><path d="M54 32H348M54 58H348M54 84H348M54 110H348"/><path d="M54 20V128H348" class="svg-axis"/></g><text x="4" y="37">P0</text><text x="4" y="63">P1</text><text x="4" y="89">P2</text><text x="4" y="115">P3</text><g stroke="#a7f3c1" stroke-width="2"><path d="M68 23V41M77 23V41M89 23V41M104 23V41M110 23V41M129 23V41M138 23V41M155 23V41M161 23V41M183 23V41M190 23V41M204 23V41M227 23V41M236 23V41M247 23V41M269 23V41M277 23V41M291 23V41M318 23V41M331 23V41"/></g><g stroke="#9ba8a4" stroke-width="2"><path d="M65 49V67M83 49V67M91 49V67M113 49V67M132 49V67M140 49V67M166 49V67M174 49V67M196 49V67M217 49V67M226 49V67M248 49V67M271 49V67M286 49V67M295 49V67M326 49V67"/></g><g stroke="#f0d89c" stroke-width="2"><path d="M73 75V93M92 75V93M118 75V93M129 75V93M151 75V93M171 75V93M180 75V93M203 75V93M222 75V93M230 75V93M255 75V93M279 75V93M307 75V93M319 75V93"/></g><g stroke="#717b86" stroke-width="2"><path d="M61 101V119M88 101V119M103 101V119M108 101V119M141 101V119M149 101V119M187 101V119M194 101V119M211 101V119M240 101V119M259 101V119M267 101V119M299 101V119M336 101V119"/></g><text x="54" y="143">0 MS</text><text x="187" y="143">1,000 MS</text><text x="301" y="143">2,000 MS</text></svg><figcaption><span>ARRIVAL TIME / PARTITION</span><span>VERTICAL TICK = MESSAGE</span></figcaption></figure>`,
  },

  {
    title: 'Assessment signal map',
    desc: 'People, process, data, and tools converge on the constraint',
    kind: 'DISCOVERY',
    foot: ['SCOPE 4 DOMAINS', 'INTERVIEWS 08 / 12'],
    visual: `<figure class="visual-diagram" aria-label="Systems assessment signal map connecting four discovery domains to a central operational constraint"><svg viewBox="0 0 360 150" role="img" aria-label="Assessment signal map"><title>Assessment signal map</title><g class="svg-grid"><path d="M105 40L153 67M105 110L153 83M255 40L207 67M255 110L207 83"/></g><rect x="18" y="22" width="88" height="34" rx="2" class="svg-fill"/><rect x="18" y="94" width="88" height="34" rx="2" class="svg-fill"/><rect x="254" y="22" width="88" height="34" rx="2" class="svg-fill"/><rect x="254" y="94" width="88" height="34" rx="2" class="svg-fill"/><rect x="145" y="54" width="70" height="42" rx="2" fill="#17231e" stroke="#a7f3c1"/><text x="62" y="37" text-anchor="middle">PEOPLE</text><text x="62" y="50" text-anchor="middle">roles / handoffs</text><text x="62" y="109" text-anchor="middle">PROCESS</text><text x="62" y="122" text-anchor="middle">wait / rework</text><text x="298" y="37" text-anchor="middle">SYSTEMS</text><text x="298" y="50" text-anchor="middle">tools / access</text><text x="298" y="109" text-anchor="middle">EVIDENCE</text><text x="298" y="122" text-anchor="middle">records / metrics</text><text x="180" y="72" text-anchor="middle">CONSTRAINT</text><text x="180" y="87" text-anchor="middle" fill="#a7f3c1">verified gap</text><circle cx="129" cy="54" r="3" class="svg-warn"/><circle cx="231" cy="96" r="3" class="svg-accent"/></svg><figcaption><span>DISCOVERY MODEL / SAMPLE</span><span>4 EVIDENCE DOMAINS</span></figcaption></figure>`,
  },
  {
    title: 'Current-state process map',
    desc: 'Trace the request from intake through delivery and rework',
    kind: 'PROCESS MAP',
    foot: ['HANDOFFS 05 / 07', 'WAIT TIME 2.4 DAYS'],
    visual: `<figure class="visual-diagram" aria-label="Current-state process map with a manual approval loop and a long wait segment"><svg viewBox="0 0 360 150" role="img" aria-label="Current-state process map"><title>Current-state process map</title><g class="svg-grid"><path d="M76 51H101M155 51H180M234 51H259M286 70V100H204V77"/></g><rect x="15" y="35" width="61" height="32" class="svg-fill"/><rect x="101" y="35" width="54" height="32" class="svg-fill"/><rect x="180" y="35" width="54" height="32" class="svg-fill"/><rect x="259" y="35" width="86" height="32" class="svg-fill"/><text x="45" y="55" text-anchor="middle">INTAKE</text><text x="128" y="55" text-anchor="middle">REVIEW</text><text x="207" y="55" text-anchor="middle">APPROVE</text><text x="302" y="55" text-anchor="middle">FULFILL</text><circle cx="88" cy="51" r="4" class="svg-accent"/><circle cx="167" cy="51" r="5" class="svg-warn"/><circle cx="246" cy="51" r="4" class="svg-accent"/><text x="88" y="87" text-anchor="middle">2 H</text><text x="167" y="87" text-anchor="middle" fill="#f0d89c">1.8 D</text><text x="246" y="87" text-anchor="middle">3 H</text><path d="M204 100H163V72" class="svg-line"/><text x="179" y="116" text-anchor="middle">MISSING DATA → REWORK</text><path d="M54 130H300" class="svg-axis"/><text x="25" y="146">START</text><text x="302" y="146">DONE</text></svg><figcaption><span>AS-IS FLOW / INTERVIEWED</span><span>WAIT STATES MARKED</span></figcaption></figure>`,
  },
  {
    title: 'System inventory constellation',
    desc: 'Map tools by role and expose disconnected data paths',
    kind: 'INVENTORY',
    foot: ['SYSTEMS 09 / 12', 'ORPHANED FLOWS 03'],
    visual: `<figure class="visual-diagram" aria-label="System inventory topology showing CRM, forms, finance, operations, and disconnected data sources"><svg viewBox="0 0 360 150" role="img" aria-label="System inventory constellation"><title>System inventory constellation</title><g class="svg-grid"><path d="M68 43L153 69M68 105L153 81M211 69L294 42M211 81L294 105M68 43L294 42"/><path d="M68 105L294 105" stroke-dasharray="4 4"/></g><rect x="20" y="27" width="72" height="30" class="svg-fill"/><rect x="20" y="89" width="72" height="30" class="svg-fill"/><rect x="146" y="57" width="68" height="36" fill="#17231e" stroke="#a7f3c1"/><rect x="268" y="27" width="72" height="30" class="svg-fill"/><rect x="268" y="89" width="72" height="30" class="svg-fill"/><text x="56" y="46" text-anchor="middle">WEB FORM</text><text x="56" y="108" text-anchor="middle">SPREADSHEET</text><text x="180" y="72" text-anchor="middle">CRM</text><text x="180" y="86" text-anchor="middle">system of record</text><text x="304" y="46" text-anchor="middle">BILLING</text><text x="304" y="108" text-anchor="middle">OPS TOOL</text><circle cx="116" cy="56" r="3" class="svg-accent"/><circle cx="244" cy="56" r="3" class="svg-warn"/><circle cx="244" cy="94" r="3" class="svg-muted"/><text x="180" y="137" text-anchor="middle">SOLID = CONNECTED · DASHED = MANUAL</text></svg><figcaption><span>APPLICATION LANDSCAPE / SAMPLE</span><span>3 MANUAL TRANSFERS</span></figcaption></figure>`,
  },
  {
    title: 'Evidence confidence register',
    desc: 'Separate observed facts, reported signals, and open questions',
    kind: 'EVIDENCE',
    foot: ['CLAIMS 14 / 18 SOURCED', 'CONFIDENCE 78%'],
    visual: `<figure class="visual-diagram" aria-label="Evidence matrix rating source quality across process, data, systems, and impact"><svg viewBox="0 0 360 150" role="img" aria-label="Evidence confidence register"><title>Evidence confidence register</title><g class="svg-grid"><path d="M95 30H333M95 52H333M95 74H333M95 96H333M95 118H333"/><path d="M95 28V120M153 28V120M211 28V120M269 28V120M327 28V120"/></g><text x="4" y="44">PROCESS</text><text x="4" y="66">DATA</text><text x="4" y="88">SYSTEMS</text><text x="4" y="110">IMPACT</text><text x="124" y="20" text-anchor="middle">LOW</text><text x="182" y="20" text-anchor="middle">MED</text><text x="240" y="20" text-anchor="middle">HIGH</text><text x="298" y="20" text-anchor="middle">VERIFIED</text><rect x="213" y="34" width="52" height="14" fill="#f0d89c" opacity=".7"/><rect x="155" y="56" width="52" height="14" fill="#a7f3c1" opacity=".55"/><rect x="271" y="78" width="52" height="14" fill="#a7f3c1" opacity=".8"/><rect x="213" y="100" width="52" height="14" fill="#f0d89c" opacity=".6"/></svg><figcaption><span>REPORTED · OBSERVED · LOGGED</span><span>GAPS REMAIN VISIBLE</span></figcaption></figure>`,
  },
  {
    title: 'Bottleneck queue profile',
    desc: 'Compare observed cycle time against the target service window',
    kind: 'FLOW ANALYSIS',
    foot: ['MEDIAN CYCLE 3.8 D', 'TARGET 1.5 D'],
    visual: `<figure class="visual-diagram" aria-label="Horizontal bar chart comparing work-stage cycle times with a 1.5 day target line"><svg viewBox="0 0 360 150" role="img" aria-label="Bottleneck queue profile"><title>Bottleneck queue profile</title><g class="svg-grid"><path d="M112 24V123M160 24V123M208 24V123M256 24V123M304 24V123"/><path d="M184 22V125" stroke="#f0d89c" stroke-dasharray="4 3"/></g><text x="2" y="42">INTAKE</text><text x="2" y="65">REVIEW</text><text x="2" y="88">APPROVAL</text><text x="2" y="111">FULFILL</text><rect x="112" y="30" width="48" height="14" fill="#69727d"/><rect x="112" y="53" width="144" height="14" fill="#f0d89c"/><rect x="112" y="76" width="96" height="14" fill="#929ca6"/><rect x="112" y="99" width="72" height="14" fill="#a7f3c1"/><text x="153" y="42">1.0D</text><text x="261" y="65" fill="#f0d89c">3.0D</text><text x="213" y="88">2.0D</text><text x="189" y="111">1.5D</text><text x="112" y="140">0</text><text x="184" y="140" text-anchor="middle">TARGET</text><text x="304" y="140" text-anchor="end">4 DAYS</text></svg><figcaption><span>QUEUE AGE / 30 DAY SAMPLE</span><span>REVIEW IS PRIMARY BOTTLENECK</span></figcaption></figure>`,
  },
  {
    title: 'Risk and impact matrix',
    desc: 'Prioritize exposed failure modes by likelihood and consequence',
    kind: 'RISK MAP',
    foot: ['RISKS 07 / 11 SCORED', '2 HIGH PRIORITY'],
    visual: `<figure class="visual-diagram" aria-label="Risk matrix plotting system failure modes by likelihood and business impact"><svg viewBox="0 0 360 150" role="img" aria-label="Risk and impact matrix"><title>Risk and impact matrix</title><g class="svg-grid"><path d="M72 25V124H330M158 25V124M244 25V124M72 91H330M72 58H330"/><path d="M72 25H330V124" class="svg-axis"/></g><text x="72" y="143">RARE</text><text x="330" y="143" text-anchor="end">LIKELY</text><text x="15" y="73" transform="rotate(-90 15 73)" text-anchor="middle">BUSINESS IMPACT →</text><circle cx="280" cy="42" r="6" class="svg-red"/><text x="290" y="45">OUTAGE</text><circle cx="231" cy="60" r="5" class="svg-warn"/><text x="239" y="64">DATA LOSS</text><circle cx="174" cy="83" r="5" class="svg-warn"/><text x="182" y="87">ACCESS GAP</text><circle cx="126" cy="104" r="4" class="svg-accent"/><text x="135" y="108">MANUAL REWORK</text><rect x="244" y="25" width="86" height="33" fill="#f0a7a7" opacity=".08"/><text x="288" y="19" text-anchor="middle">ACT FIRST</text></svg><figcaption><span>RISK REGISTER / QUALITATIVE</span><span>HIGH-IMPACT ITEMS ESCALATED</span></figcaption></figure>`,
  },
  {
    title: 'Solution option pathways',
    desc: 'Compare rules, workflow, and AI against task variability',
    kind: 'OPTIONS',
    foot: ['3 PATHS SCORED', 'AI ONLY WHERE NEEDED'],
    visual: `<figure class="visual-diagram" aria-label="Decision tree comparing rules, workflow automation, and bounded AI by task variability"><svg viewBox="0 0 360 150" role="img" aria-label="Solution option pathways"><title>Solution option pathways</title><g class="svg-grid"><path d="M94 75H130M130 75V35H165M130 75H165M130 75V115H165M239 35H265M239 75H265M239 115H265"/></g><path d="M20 60L40 75L20 90L0 75Z" transform="translate(28 0)" fill="#151a20" stroke="#717b86"/><text x="48" y="72" text-anchor="middle">TASK</text><text x="48" y="85" text-anchor="middle">VARIES?</text><rect x="165" y="20" width="74" height="30" class="svg-fill"/><rect x="165" y="60" width="74" height="30" fill="#17231e" stroke="#a7f3c1"/><rect x="165" y="100" width="74" height="30" class="svg-fill"/><rect x="265" y="20" width="86" height="30" class="svg-fill"/><rect x="265" y="60" width="86" height="30" class="svg-fill"/><rect x="265" y="100" width="86" height="30" class="svg-fill"/><text x="202" y="39" text-anchor="middle">RULES</text><text x="202" y="79" text-anchor="middle">WORKFLOW</text><text x="202" y="119" text-anchor="middle">BOUNDED AI</text><text x="308" y="39" text-anchor="middle">STABLE</text><text x="308" y="79" text-anchor="middle">REPEATED</text><text x="308" y="119" text-anchor="middle">LANGUAGE</text><text x="132" y="30" text-anchor="middle">LOW</text><text x="132" y="72" text-anchor="middle">MED</text><text x="132" y="111" text-anchor="middle">HIGH</text></svg><figcaption><span>OPTIONS / TASK FIT</span><span>RULES → WORKFLOW → AI</span></figcaption></figure>`,
  },
  {
    title: 'Prioritized assessment roadmap',
    desc: 'Sequence evidence-backed actions by value, effort, and dependency',
    kind: 'ROADMAP',
    foot: ['FIRST 30 DAYS MAPPED', 'DECISIONS 04 / 04'],
    visual: `<figure class="visual-diagram" aria-label="Roadmap showing quick wins, foundation work, and later improvements across three horizons"><svg viewBox="0 0 360 150" role="img" aria-label="Prioritized assessment roadmap"><title>Prioritized assessment roadmap</title><g class="svg-grid"><path d="M100 24V122M177 24V122M254 24V122M330 24V122"/><path d="M100 51H330M100 81H330M100 111H330"/></g><text x="138" y="17" text-anchor="middle">0—30D</text><text x="215" y="17" text-anchor="middle">31—60D</text><text x="292" y="17" text-anchor="middle">61—90D</text><text x="2" y="45">QUICK WINS</text><text x="2" y="75">FOUNDATION</text><text x="2" y="105">OPTIMIZE</text><path d="M173 39V55H247V69M247 69V85H258V99" class="svg-line"/><rect x="108" y="32" width="65" height="14" fill="#a7f3c1" opacity=".8"/><text x="113" y="43" fill="#08090b">LEAD ROUTE</text><rect x="146" y="62" width="101" height="14" fill="#929ca6" opacity=".8"/><text x="151" y="73">CLEAN CRM DATA</text><rect x="215" y="92" width="107" height="14" fill="#f0d89c" opacity=".75"/><text x="220" y="103" fill="#08090b">AUTO REPORTING</text><text x="215" y="140" text-anchor="middle">OWNER + ACCEPTANCE CRITERIA</text></svg><figcaption><span>ROADMAP / SAMPLE</span><span>VALUE FIRST</span></figcaption></figure>`,
  },
  {
    title: 'Assessment handoff dossier',
    desc: 'Package the process map, evidence, options, and next actions',
    kind: 'DELIVERABLES',
    foot: ['OUTPUTS 04 / 04 READY', 'OWNER REVIEW REQUIRED'],
    visual: `<figure class="visual-diagram" aria-label="Assessment dossier illustration showing four linked deliverables: process map, evidence register, options, and roadmap"><svg viewBox="0 0 360 150" role="img" aria-label="Assessment handoff dossier"><title>Assessment handoff dossier</title><path d="M66 26H272L302 56V128H66Z" fill="#101317" stroke="#59636e"/><path d="M272 26V56H302" class="svg-line"/><path d="M54 34H260L290 64V134H54Z" fill="#12161a" stroke="#717b86"/><path d="M42 42H248L278 72V140H42Z" fill="#151a20" stroke="#a7f3c1"/><path d="M248 42V72H278" fill="none" stroke="#a7f3c1"/><text x="60" y="64" fill="#a7f3c1">SYSTEMS ASSESSMENT / 01</text><path d="M60 74H257M60 111H257" class="svg-grid"/><rect x="61" y="84" width="42" height="19" class="svg-fill"/><rect x="117" y="84" width="42" height="19" class="svg-fill"/><rect x="173" y="84" width="42" height="19" class="svg-fill"/><rect x="229" y="84" width="27" height="19" class="svg-fill"/><text x="82" y="97" text-anchor="middle">MAP</text><text x="138" y="97" text-anchor="middle">PROOF</text><text x="194" y="97" text-anchor="middle">OPTIONS</text><text x="242" y="97" text-anchor="middle">PLAN</text><text x="60" y="126">FINDING → ACTION → OWNER</text></svg><figcaption><span>CLIENT HANDOFF / REVIEW GATE</span><span>TRACEABLE RECOMMENDATIONS</span></figcaption></figure>`,
  },
  {
    title: 'Finding traceability chain',
    desc: 'Link every recommendation to proof, an owner, and a measurable outcome',
    kind: 'TRACEABILITY',
    foot: ['FINDINGS 06 / 06 LINKED', 'OUTCOME CHECK 30D'],
    visual: `<figure class="visual-diagram" aria-label="Traceability chain linking source evidence to a finding, recommended action, owner, and measured outcome"><svg viewBox="0 0 360 150" role="img" aria-label="Finding traceability chain"><title>Finding traceability chain</title><g class="svg-grid"><path d="M75 72H100M162 72H187M249 72H274"/></g><rect x="10" y="47" width="65" height="50" class="svg-fill"/><rect x="100" y="47" width="62" height="50" fill="#17231e" stroke="#a7f3c1"/><rect x="187" y="47" width="62" height="50" class="svg-fill"/><rect x="274" y="47" width="76" height="50" class="svg-fill"/><text x="42" y="67" text-anchor="middle">SOURCE</text><text x="42" y="83" text-anchor="middle">LOG / 08</text><text x="131" y="67" text-anchor="middle">FINDING</text><text x="131" y="83" text-anchor="middle">WAIT 2.4D</text><text x="218" y="67" text-anchor="middle">ACTION</text><text x="218" y="83" text-anchor="middle">ROUTE AUTO</text><text x="312" y="67" text-anchor="middle">OUTCOME</text><text x="312" y="83" text-anchor="middle">CYCLE −35%</text><circle cx="87" cy="72" r="3" class="svg-accent"/><circle cx="174" cy="72" r="3" class="svg-accent"/><circle cx="261" cy="72" r="3" class="svg-accent"/><path d="M131 101V121H312V101" fill="none" stroke="#717b86" stroke-dasharray="4 3"/><text x="220" y="138" text-anchor="middle">OWNER + REVIEW DATE ATTACHED</text><text x="10" y="25">EVIDENCE</text><text x="350" y="25" text-anchor="end">MEASURED CHANGE</text></svg><figcaption><span>RECOMMENDATION LINEAGE / SAMPLE</span><span>NO ORPHAN FINDINGS</span></figcaption></figure>`,
  },
  {
    title: 'Workflow orchestration blueprint',
    desc: 'Connect a business event to validated steps and a confirmed outcome',
    kind: 'WORKFLOW',
    foot: ['PATH 04 / 04 LINKED', 'RESULT ACKNOWLEDGED'],
    visual: `<figure class="visual-diagram" aria-label="Automation workflow from a verified trigger through validation and action to an acknowledged result"><svg viewBox="0 0 360 150" role="img" aria-label="Workflow orchestration blueprint"><title>Workflow orchestration blueprint</title><g class="svg-grid"><path d="M75 72H99M163 72H187M251 72H275"/></g><rect x="8" y="51" width="67" height="42" class="svg-fill"/><rect x="99" y="51" width="64" height="42" fill="#17231e" stroke="#a7f3c1"/><rect x="187" y="51" width="64" height="42" class="svg-fill"/><rect x="275" y="51" width="77" height="42" class="svg-fill"/><text x="41" y="68" text-anchor="middle">EVENT</text><text x="41" y="83" text-anchor="middle">ORDER IN</text><text x="131" y="68" text-anchor="middle">CHECK</text><text x="131" y="83" text-anchor="middle">VALIDATE</text><text x="219" y="68" text-anchor="middle">ACTION</text><text x="219" y="83" text-anchor="middle">WRITE CRM</text><text x="313" y="68" text-anchor="middle">RESULT</text><text x="313" y="83" text-anchor="middle">ACK / OK</text><circle cx="87" cy="72" r="3" class="svg-accent"/><circle cx="175" cy="72" r="3" class="svg-accent"/><circle cx="263" cy="72" r="3" class="svg-accent"/><text x="10" y="30">TRIGGER</text><text x="350" y="30" text-anchor="end">OBSERVABLE COMPLETION</text><text x="180" y="124" text-anchor="middle">CONTRACTED INPUT → CONTROLLED ACTION → RECEIPT</text></svg><figcaption><span>AUTOMATION IMPLEMENTATION / 01</span><span>END-TO-END PATH</span></figcaption></figure>`,
  },
  {
    title: 'Trigger and event contract',
    desc: 'Define the event shape, required fields, and acceptance rules',
    kind: 'EVENT MODEL',
    foot: ['REQUIRED FIELDS 06', 'INVALID EVENTS HELD'],
    visual: `<figure class="visual-diagram" aria-label="Event contract showing a source event, required field schema, and validation gate"><svg viewBox="0 0 360 150" role="img" aria-label="Trigger and event contract"><title>Trigger and event contract</title><rect x="10" y="38" width="88" height="72" class="svg-fill"/><text x="54" y="57" text-anchor="middle">WEBHOOK</text><text x="54" y="75" text-anchor="middle">ORDER.NEW</text><text x="54" y="94" text-anchor="middle">SIG / VERIFIED</text><path d="M98 74H130" class="svg-axis"/><rect x="130" y="28" width="135" height="92" fill="#101317" stroke="#59636e"/><text x="142" y="45">EVENT CONTRACT</text><path d="M142 52H253M142 73H253M142 94H253" class="svg-grid"/><text x="142" y="67">event_id · required</text><text x="142" y="88">occurred_at · UTC</text><text x="142" y="109">customer_id · UUID</text><path d="M265 74H291" class="svg-axis"/><path d="M308 51L331 74L308 97L285 74Z" fill="#151a20" stroke="#a7f3c1"/><text x="308" y="71" text-anchor="middle">SCHEMA</text><text x="308" y="83" text-anchor="middle">OK?</text><text x="10" y="132">SIGNED SOURCE</text><text x="350" y="132" text-anchor="end">REJECT / ACCEPT</text></svg><figcaption><span>EVENT BOUNDARY / SAMPLE</span><span>INPUTS ARE EXPLICIT</span></figcaption></figure>`,
  },
  {
    title: 'Automation handoff swimlanes',
    desc: 'Show work ownership across the operator, workflow, and client system',
    kind: 'SWIMLANE',
    foot: ['OWNERSHIP 03 / 03', 'NO SILENT HANDOFFS'],
    visual: `<figure class="visual-diagram" aria-label="Swimlane diagram separating requester, automation, and CRM ownership"><svg viewBox="0 0 360 150" role="img" aria-label="Automation handoff swimlanes"><title>Automation handoff swimlanes</title><path d="M83 25V124M83 25H350M83 58H350M83 91H350M83 124H350" class="svg-grid"/><text x="8" y="45">REQUESTER</text><text x="8" y="78">AUTOMATION</text><text x="8" y="111">CRM</text><rect x="103" y="30" width="67" height="22" class="svg-fill"/><text x="136" y="45" text-anchor="middle">SUBMIT</text><rect x="190" y="63" width="67" height="22" fill="#17231e" stroke="#a7f3c1"/><text x="223" y="78" text-anchor="middle">VALIDATE</text><rect x="278" y="96" width="58" height="22" class="svg-fill"/><text x="307" y="111" text-anchor="middle">UPSERT</text><path d="M170 41H179V74H190M257 74H267V107H278" fill="none" stroke="#a7f3c1"/><circle cx="179" cy="41" r="3" class="svg-accent"/><circle cx="267" cy="74" r="3" class="svg-accent"/><text x="103" y="136">USER</text><text x="223" y="136" text-anchor="middle">SYSTEM</text><text x="336" y="136" text-anchor="end">RECEIPT</text></svg><figcaption><span>RESPONSIBILITY / TRANSFER</span><span>OWNER AT EACH STEP</span></figcaption></figure>`,
  },
  {
    title: 'Exception path decision tree',
    desc: 'Route missing data and policy conflicts to explicit recovery paths',
    kind: 'EXCEPTIONS',
    foot: ['BRANCHES 03 / 03 TESTED', 'MANUAL QUEUE READY'],
    visual: `<figure class="visual-diagram" aria-label="Exception decision tree routing valid events, missing data, and policy conflicts"><svg viewBox="0 0 360 150" role="img" aria-label="Exception path decision tree"><title>Exception path decision tree</title><rect x="8" y="56" width="69" height="38" class="svg-fill"/><text x="42" y="72" text-anchor="middle">INCOMING</text><text x="42" y="86" text-anchor="middle">EVENT</text><path d="M77 75H103" class="svg-axis"/><path d="M124 54L145 75L124 96L103 75Z" fill="#151a20" stroke="#a7f3c1"/><text x="124" y="72" text-anchor="middle">VALID</text><text x="124" y="84" text-anchor="middle">DATA?</text><path d="M145 75H173V36H197M173 75V112H197" fill="none" stroke="#717b86"/><rect x="197" y="22" width="74" height="28" fill="#17231e" stroke="#a7f3c1"/><text x="234" y="40" text-anchor="middle">PROCESS</text><rect x="197" y="98" width="74" height="28" fill="#241f14" stroke="#f0d89c"/><text x="234" y="116" text-anchor="middle">REPAIR</text><path d="M271 36H292M271 112H292" class="svg-axis"/><rect x="292" y="22" width="59" height="28" class="svg-fill"/><text x="321" y="40" text-anchor="middle">DONE</text><rect x="292" y="98" width="59" height="28" class="svg-fill"/><text x="321" y="116" text-anchor="middle">REVIEW</text><text x="157" y="68">YES</text><text x="157" y="105">NO</text><text x="10" y="139">REJECTED EVENTS ARE VISIBLE AND REPLAYABLE</text></svg><figcaption><span>RECOVERY BRANCH / SAMPLE</span><span>NO DROPPED WORK</span></figcaption></figure>`,
  },
  {
    title: 'Retry and idempotency loop',
    desc: 'Bound retries while preventing duplicate side effects',
    kind: 'RELIABILITY',
    foot: ['RETRY BUDGET 03', 'DUPLICATES SUPPRESSED'],
    visual: `<figure class="visual-diagram" aria-label="Retry sequence with a stable idempotency key, bounded attempts, and a dead-letter route"><svg viewBox="0 0 360 150" role="img" aria-label="Retry and idempotency loop"><title>Retry and idempotency loop</title><rect x="13" y="47" width="75" height="40" class="svg-fill"/><text x="50" y="64" text-anchor="middle">REQUEST</text><text x="50" y="79" text-anchor="middle">KEY K-71</text><path d="M88 67H117" class="svg-axis"/><rect x="117" y="47" width="74" height="40" fill="#17231e" stroke="#a7f3c1"/><text x="154" y="64" text-anchor="middle">EXECUTE</text><text x="154" y="79" text-anchor="middle">ONCE</text><path d="M191 67H220" class="svg-axis"/><path d="M240 47L260 67L240 87L220 67Z" fill="#151a20" stroke="#f0d89c"/><text x="240" y="64" text-anchor="middle">ACK</text><text x="240" y="76" text-anchor="middle">OK?</text><path d="M260 67H287" class="svg-axis"/><rect x="287" y="48" width="62" height="38" class="svg-fill"/><text x="318" y="71" text-anchor="middle">COMMIT</text><path d="M240 87V130H153V87" fill="none" stroke="#f0d89c" stroke-dasharray="4 3"/><text x="210" y="119" text-anchor="middle">SAME KEY</text><text x="12" y="24">TRANSIENT ERROR → BACKOFF → RETRY ≤ 3</text><text x="350" y="142" text-anchor="end">EXHAUSTED → REVIEW</text></svg><figcaption><span>SAFE REPLAY / SAMPLE</span><span>SIDE EFFECT ONCE</span></figcaption></figure>`,
  },
  {
    title: 'Field mapping and transform',
    desc: 'Make source-to-target data changes inspectable',
    kind: 'DATA MAP',
    foot: ['MAPPINGS 08 / 08', 'NULLS REJECTED'],
    visual: `<figure class="visual-diagram" aria-label="Field mapping from a source payload through normalization into a CRM record"><svg viewBox="0 0 360 150" role="img" aria-label="Field mapping and transform"><title>Field mapping and transform</title><text x="12" y="25">SOURCE PAYLOAD</text><text x="142" y="25">NORMALIZE</text><text x="270" y="25">CRM TARGET</text><rect x="10" y="35" width="103" height="92" class="svg-fill"/><rect x="130" y="35" width="99" height="92" fill="#101317" stroke="#59636e"/><rect x="246" y="35" width="103" height="92" class="svg-fill"/><path d="M113 53H130M113 76H130M113 99H130M229 53H246M229 76H246M229 99H246" class="svg-grid"/><text x="20" y="54">full_name</text><text x="20" y="77">email</text><text x="20" y="100">created</text><text x="140" y="54">split → names</text><text x="140" y="77">trim / lowercase</text><text x="140" y="100">ISO-8601 UTC</text><text x="256" y="54">first / last</text><text x="256" y="77">email_address</text><text x="256" y="100">created_at</text><text x="180" y="143" text-anchor="middle">TYPE CHECK · REQUIRED FIELD CHECK · REJECT INVALID</text></svg><figcaption><span>TRANSFORMATION CONTRACT</span><span>NO HIDDEN COERCION</span></figcaption></figure>`,
  },
  {
    title: 'Workflow acceptance test matrix',
    desc: 'Exercise happy paths, boundary values, and recoverable failures',
    kind: 'TEST PLAN',
    foot: ['CASES 12 / 12 PASS', 'RELEASE GATE GREEN'],
    visual: `<figure class="visual-diagram" aria-label="Workflow test matrix covering valid data, boundary cases, service outages, and duplicate events"><svg viewBox="0 0 360 150" role="img" aria-label="Workflow acceptance test matrix"><title>Workflow acceptance test matrix</title><g class="svg-grid"><path d="M124 34H347M124 56H347M124 78H347M124 100H347M124 122H347M180 34V122M236 34V122M292 34V122"/></g><text x="124" y="25">VALID</text><text x="180" y="25">EDGE</text><text x="236" y="25">ERROR</text><text x="292" y="25">REPLAY</text><text x="8" y="50">REQUIRED FIELDS</text><text x="8" y="72">RATE LIMIT</text><text x="8" y="94">CRM TIMEOUT</text><text x="8" y="116">DUPLICATE ID</text><text x="152" y="50" class="svg-accent">✓</text><text x="208" y="50" class="svg-accent">✓</text><text x="264" y="50" class="svg-accent">✓</text><text x="320" y="50" class="svg-accent">✓</text><text x="152" y="72" class="svg-accent">✓</text><text x="208" y="72" class="svg-accent">✓</text><text x="264" y="72" class="svg-accent">✓</text><text x="320" y="72" class="svg-accent">✓</text><text x="152" y="94" class="svg-accent">✓</text><text x="208" y="94" class="svg-accent">✓</text><text x="264" y="94" class="svg-accent">✓</text><text x="320" y="94" class="svg-accent">✓</text><text x="152" y="116" class="svg-accent">✓</text><text x="208" y="116" class="svg-accent">✓</text><text x="264" y="116" class="svg-accent">✓</text><text x="320" y="116" class="svg-accent">✓</text></svg><figcaption><span>TEST MATRIX / EXAMPLE</span><span>ASSERTIONS BEFORE RELEASE</span></figcaption></figure>`,
  },
  {
    title: 'Execution trace timeline',
    desc: 'Inspect step duration, retries, and the final receipt',
    kind: 'RUN TRACE',
    foot: ['RUN run_2048 / COMPLETE', 'END-TO-END 1.42 S'],
    visual: `<figure class="visual-diagram" aria-label="Automation execution trace showing ordered actions, duration, and a retry span"><svg viewBox="0 0 360 150" role="img" aria-label="Execution trace timeline"><title>Execution trace timeline</title><g class="svg-grid"><path d="M102 30V122M158 30V122M214 30V122M270 30V122M326 30V122"/><path d="M101 47H345M101 70H345M101 93H345M101 116H345"/></g><text x="8" y="51">TRIGGER</text><text x="8" y="74">VALIDATE</text><text x="8" y="97">CRM WRITE</text><text x="8" y="120">RECEIPT</text><rect x="103" y="37" width="31" height="13" fill="#a7f3c1" opacity=".7"/><rect x="135" y="60" width="47" height="13" fill="#a7f3c1" opacity=".7"/><rect x="184" y="83" width="81" height="13" fill="#f0d89c" opacity=".8"/><rect x="267" y="106" width="24" height="13" fill="#a7f3c1" opacity=".7"/><path d="M185 103V100H223V103" fill="none" stroke="#f0d89c" stroke-dasharray="3 2"/><text x="102" y="138">0MS</text><text x="326" y="138" text-anchor="end">1.5S</text><text x="350" y="26" text-anchor="end">RETRY + 0.4S</text></svg><figcaption><span>TRACE ID / RUN_2048</span><span>STEP TIMINGS / SAMPLE</span></figcaption></figure>`,
  },
  {
    title: 'Operator recovery runbook',
    desc: 'Give people a clear route when an automated step cannot recover',
    kind: 'RUNBOOK',
    foot: ['ESCALATION OWNER SET', 'REPLAY AFTER REVIEW'],
    visual: `<figure class="visual-diagram" aria-label="Recovery runbook directing an operator from alert to diagnosis, safe correction, and replay"><svg viewBox="0 0 360 150" role="img" aria-label="Operator recovery runbook"><title>Operator recovery runbook</title><path d="M82 53H106M174 53H198M266 53H290" class="svg-grid"/><rect x="8" y="34" width="74" height="38" class="svg-fill"/><rect x="106" y="34" width="68" height="38" fill="#241f14" stroke="#f0d89c"/><rect x="198" y="34" width="68" height="38" class="svg-fill"/><rect x="290" y="34" width="62" height="38" fill="#17231e" stroke="#a7f3c1"/><text x="45" y="57" text-anchor="middle">ALERT</text><text x="140" y="50" text-anchor="middle">INSPECT</text><text x="140" y="64" text-anchor="middle">RUN LOG</text><text x="232" y="50" text-anchor="middle">CORRECT</text><text x="232" y="64" text-anchor="middle">DATA / AUTH</text><text x="321" y="57" text-anchor="middle">REPLAY</text><circle cx="94" cy="53" r="3" class="svg-warn"/><circle cx="186" cy="53" r="3" class="svg-accent"/><circle cx="278" cy="53" r="3" class="svg-accent"/><path d="M232 74V101H140V74" fill="none" stroke="#717b86" stroke-dasharray="4 3"/><text x="186" y="117" text-anchor="middle">IF UNRESOLVED → ESCALATE TO NAMED OWNER</text><text x="186" y="137" text-anchor="middle">PRESERVE INPUT · RECORD CHANGE · VERIFY RECEIPT</text></svg><figcaption><span>OPERATIONS GUIDE / HUMAN CONTROL</span><span>RECOVERY IS DOCUMENTED</span></figcaption></figure>`,
  },
  {
    title: 'Automation operations control',
    desc: 'Track workflow health, stalled work, and review ownership',
    kind: 'OPERATIONS',
    foot: ['REVIEW WINDOW 15 MIN', 'OWNER: AUTOMATION OPS'],
    visual: `<figure class="visual-diagram" aria-label="Automation operations panel showing run health, queue state, exceptions, and an assigned owner"><svg viewBox="0 0 360 150" role="img" aria-label="Automation operations control panel"><title>Automation operations control</title><rect x="8" y="22" width="100" height="47" class="svg-fill"/><rect x="130" y="22" width="100" height="47" class="svg-fill"/><rect x="252" y="22" width="100" height="47" class="svg-fill"/><text x="20" y="40">RUNS / 24H</text><text x="20" y="59" fill="#a7f3c1">148 / NORMAL</text><text x="142" y="40">PENDING</text><text x="142" y="59" fill="#f0d89c">06 / QUEUED</text><text x="264" y="40">EXCEPTIONS</text><text x="264" y="59" fill="#f0a7a7">02 / REVIEW</text><path d="M8 82H352M8 113H352" class="svg-grid"/><text x="10" y="101">LAST CHECK / 14:32 UTC</text><text x="350" y="101" text-anchor="end">SOURCES / ONLINE</text><text x="10" y="132">QUEUE OWNER: OPS / ROTATION A</text><text x="350" y="132" text-anchor="end">RUNBOOK REV 03</text></svg><figcaption><span>POST-LAUNCH HANDOVER</span><span>ALERTS HAVE OWNERS</span></figcaption></figure>`,
  },

  {
    title: 'Digital asset architecture map',
    desc: 'Trace the delivered interface across its core runtime boundaries',
    kind: 'ARCHITECTURE',
    foot: ['LAYERS 04 / 04 MAPPED', 'BOUNDARIES EXPLICIT'],
    visual: `<figure class="visual-diagram" aria-label="Digital asset architecture linking the user interface, application API, data store, and external services"><svg viewBox="0 0 360 150" role="img" aria-label="Digital asset architecture map"><title>Digital asset architecture map</title><rect x="8" y="39" width="76" height="50" class="svg-fill"/><rect x="102" y="39" width="76" height="50" fill="#17231e" stroke="#a7f3c1"/><rect x="196" y="39" width="68" height="50" class="svg-fill"/><rect x="282" y="39" width="70" height="50" class="svg-fill"/><path d="M84 64H102M178 64H196M264 64H282" class="svg-axis"/><text x="46" y="59" text-anchor="middle">INTERFACE</text><text x="46" y="76" text-anchor="middle">WEB / APP</text><text x="140" y="59" text-anchor="middle">SERVICE</text><text x="140" y="76" text-anchor="middle">API / RULES</text><text x="230" y="59" text-anchor="middle">DATA</text><text x="230" y="76" text-anchor="middle">STORE</text><text x="317" y="59" text-anchor="middle">EXTERNAL</text><text x="317" y="76" text-anchor="middle">VENDOR API</text><text x="10" y="116">AUTHN · VALIDATION · LOGGING</text><text x="350" y="116" text-anchor="end">FAILURE BOUNDARIES</text><text x="180" y="138" text-anchor="middle">IMPLEMENTED DIGITAL ASSET / SAMPLE</text></svg><figcaption><span>RUNTIME VIEW</span><span>NO IMPLIED VENDOR CHOICE</span></figcaption></figure>`,
  },
  {
    title: 'Product information architecture',
    desc: 'Organize screens and routes around the user’s primary tasks',
    kind: 'SITE MAP',
    foot: ['ROUTES 08 / 08 MAPPED', 'PRIMARY TASKS FIRST'],
    visual: `<figure class="visual-diagram" aria-label="Information architecture with a home route branching to dashboard, records, settings, and support"><svg viewBox="0 0 360 150" role="img" aria-label="Product information architecture"><title>Product information architecture</title><rect x="142" y="18" width="76" height="27" fill="#17231e" stroke="#a7f3c1"/><text x="180" y="36" text-anchor="middle">HOME / APP</text><path d="M180 45V64M48 64H312M48 64V79M136 64V79M224 64V79M312 64V79" class="svg-grid"/><rect x="12" y="79" width="72" height="31" class="svg-fill"/><rect x="100" y="79" width="72" height="31" class="svg-fill"/><rect x="188" y="79" width="72" height="31" class="svg-fill"/><rect x="276" y="79" width="72" height="31" class="svg-fill"/><text x="48" y="99" text-anchor="middle">DASHBOARD</text><text x="136" y="99" text-anchor="middle">RECORDS</text><text x="224" y="99" text-anchor="middle">SETTINGS</text><text x="312" y="99" text-anchor="middle">SUPPORT</text><text x="48" y="126" text-anchor="middle">/overview</text><text x="136" y="126" text-anchor="middle">/items/:id</text><text x="224" y="126" text-anchor="middle">/profile</text><text x="312" y="126" text-anchor="middle">/help</text></svg><figcaption><span>ROUTE STRUCTURE / EXAMPLE</span><span>DIRECT PATHS INCLUDED</span></figcaption></figure>`,
  },
  {
    title: 'Integration boundary map',
    desc: 'Identify data exchange points, owners, and failure surfaces',
    kind: 'INTEGRATION',
    foot: ['CONTRACTS 03 / 03', 'DEPENDENCIES NAMED'],
    visual: `<figure class="visual-diagram" aria-label="Integration map showing a browser client, service API, identity provider, and external data source"><svg viewBox="0 0 360 150" role="img" aria-label="Integration boundary map"><title>Integration boundary map</title><rect x="10" y="48" width="78" height="44" class="svg-fill"/><rect x="138" y="48" width="84" height="44" fill="#17231e" stroke="#a7f3c1"/><rect x="272" y="18" width="78" height="42" class="svg-fill"/><rect x="272" y="89" width="78" height="42" class="svg-fill"/><text x="49" y="66" text-anchor="middle">CLIENT</text><text x="49" y="82" text-anchor="middle">SESSION</text><text x="180" y="66" text-anchor="middle">SERVICE API</text><text x="180" y="82" text-anchor="middle">VALIDATE</text><text x="311" y="36" text-anchor="middle">IDENTITY</text><text x="311" y="51" text-anchor="middle">TOKEN</text><text x="311" y="107" text-anchor="middle">DATA API</text><text x="311" y="122" text-anchor="middle">SCHEMA</text><path d="M88 70H138M222 59H248V39H272M222 81H248V110H272" fill="none" stroke="#717b86"/><circle cx="112" cy="70" r="3" class="svg-accent"/><circle cx="248" cy="59" r="3" class="svg-warn"/><circle cx="248" cy="94" r="3" class="svg-accent"/><text x="10" y="116">TRUSTED INPUT</text><text x="350" y="145" text-anchor="end">OWNER + TIMEOUT PER LINK</text></svg><figcaption><span>INTEGRATION CONTRACTS</span><span>ACCESS AND DATA SEPARATED</span></figcaption></figure>`,
  },
  {
    title: 'Reusable interface system',
    desc: 'Connect design tokens and primitives to consistent product screens',
    kind: 'COMPONENTS',
    foot: ['PRIMITIVES 10 / 10', 'REUSE BEFORE DUPLICATION'],
    visual: `<figure class="visual-diagram" aria-label="Design system flow from color and type tokens to primitives, components, and screens"><svg viewBox="0 0 360 150" role="img" aria-label="Reusable interface system"><title>Reusable interface system</title><g class="svg-grid"><path d="M83 69H107M179 69H203M275 69H299"/></g><rect x="8" y="42" width="75" height="54" class="svg-fill"/><rect x="107" y="42" width="72" height="54" class="svg-fill"/><rect x="203" y="42" width="72" height="54" fill="#17231e" stroke="#a7f3c1"/><rect x="299" y="42" width="53" height="54" class="svg-fill"/><text x="45" y="61" text-anchor="middle">TOKENS</text><text x="45" y="78" text-anchor="middle">TYPE / SPACE</text><text x="143" y="61" text-anchor="middle">PRIMITIVES</text><text x="143" y="78" text-anchor="middle">INPUT / BUTTON</text><text x="239" y="61" text-anchor="middle">PATTERNS</text><text x="239" y="78" text-anchor="middle">FORM / TABLE</text><text x="325" y="61" text-anchor="middle">SCREENS</text><text x="325" y="78" text-anchor="middle">TASKS</text><text x="45" y="119" text-anchor="middle">SOURCE</text><text x="143" y="119" text-anchor="middle">BASE</text><text x="239" y="119" text-anchor="middle">COMPOSE</text><text x="325" y="119" text-anchor="middle">DELIVER</text></svg><figcaption><span>REUSABLE UI FOUNDATION</span><span>CONSISTENT STATES</span></figcaption></figure>`,
  },
  {
    title: 'Environment topology',
    desc: 'Separate build, preview, and live boundaries for safer changes',
    kind: 'ENVIRONMENTS',
    foot: ['ENVIRONMENTS 03', 'SECRETS SCOPED'],
    visual: `<figure class="visual-diagram" aria-label="Three isolated runtime environments connected by a controlled promotion path"><svg viewBox="0 0 360 150" role="img" aria-label="Environment topology"><title>Environment topology</title><rect x="12" y="34" width="94" height="75" class="svg-fill"/><rect x="133" y="34" width="94" height="75" fill="#141a1f" stroke="#717b86"/><rect x="254" y="34" width="94" height="75" fill="#17231e" stroke="#a7f3c1"/><text x="59" y="53" text-anchor="middle">LOCAL</text><text x="59" y="73" text-anchor="middle">MOCK DATA</text><text x="59" y="93" text-anchor="middle">DEV SECRETS</text><text x="180" y="53" text-anchor="middle">PREVIEW</text><text x="180" y="73" text-anchor="middle">TEST DATA</text><text x="180" y="93" text-anchor="middle">STAGE SECRETS</text><text x="301" y="53" text-anchor="middle">LIVE</text><text x="301" y="73" text-anchor="middle">REAL USERS</text><text x="301" y="93" text-anchor="middle">PROD SECRETS</text><path d="M106 71H133M227 71H254" class="svg-axis"/><circle cx="119" cy="71" r="3" class="svg-accent"/><circle cx="240" cy="71" r="3" class="svg-accent"/><text x="119" y="128" text-anchor="middle">REVIEW</text><text x="240" y="128" text-anchor="middle">APPROVE</text></svg><figcaption><span>PROMOTION PATH / EXAMPLE</span><span>NO SECRET SHARING</span></figcaption></figure>`,
  },
  {
    title: 'Build and release pipeline',
    desc: 'Move source through automated checks to a recoverable release',
    kind: 'DELIVERY',
    foot: ['GATES 04 / 04 GREEN', 'ROLLBACK DEFINED'],
    visual: `<figure class="visual-diagram" aria-label="Release pipeline from source control through build, automated checks, staged release, and rollback-ready deployment"><svg viewBox="0 0 360 150" role="img" aria-label="Build and release pipeline"><title>Build and release pipeline</title><path d="M70 66H92M153 66H175M236 66H258" class="svg-grid"/><rect x="8" y="45" width="62" height="42" class="svg-fill"/><rect x="92" y="45" width="61" height="42" class="svg-fill"/><rect x="175" y="45" width="61" height="42" fill="#17231e" stroke="#a7f3c1"/><rect x="258" y="45" width="93" height="42" class="svg-fill"/><text x="39" y="70" text-anchor="middle">SOURCE</text><text x="122" y="70" text-anchor="middle">BUILD</text><text x="205" y="70" text-anchor="middle">VERIFY</text><text x="304" y="64" text-anchor="middle">DEPLOY</text><text x="304" y="79" text-anchor="middle">ROLLBACK</text><circle cx="81" cy="66" r="3" class="svg-accent"/><circle cx="164" cy="66" r="3" class="svg-accent"/><circle cx="247" cy="66" r="3" class="svg-accent"/><text x="10" y="30">COMMIT</text><text x="122" y="111" text-anchor="middle">REPRODUCIBLE ARTIFACT</text><text x="205" y="130" text-anchor="middle">TEST · SECURITY · ACCESSIBILITY</text><text x="350" y="111" text-anchor="end">RELEASE RECEIPT</text></svg><figcaption><span>CONTROLLED RELEASE / SAMPLE</span><span>ROLL FORWARD OR BACK</span></figcaption></figure>`,
  },
  {
    title: 'Digital asset validation matrix',
    desc: 'Validate function, access, performance, and rendering before handoff',
    kind: 'VALIDATION',
    foot: ['CHECKS 16 / 16 PASS', 'EVIDENCE ATTACHED'],
    visual: `<figure class="visual-diagram" aria-label="Validation coverage matrix across functional, access, performance, and browser checks"><svg viewBox="0 0 360 150" role="img" aria-label="Digital asset validation matrix"><title>Digital asset validation matrix</title><g class="svg-grid"><path d="M124 34H347M124 56H347M124 78H347M124 100H347M124 122H347M180 34V122M236 34V122M292 34V122"/></g><text x="152" y="25" text-anchor="middle">FUNC</text><text x="208" y="25" text-anchor="middle">ACCESS</text><text x="264" y="25" text-anchor="middle">SPEED</text><text x="320" y="25" text-anchor="middle">BROWSER</text><text x="8" y="50">CORE TASK</text><text x="8" y="72">KEYBOARD</text><text x="8" y="94">LOAD STATE</text><text x="8" y="116">RESPONSIVE</text><text x="152" y="50" class="svg-accent">✓</text><text x="208" y="50" class="svg-accent">✓</text><text x="264" y="50" class="svg-accent">✓</text><text x="320" y="50" class="svg-accent">✓</text><text x="152" y="72" class="svg-accent">✓</text><text x="208" y="72" class="svg-accent">✓</text><text x="264" y="72" class="svg-muted">—</text><text x="320" y="72" class="svg-accent">✓</text><text x="152" y="94" class="svg-accent">✓</text><text x="208" y="94" class="svg-muted">—</text><text x="264" y="94" class="svg-accent">✓</text><text x="320" y="94" class="svg-accent">✓</text><text x="152" y="116" class="svg-accent">✓</text><text x="208" y="116" class="svg-accent">✓</text><text x="264" y="116" class="svg-accent">✓</text><text x="320" y="116" class="svg-accent">✓</text></svg><figcaption><span>VALIDATION RECORD / EXAMPLE</span><span>UNSUPPORTED CHECKS MARKED</span></figcaption></figure>`,
  },
  {
    title: 'Deployment readiness board',
    desc: 'Review service, access, backup, and recovery gates before launch',
    kind: 'RELEASE GATE',
    foot: ['READY ITEMS 05 / 05', 'OWNER SIGN-OFF'],
    visual: `<figure class="visual-diagram" aria-label="Deployment readiness board with owners and statuses for service health, access, backup, recovery, and domain"><svg viewBox="0 0 360 150" role="img" aria-label="Deployment readiness board"><title>Deployment readiness board</title><g class="svg-grid"><path d="M8 37H352M8 58H352M8 79H352M8 100H352M8 121H352"/></g><text x="10" y="31">GATE</text><text x="178" y="31">OWNER</text><text x="350" y="31" text-anchor="end">STATUS</text><text x="10" y="52">HEALTH CHECK</text><text x="178" y="52">ENGINEERING</text><text x="350" y="52" text-anchor="end" fill="#a7f3c1">READY</text><text x="10" y="73">ACCESS REVIEW</text><text x="178" y="73">SECURITY</text><text x="350" y="73" text-anchor="end" fill="#a7f3c1">READY</text><text x="10" y="94">BACKUP / RESTORE</text><text x="178" y="94">OPERATIONS</text><text x="350" y="94" text-anchor="end" fill="#f0d89c">VERIFY</text><text x="10" y="115">RECOVERY PATH</text><text x="178" y="115">DELIVERY OWNER</text><text x="350" y="115" text-anchor="end" fill="#a7f3c1">READY</text><text x="10" y="139">RELEASE WAITS FOR EVERY REQUIRED CHECK</text></svg><figcaption><span>GO-LIVE CONTROL / EXAMPLE</span><span>NO ASSUMED APPROVAL</span></figcaption></figure>`,
  },
  {
    title: 'Digital asset handoff dossier',
    desc: 'Package source, environment notes, access, and operating guidance',
    kind: 'HANDOFF',
    foot: ['SECTIONS 06 / 06', 'CLIENT OWNER ASSIGNED'],
    visual: `<figure class="visual-diagram" aria-label="Handoff dossier containing source, architecture, deployment, access, recovery, and support notes"><svg viewBox="0 0 360 150" role="img" aria-label="Digital asset handoff dossier"><title>Digital asset handoff dossier</title><path d="M58 22H274L302 50V127H58Z" fill="#101317" stroke="#59636e"/><path d="M274 22V50H302" class="svg-line"/><path d="M46 30H262L290 58V135H46Z" fill="#151a20" stroke="#a7f3c1"/><path d="M262 30V58H290" fill="none" stroke="#a7f3c1"/><text x="64" y="51" fill="#a7f3c1">DIGITAL ASSET / HANDOFF</text><path d="M64 60H270M64 65H270M64 86H270M64 107H270" class="svg-grid"/><text x="66" y="80">SOURCE · ARCH · ENV</text><text x="66" y="101">DEPLOYMENT · ACCESS · RECOVERY</text><text x="66" y="122">OWNER · SUPPORT WINDOW · CHANGE LOG</text><text x="320" y="81" text-anchor="middle">REV</text><text x="320" y="98" text-anchor="middle">03</text></svg><figcaption><span>CLIENT DELIVERY PACKAGE</span><span>ACCESS AND OWNERSHIP RECORDED</span></figcaption></figure>`,
  },
  {
    title: 'Asset ownership and lifecycle',
    desc: 'Make maintenance boundaries and future change paths explicit',
    kind: 'LIFECYCLE',
    foot: ['OWNER + REVIEW DATE SET', 'SUPPORT SCOPE DEFINED'],
    visual: `<figure class="visual-diagram" aria-label="Digital asset lifecycle from release to monitor, review, maintain, and planned change"><svg viewBox="0 0 360 150" role="img" aria-label="Asset ownership and lifecycle"><title>Asset ownership and lifecycle</title><path d="M98 43H163M224 60V93M163 111H98M66 93V60" fill="none" stroke="#717b86"/><rect x="16" y="27" width="82" height="32" fill="#17231e" stroke="#a7f3c1"/><rect x="163" y="27" width="82" height="32" class="svg-fill"/><rect x="163" y="93" width="82" class="svg-fill"/><rect x="16" y="93" width="82" class="svg-fill"/><text x="57" y="48" text-anchor="middle">RELEASE</text><text x="204" y="48" text-anchor="middle">MONITOR</text><text x="204" y="114" text-anchor="middle">REVIEW</text><text x="57" y="114" text-anchor="middle">MAINTAIN</text><circle cx="130" cy="43" r="3" class="svg-accent"/><circle cx="224" cy="77" r="3" class="svg-accent"/><circle cx="130" cy="111" r="3" class="svg-accent"/><circle cx="66" cy="77" r="3" class="svg-accent"/><text x="130" y="76" text-anchor="middle">NAMED OWNER</text><text x="130" y="91" text-anchor="middle">CHANGE LOG</text><text x="180" y="137" text-anchor="middle">SCOPE · REVIEW CADENCE · ESCALATION ROUTE</text></svg><figcaption><span>POST-LAUNCH RESPONSIBILITY</span><span>NO OWNERLESS SYSTEMS</span></figcaption></figure>`,
  },

  {
    title: 'AI task-fit decision gate',
    desc: 'Route predictable work to simpler logic and reserve AI for variable language',
    kind: 'TASK FIT',
    foot: ['AI PATH HAS JUSTIFICATION', 'SIMPLER RULES CHECKED'],
    visual: `<figure class="visual-diagram" aria-label="Decision gate routes deterministic tasks to rules and only variable-language tasks that need interpretation toward an AI evaluation path"><svg viewBox="0 0 360 150" role="img" aria-label="AI task-fit decision gate"><title>AI task-fit decision gate</title><rect x="8" y="52" width="80" height="42" class="svg-fill"/><text x="48" y="69" text-anchor="middle">TASK</text><text x="48" y="84" text-anchor="middle">ANALYZE</text><path d="M88 73H117" class="svg-axis"/><path d="M139 52L160 73L139 94L118 73Z" fill="#151a20" stroke="#f0d89c"/><text x="139" y="70" text-anchor="middle">TEXT</text><text x="139" y="83" text-anchor="middle">VARIES?</text><path d="M160 73H185V38H208M185 73V108H208" fill="none" stroke="#717b86"/><text x="170" y="54">NO</text><text x="170" y="101">YES</text><rect x="208" y="23" width="68" height="30" class="svg-fill"/><text x="242" y="43" text-anchor="middle">RULES</text><rect x="208" y="93" width="68" height="30" fill="#17231e" stroke="#a7f3c1"/><text x="242" y="113" text-anchor="middle">EVALUATE AI</text><path d="M276 38H296M276 108H296" class="svg-axis"/><rect x="296" y="23" width="57" height="30" class="svg-fill"/><text x="324" y="43" text-anchor="middle">SHIP</text><rect x="296" y="93" width="57" height="30" class="svg-fill"/><text x="324" y="106" text-anchor="middle">BOUNDED</text><text x="324" y="118" text-anchor="middle">PILOT</text><text x="10" y="142">START WITH THE LEAST COMPLEX ADEQUATE METHOD</text></svg><figcaption><span>AI FIT / FIRST GATE</span><span>NO AI BY DEFAULT</span></figcaption></figure>`,
  },
  {
    title: 'Bounded AI system boundary',
    desc: 'Separate untrusted input, model reasoning, validation, and approved actions',
    kind: 'CONTROL BOUNDARY',
    foot: ['TOOL SCOPE NAMED', 'VALIDATION BEFORE ACTION'],
    visual: `<figure class="visual-diagram" aria-label="AI system boundary with untrusted input, scoped context, model, output validation, and permissioned action"><svg viewBox="0 0 360 150" role="img" aria-label="Bounded AI system boundary"><title>Bounded AI system boundary</title><rect x="7" y="48" width="57" height="42" class="svg-fill"/><rect x="78" y="48" width="62" height="42" class="svg-fill"/><rect x="154" y="48" width="54" height="42" fill="#17231e" stroke="#a7f3c1"/><rect x="222" y="48" width="64" height="42" class="svg-fill"/><rect x="300" y="48" width="53" height="42" class="svg-fill"/><path d="M64 69H78M140 69H154M208 69H222M286 69H300" class="svg-grid"/><text x="35" y="65" text-anchor="middle">INPUT</text><text x="35" y="80" text-anchor="middle">UNTRUSTED</text><text x="109" y="65" text-anchor="middle">CONTEXT</text><text x="109" y="80" text-anchor="middle">FILTERED</text><text x="181" y="73" text-anchor="middle">MODEL</text><text x="254" y="65" text-anchor="middle">VALIDATE</text><text x="254" y="80" text-anchor="middle">POLICY</text><text x="326" y="65" text-anchor="middle">ACTION</text><text x="326" y="80" text-anchor="middle">ALLOWLIST</text><path d="M78 38V30H286V38" fill="none" stroke="#f0d89c" stroke-dasharray="4 3"/><text x="182" y="24" text-anchor="middle">NO DIRECT MODEL-TO-TOOL PATH</text><text x="12" y="117">LOG · MINIMIZE DATA · APPROVE HIGH-IMPACT ACTIONS</text></svg><figcaption><span>TRUST BOUNDARY / EXAMPLE</span><span>OUTPUTS ARE NOT AUTHORITY</span></figcaption></figure>`,
  },
  {
    title: 'Grounded retrieval evidence path',
    desc: 'Connect each generated claim to approved source material',
    kind: 'RETRIEVAL',
    foot: ['SOURCE LINKS REQUIRED', 'UNSUPPORTED CLAIMS FLAGGED'],
    visual: `<figure class="visual-diagram" aria-label="Retrieval flow from approved documents through search and context selection to a cited answer and grounding check"><svg viewBox="0 0 360 150" role="img" aria-label="Grounded retrieval evidence path"><title>Grounded retrieval evidence path</title><rect x="8" y="36" width="68" height="38" class="svg-fill"/><rect x="104" y="36" width="68" height="38" class="svg-fill"/><rect x="200" y="36" width="68" height="38" fill="#17231e" stroke="#a7f3c1"/><rect x="296" y="36" width="56" height="38" class="svg-fill"/><path d="M76 55H104M172 55H200M268 55H296" class="svg-axis"/><text x="42" y="52" text-anchor="middle">APPROVED</text><text x="42" y="66" text-anchor="middle">SOURCES</text><text x="138" y="52" text-anchor="middle">RETRIEVE</text><text x="138" y="66" text-anchor="middle">TOP-K</text><text x="234" y="52" text-anchor="middle">ANSWER</text><text x="234" y="66" text-anchor="middle">WITH CITATIONS</text><text x="324" y="52" text-anchor="middle">CHECK</text><text x="324" y="66" text-anchor="middle">SUPPORT</text><path d="M42 74V102H324V74" fill="none" stroke="#717b86" stroke-dasharray="4 3"/><text x="184" y="119" text-anchor="middle">CLAIM → SOURCE SPAN → SUPPORT STATUS</text><text x="10" y="139">NO MATCH: ABSTAIN OR ROUTE TO REVIEW</text></svg><figcaption><span>KNOWLEDGE GROUNDING</span><span>PROVENANCE VISIBLE</span></figcaption></figure>`,
  },
  {
    title: 'Evaluation dataset coverage map',
    desc: 'Measure behavior across representative and difficult cases',
    kind: 'EVALUATION',
    foot: ['CASES 120 / 120 TAGGED', 'EDGE CASES INCLUDED'],
    visual: `<figure class="visual-diagram" aria-label="Evaluation set coverage grid across routine, ambiguous, sensitive, and adversarial input categories"><svg viewBox="0 0 360 150" role="img" aria-label="Evaluation dataset coverage map"><title>Evaluation dataset coverage map</title><g class="svg-grid"><path d="M101 34H350M101 56H350M101 78H350M101 100H350M101 122H350M163 34V122M225 34V122M287 34V122"/></g><text x="132" y="25" text-anchor="middle">TASK</text><text x="194" y="25" text-anchor="middle">AMBIG</text><text x="256" y="25" text-anchor="middle">SENS.</text><text x="318" y="25" text-anchor="middle">ATTACK</text><text x="8" y="50">INTENT</text><text x="8" y="72">MISSING DATA</text><text x="8" y="94">POLICY EDGE</text><text x="8" y="116">PROMPT ATTACK</text><rect x="112" y="39" width="40" height="12" fill="#a7f3c1" opacity=".65"/><rect x="174" y="61" width="40" height="12" fill="#f0d89c" opacity=".7"/><rect x="236" y="83" width="40" height="12" fill="#f0d89c" opacity=".7"/><rect x="298" y="105" width="40" height="12" fill="#f0a7a7" opacity=".8"/><text x="10" y="141">TAG BY TASK, RISK, LANGUAGE, AND EXPECTED HANDLING</text></svg><figcaption><span>TEST SET / EXAMPLE</span><span>GAPS STAY VISIBLE</span></figcaption></figure>`,
  },
  {
    title: 'AI quality threshold scorecard',
    desc: 'Gate release on defined quality and operational limits',
    kind: 'QUALITY GATE',
    foot: ['THRESHOLDS SET BEFORE RUN', 'FAILURES BLOCK RELEASE'],
    visual: `<figure class="visual-diagram" aria-label="Scorecard comparing measured quality, grounding, latency, and cost with pre-set acceptance thresholds"><svg viewBox="0 0 360 150" role="img" aria-label="AI quality threshold scorecard"><title>AI quality threshold scorecard</title><g class="svg-grid"><path d="M115 30H350M115 53H350M115 76H350M115 99H350M115 122H350"/><path d="M220 30V122M285 30V122"/></g><text x="8" y="47">TASK QUALITY</text><text x="8" y="70">GROUNDING</text><text x="8" y="93">LATENCY P95</text><text x="8" y="116">COST / RUN</text><text x="220" y="23" text-anchor="middle">LIMIT</text><text x="285" y="23" text-anchor="middle">RESULT</text><rect x="118" y="36" width="111" height="11" fill="#a7f3c1" opacity=".6"/><rect x="118" y="59" width="111" height="11" fill="#a7f3c1" opacity=".6"/><rect x="230" y="82" width="55" height="11" fill="#f0d89c" opacity=".7"/><rect x="230" y="105" width="55" height="11" fill="#a7f3c1" opacity=".7"/><path d="M229 31V122" stroke="#a7f3c1" stroke-dasharray="3 3"/><text x="115" y="141">SET CLIENT LIMITS BEFORE EVALUATION</text></svg><figcaption><span>ACCEPTANCE THRESHOLDS</span><span>NO SINGLE SCORE HIDES FAILURE</span></figcaption></figure>`,
  },
  {
    title: 'Prompt and model change diff',
    desc: 'Review versioned behavior changes against the same evaluation set',
    kind: 'CHANGE CONTROL',
    foot: ['CHANGESET v12 → v13', 'RE-EVALUATION REQUIRED'],
    visual: `<figure class="visual-diagram" aria-label="Prompt and model version change reviewed with a fixed evaluation set before promotion"><svg viewBox="0 0 360 150" role="img" aria-label="Prompt and model change diff"><title>Prompt and model change diff</title><rect x="10" y="31" width="101" height="76" class="svg-fill"/><rect x="132" y="31" width="101" height="76" class="svg-fill"/><rect x="254" y="31" width="98" height="76" fill="#17231e" stroke="#a7f3c1"/><text x="60" y="50" text-anchor="middle">CURRENT</text><text x="60" y="70" text-anchor="middle">PROMPT v12</text><text x="60" y="88" text-anchor="middle">MODEL A</text><text x="182" y="50" text-anchor="middle">CANDIDATE</text><text x="182" y="70" text-anchor="middle">PROMPT v13</text><text x="182" y="88" text-anchor="middle">MODEL B</text><text x="303" y="50" text-anchor="middle">COMPARE</text><text x="303" y="70" text-anchor="middle">SAME TESTS</text><text x="303" y="88" text-anchor="middle">DIFF + GATE</text><path d="M111 69H132M233 69H254" class="svg-axis"/><text x="10" y="128">RECORD OWNER · CHANGE REASON · EVAL RESULT · APPROVER</text><text x="350" y="145" text-anchor="end">PROMOTE ONLY AFTER REVIEW</text></svg><figcaption><span>VERSIONED CHANGE / SAMPLE</span><span>REPRODUCIBLE COMPARISON</span></figcaption></figure>`,
  },
  {
    title: 'Tool authority permission map',
    desc: 'Limit model actions to specific tools, scopes, and approvers',
    kind: 'PERMISSIONS',
    foot: ['WRITE ACTIONS ALLOWLISTED', 'APPROVAL OWNER NAMED'],
    visual: `<figure class="visual-diagram" aria-label="Tool authority tiers distinguish read-only tools, bounded writes, and actions requiring human approval"><svg viewBox="0 0 360 150" role="img" aria-label="Tool authority permission map"><title>Tool authority permission map</title><rect x="8" y="39" width="101" height="63" class="svg-fill"/><rect x="130" y="39" width="101" height="63" fill="#17231e" stroke="#a7f3c1"/><rect x="252" y="39" width="100" height="63" fill="#241f14" stroke="#f0d89c"/><text x="58" y="59" text-anchor="middle">READ ONLY</text><text x="58" y="77" text-anchor="middle">SEARCH / FETCH</text><text x="58" y="92" text-anchor="middle">DEFAULT</text><text x="180" y="59" text-anchor="middle">BOUNDED WRITE</text><text x="180" y="77" text-anchor="middle">CREATE DRAFT</text><text x="180" y="92" text-anchor="middle">ALLOWLIST</text><text x="302" y="59" text-anchor="middle">HIGH IMPACT</text><text x="302" y="77" text-anchor="middle">SEND / DELETE</text><text x="302" y="92" text-anchor="middle">HUMAN APPROVAL</text><text x="10" y="126">SCOPE · RATE LIMIT · AUDIT LOG · REVOCATION PATH</text><text x="350" y="145" text-anchor="end">MODEL OUTPUT CANNOT GRANT ITS OWN ACCESS</text></svg><figcaption><span>LEAST AUTHORITY / EXAMPLE</span><span>APPROVAL IS EXPLICIT</span></figcaption></figure>`,
  },
  {
    title: 'Human review and escalation',
    desc: 'Route uncertain or sensitive outputs to a named reviewer',
    kind: 'HUMAN REVIEW',
    foot: ['QUEUE OWNER ASSIGNED', 'REJECT / EDIT / APPROVE'],
    visual: `<figure class="visual-diagram" aria-label="Human review path branches from confidence and policy checks to approve, edit, reject, or escalation outcomes"><svg viewBox="0 0 360 150" role="img" aria-label="Human review and escalation"><title>Human review and escalation</title><rect x="9" y="53" width="74" height="42" class="svg-fill"/><text x="46" y="78" text-anchor="middle">OUTPUT</text><path d="M83 74H111" class="svg-axis"/><path d="M133 53L154 74L133 95L112 74Z" fill="#151a20" stroke="#f0d89c"/><text x="133" y="71" text-anchor="middle">SAFE</text><text x="133" y="84" text-anchor="middle">ENOUGH?</text><path d="M154 74H174V40H196M174 74V109H196" fill="none" stroke="#717b86"/><rect x="196" y="26" width="72" height="28" fill="#17231e" stroke="#a7f3c1"/><text x="232" y="45" text-anchor="middle">AUTO PASS</text><rect x="196" y="95" width="72" height="28" fill="#241f14" stroke="#f0d89c"/><text x="232" y="113" text-anchor="middle">REVIEW</text><path d="M268 109H291" class="svg-axis"/><rect x="291" y="95" width="61" height="28" class="svg-fill"/><text x="321" y="113" text-anchor="middle">DECIDE</text><text x="159" y="59">YES</text><text x="159" y="104">NO</text><text x="10" y="139">EDIT · APPROVE · REJECT · ESCALATE — DECISION LOGGED</text></svg><figcaption><span>HUMAN OVERSIGHT / ROUTING</span><span>UNCERTAINTY HAS A PATH</span></figcaption></figure>`,
  },
  {
    title: 'AI run trace and provenance',
    desc: 'Record model, prompt, sources, tools, and outcome for each run',
    kind: 'TRACE / AUDIT',
    foot: ['TRACE ai_4F82 / LINKED', 'SOURCE + VERSION RECORDED'],
    visual: `<figure class="visual-diagram" aria-label="AI run provenance chain records request, prompt and model version, retrieved sources, tool calls, and outcome"><svg viewBox="0 0 360 150" role="img" aria-label="AI run trace and provenance"><title>AI run trace and provenance</title><path d="M72 67H94M158 67H180M244 67H266" class="svg-grid"/><rect x="8" y="46" width="64" height="42" class="svg-fill"/><rect x="94" y="46" width="64" height="42" class="svg-fill"/><rect x="180" y="46" width="64" height="42" fill="#17231e" stroke="#a7f3c1"/><rect x="266" y="46" width="86" height="42" class="svg-fill"/><text x="40" y="64" text-anchor="middle">REQUEST</text><text x="40" y="79" text-anchor="middle">HASH</text><text x="126" y="64" text-anchor="middle">PROMPT</text><text x="126" y="79" text-anchor="middle">MODEL ID</text><text x="212" y="64" text-anchor="middle">SOURCES</text><text x="212" y="79" text-anchor="middle">DOC IDS</text><text x="309" y="64" text-anchor="middle">TOOLS / RESULT</text><text x="309" y="79" text-anchor="middle">STATUS</text><circle cx="83" cy="67" r="3" class="svg-accent"/><circle cx="169" cy="67" r="3" class="svg-accent"/><circle cx="255" cy="67" r="3" class="svg-accent"/><path d="M40 99V116H309V99" fill="none" stroke="#717b86" stroke-dasharray="4 3"/><text x="174" y="137" text-anchor="middle">REDACTED LOGS · RETENTION BOUNDARY · ACCESS AUDIT</text><text x="10" y="25">TRACE ID ai_4F82</text><text x="350" y="25" text-anchor="end">REPRODUCIBLE REVIEW</text></svg><figcaption><span>RUN RECORD / EXAMPLE</span><span>DATA MINIMIZATION APPLIES</span></figcaption></figure>`,
  },
  {
    title: 'Pilot rollout and fallback plan',
    desc: 'Move from a bounded pilot to wider release with stop conditions',
    kind: 'ROLLOUT',
    foot: ['ROLLOUT GATES 04', 'FALLBACK PATH DEFINED'],
    visual: `<figure class="visual-diagram" aria-label="AI rollout from offline evaluation through a limited pilot and monitored canary to broader release, with stop and fallback controls"><svg viewBox="0 0 360 150" role="img" aria-label="Pilot rollout and fallback plan"><title>Pilot rollout and fallback plan</title><path d="M76 67H98M166 67H188M256 67H278" class="svg-grid"/><rect x="8" y="44" width="68" height="46" class="svg-fill"/><rect x="98" y="44" width="68" height="46" fill="#17231e" stroke="#a7f3c1"/><rect x="188" y="44" width="68" height="46" class="svg-fill"/><rect x="278" y="44" width="74" height="46" class="svg-fill"/><text x="42" y="62" text-anchor="middle">OFFLINE</text><text x="42" y="78" text-anchor="middle">EVAL</text><text x="132" y="62" text-anchor="middle">PILOT</text><text x="132" y="78" text-anchor="middle">LIMITED</text><text x="222" y="62" text-anchor="middle">CANARY</text><text x="222" y="78" text-anchor="middle">MONITORED</text><text x="315" y="62" text-anchor="middle">EXPAND</text><text x="315" y="78" text-anchor="middle">APPROVED</text><circle cx="87" cy="67" r="3" class="svg-accent"/><circle cx="177" cy="67" r="3" class="svg-accent"/><circle cx="267" cy="67" r="3" class="svg-accent"/><path d="M222 91V115H132V91" fill="none" stroke="#f0a7a7" stroke-dasharray="4 3"/><text x="177" y="130" text-anchor="middle">THRESHOLD FAIL → STOP · FALLBACK · REVIEW</text><text x="10" y="25">QUALITY · LATENCY · COST · SAFETY SIGNALS</text></svg><figcaption><span>CONTROLLED RELEASE / EXAMPLE</span><span>ROLLBACK IS A FEATURE</span></figcaption></figure>`,
  },

  {
    title: 'Managed service health board',
    desc: 'Review reliability signals, active incidents, and monitoring ownership',
    kind: 'HEALTH',
    foot: ['OWNER / SERVICE OPS', 'REVIEW WINDOW AGREED'],
    visual: `<figure class="visual-diagram" aria-label="Managed service health overview for uptime, errors, incidents, and monitoring ownership"><svg viewBox="0 0 360 150" role="img" aria-label="Managed service health board"><title>Managed service health board</title><rect x="8" y="29" width="104" height="55" class="svg-fill"/><rect x="128" y="29" width="104" height="55" class="svg-fill"/><rect x="248" y="29" width="104" height="55" fill="#17231e" stroke="#a7f3c1"/><text x="20" y="48">AVAILABILITY*</text><text x="20" y="70" fill="#a7f3c1">99.9% / SAMPLE</text><text x="140" y="48">ERROR RATE*</text><text x="140" y="70" fill="#a7f3c1">0.4% / SAMPLE</text><text x="260" y="48">OPEN INCIDENTS</text><text x="260" y="70" fill="#f0d89c">02 / TRIAGE</text><path d="M8 100H352" class="svg-grid"/><text x="10" y="119">MONITOR: SERVICE OPS</text><text x="350" y="119" text-anchor="end">LAST CHECK / 14:32</text><text x="180" y="141" text-anchor="middle">*ILLUSTRATIVE VALUES · TARGETS SET BY AGREEMENT</text></svg><figcaption><span>MANAGED SERVICE SNAPSHOT</span><span>OWNER IS VISIBLE</span></figcaption></figure>`,
  },
  {
    title: 'Signal intake and alert routing',
    desc: 'Correlate telemetry and tickets before assigning severity and owner',
    kind: 'MONITORING',
    foot: ['ROUTES 04 / 04 NAMED', 'DEDUPLICATION ON'],
    visual: `<figure class="visual-diagram" aria-label="Monitoring flow correlates metrics, logs, and tickets before routing a deduplicated alert to an owner"><svg viewBox="0 0 360 150" role="img" aria-label="Signal intake and alert routing"><title>Signal intake and alert routing</title><rect x="8" y="24" width="82" height="27" class="svg-fill"/><rect x="8" y="61" width="82" height="27" class="svg-fill"/><rect x="8" y="98" width="82" height="27" class="svg-fill"/><text x="49" y="42" text-anchor="middle">METRICS</text><text x="49" y="79" text-anchor="middle">LOGS</text><text x="49" y="116" text-anchor="middle">TICKETS</text><path d="M90 38H117M90 74H117M90 111H117M117 38V111M117 74H143" fill="none" stroke="#717b86"/><rect x="143" y="53" width="80" height="42" fill="#17231e" stroke="#a7f3c1"/><text x="183" y="70" text-anchor="middle">CORRELATE</text><text x="183" y="85" text-anchor="middle">DEDUP</text><path d="M223 74H252" class="svg-axis"/><path d="M270 53L291 74L270 95L249 74Z" fill="#151a20" stroke="#f0d89c"/><text x="270" y="71" text-anchor="middle">SEV</text><text x="270" y="84" text-anchor="middle">ROUTE</text><path d="M291 74H313" class="svg-axis"/><rect x="313" y="53" width="39" height="42" class="svg-fill"/><text x="332" y="70" text-anchor="middle">OWNER</text><text x="332" y="85" text-anchor="middle">QUEUE</text><text x="131" y="125">DEDUPLICATE · LINK BACK TO SOURCE</text></svg><figcaption><span>ALERT PIPELINE</span><span>NO OWNERLESS SIGNALS</span></figcaption></figure>`,
  },
  {
    title: 'Incident severity response map',
    desc: 'Match incident class to agreed coverage, owner, and communication path',
    kind: 'RESPONSE MODEL',
    foot: ['COVERAGE TERMS RECORDED', 'NO IMPLIED SLA'],
    visual: `<figure class="visual-diagram" aria-label="Incident severity routing table with agreed coverage, response owner, and client communication path"><svg viewBox="0 0 360 150" role="img" aria-label="Incident severity response map"><title>Incident severity response map</title><g class="svg-grid"><path d="M8 38H352M8 62H352M8 86H352M8 110H352"/></g><text x="10" y="31">SEV</text><text x="98" y="31">COVERAGE</text><text x="205" y="31">OWNER</text><text x="350" y="31" text-anchor="end">NEXT STEP</text><text x="10" y="55" fill="#f0a7a7">SEV 1</text><text x="98" y="55">AGREED</text><text x="205" y="55">LEAD</text><text x="350" y="55" text-anchor="end">UPDATE</text><text x="10" y="79" fill="#f0d89c">SEV 2</text><text x="98" y="79">AGREED</text><text x="205" y="79">OPS</text><text x="350" y="79" text-anchor="end">TRIAGE</text><text x="10" y="103">SEV 3</text><text x="98" y="103">HOURS*</text><text x="205" y="103">QUEUE</text><text x="350" y="103" text-anchor="end">SCHEDULE</text><text x="10" y="132">*EXAMPLE LABELS ONLY · CONTRACT DEFINES COVERAGE</text></svg><figcaption><span>RESPONSE BOUNDARY</span><span>TERMS ARE CLIENT-SPECIFIC</span></figcaption></figure>`,
  },
  {
    title: 'Incident response timeline',
    desc: 'Track detection, acknowledgement, mitigation, and review',
    kind: 'INCIDENT',
    foot: ['POST-INCIDENT REVIEW SET', 'DECISIONS RECORDED'],
    visual: `<figure class="visual-diagram" aria-label="Incident lifecycle from detection through acknowledgement, containment, recovery, and a documented review"><svg viewBox="0 0 360 150" role="img" aria-label="Incident response timeline"><title>Incident response timeline</title><path d="M33 69H325" class="svg-axis"/><circle cx="42" cy="69" r="7" class="svg-warn"/><circle cx="121" cy="69" r="6" class="svg-accent"/><circle cx="201" cy="69" r="6" class="svg-accent"/><circle cx="280" cy="69" r="6" class="svg-accent"/><circle cx="328" cy="69" r="6" fill="#151a20" stroke="#a7f3c1"/><text x="42" y="43" text-anchor="middle">DETECT</text><text x="121" y="95" text-anchor="middle">ACK</text><text x="201" y="43" text-anchor="middle">MITIGATE</text><text x="280" y="95" text-anchor="middle">RECOVER</text><text x="328" y="43" text-anchor="middle">REVIEW</text><path d="M42 77V111M121 77V111M201 77V111M280 77V111M328 77V111" class="svg-grid"/><text x="42" y="127" text-anchor="middle">ALERT</text><text x="121" y="127" text-anchor="middle">OWNER</text><text x="201" y="127" text-anchor="middle">ACTION</text><text x="280" y="127" text-anchor="middle">SERVICE</text><text x="328" y="127" text-anchor="middle">LEARN</text><text x="180" y="20" text-anchor="middle">CAPTURE TIME, EVIDENCE, DECISION, CLIENT UPDATE</text></svg><figcaption><span>INCIDENT RECORD / SAMPLE</span><span>REVIEW CLOSES THE LOOP</span></figcaption></figure>`,
  },
  {
    title: 'Reliability objective trend',
    desc: 'Compare service health against agreed objectives and error budget',
    kind: 'SLO REVIEW',
    foot: ['OBJECTIVE AGREED WITH CLIENT', 'TREND REVIEWED MONTHLY'],
    visual: `<figure class="visual-diagram" aria-label="Reliability trend chart showing service health against an agreed objective and remaining error budget"><svg viewBox="0 0 360 150" role="img" aria-label="Reliability objective trend"><title>Reliability objective trend</title><g class="svg-grid"><path d="M44 29H348M44 53H348M44 77H348M44 101H348M44 125H348M44 29V125"/></g><text x="5" y="34">100%</text><text x="10" y="82">TARGET*</text><text x="18" y="128">0%</text><path d="M45 79H348" stroke="#f0d89c" stroke-dasharray="5 3"/><polyline points="45,43 83,49 121,46 159,58 197,53 235,67 273,61 311,72 348,66" fill="none" stroke="#a7f3c1" stroke-width="2"/><circle cx="348" cy="66" r="4" class="svg-accent"/><text x="44" y="143">W1</text><text x="348" y="143" text-anchor="end">W4</text><text x="343" y="48" text-anchor="end">ERROR BUDGET / SAMPLE</text></svg><figcaption><span>RELIABILITY / REPORTING WINDOW</span><span>*OBJECTIVE IS AGREED</span></figcaption></figure>`,
  },
  {
    title: 'Maintenance and patch cadence',
    desc: 'Plan recurring maintenance around dependencies and approved windows',
    kind: 'MAINTENANCE',
    foot: ['WINDOWS AGREED IN SCOPE', 'CHANGE LOG REQUIRED'],
    visual: `<figure class="visual-diagram" aria-label="Maintenance cadence across dependency review, patch testing, approved change window, and post-change verification"><svg viewBox="0 0 360 150" role="img" aria-label="Maintenance and patch cadence"><title>Maintenance and patch cadence</title><g class="svg-grid"><path d="M15 56H348M15 94H348"/></g><text x="16" y="43">REPEAT / MONTHLY CYCLE</text><rect x="21" y="55" width="68" height="28" class="svg-fill"/><rect x="109" y="55" width="68" height="28" class="svg-fill"/><rect x="197" y="55" width="68" height="28" fill="#17231e" stroke="#a7f3c1"/><rect x="285" y="55" width="67" height="28" class="svg-fill"/><text x="55" y="74" text-anchor="middle">CHECK</text><text x="143" y="74" text-anchor="middle">PATCH</text><text x="231" y="74" text-anchor="middle">APPROVE</text><text x="318" y="74" text-anchor="middle">VERIFY</text><path d="M89 69H109M177 69H197M265 69H285" class="svg-axis"/><circle cx="99" cy="69" r="3" class="svg-accent"/><circle cx="187" cy="69" r="3" class="svg-accent"/><circle cx="275" cy="69" r="3" class="svg-accent"/><text x="21" y="110">DEPEND.</text><text x="109" y="110">STAGE</text><text x="197" y="110">WINDOW</text><text x="285" y="110">HEALTH</text><text x="180" y="136" text-anchor="middle">SCHEDULE TO SERVICE NEED AND CLIENT APPROVAL</text></svg><figcaption><span>PLANNED CHANGE / EXAMPLE</span><span>ROLLBACK DOCUMENTED</span></figcaption></figure>`,
  },
  {
    title: 'Monthly reliability review',
    desc: 'Review incident volume, failures, uptime, interventions, and costs',
    kind: 'HEALTH REVIEW',
    foot: ['BASELINE COMPARABILITY CHECKED', 'OPEN GAPS ASSIGNED'],
    visual: `<figure class="visual-diagram" aria-label="Monthly service review scorecard for incident volume, failure type, uptime, error rate, manual intervention, and cost"><svg viewBox="0 0 360 150" role="img" aria-label="Monthly reliability review"><title>Monthly reliability review</title><g class="svg-grid"><path d="M8 37H352M8 56H352M8 75H352M8 94H352M8 113H352M8 138H352"/></g><text x="10" y="30">MEASURE</text><text x="164" y="30">BASE</text><text x="250" y="30">PERIOD</text><text x="350" y="30" text-anchor="end">NOTE</text><text x="10" y="51">INCIDENTS</text><text x="164" y="51">LOGGED</text><text x="250" y="51">COUNT</text><text x="350" y="51" text-anchor="end">CAUSE</text><text x="10" y="70">UPTIME/ERROR</text><text x="164" y="70">BASELINE</text><text x="250" y="70">CURRENT</text><text x="350" y="70" text-anchor="end">TREND</text><text x="10" y="89">MANUAL</text><text x="164" y="89">COUNTED</text><text x="250" y="89">COUNTED</text><text x="350" y="89" text-anchor="end">REVIEW</text><text x="10" y="108">COST</text><text x="164" y="108">TRACKED</text><text x="250" y="108">ITEMIZED</text><text x="350" y="108" text-anchor="end">EXPLAIN</text><text x="10" y="128">OUTCOME VS BASELINE · CAPACITY ≠ CASH SAVINGS</text></svg><figcaption><span>CLIENT REVIEW / TEMPLATE</span><span>EVIDENCE LINKS ATTACHED</span></figcaption></figure>`,
  },
  {
    title: 'Optimization evidence backlog',
    desc: 'Prioritize improvements by outcome, evidence, effort, and risk',
    kind: 'OPTIMIZATION',
    foot: ['CANDIDATES 08 / 12 SCORED', 'OWNER PER ACTION'],
    visual: `<figure class="visual-diagram" aria-label="Prioritization matrix compares improvement candidates by expected value and effort with evidence and risk tags"><svg viewBox="0 0 360 150" role="img" aria-label="Optimization evidence backlog"><title>Optimization evidence backlog</title><g class="svg-grid"><path d="M72 25V124H340M72 91H340M72 58H340"/><path d="M160 25V124M250 25V124"/></g><text x="72" y="143">LOW EFFORT</text><text x="340" y="143" text-anchor="end">HIGH EFFORT</text><text x="10" y="81" transform="rotate(-90 10 81)" text-anchor="middle">OUTCOME VALUE →</text><circle cx="120" cy="51" r="6" class="svg-accent"/><text x="131" y="55">CACHE HOT PATH</text><circle cx="195" cy="40" r="5" class="svg-warn"/><text x="205" y="44">PATCH UPGRADE</text><circle cx="150" cy="80" r="5" class="svg-accent"/><text x="160" y="84">REMOVE REWORK</text><circle cx="257" cy="69" r="5" class="svg-warn"/><text x="267" y="73">INDEX REVISION</text><text x="70" y="20">SOURCE EACH CANDIDATE TO A REVIEW FINDING</text></svg><figcaption><span>IMPROVEMENT QUEUE / SAMPLE</span><span>RISK IS VISIBLE</span></figcaption></figure>`,
  },
  {
    title: 'Coverage and capacity board',
    desc: 'Make support hours, queue limits, and monitoring ownership explicit',
    kind: 'SERVICE SCOPE',
    foot: ['LIMITS AGREED WITH CLIENT', 'THIRD-PARTY COSTS SEPARATE'],
    visual: `<figure class="visual-diagram" aria-label="Managed support coverage board showing agreed hours, incident volume limits, monitoring owner, and third-party expenses"><svg viewBox="0 0 360 150" role="img" aria-label="Coverage and capacity board"><title>Coverage and capacity board</title><g class="svg-grid"><path d="M8 39H352M8 61H352M8 83H352M8 105H352M8 127H352"/></g><text x="10" y="32">BOUNDARY</text><text x="190" y="32">TERMS</text><text x="350" y="32" text-anchor="end">OWNER</text><text x="10" y="54">COVERAGE</text><text x="190" y="54">AGREED WINDOW</text><text x="350" y="54" text-anchor="end">OPS</text><text x="10" y="76">SEVERITY</text><text x="190" y="76">ROUTE BY CLASS</text><text x="350" y="76" text-anchor="end">LEAD</text><text x="10" y="98">TICKETS</text><text x="190" y="98">CAPPED LIMIT</text><text x="350" y="98" text-anchor="end">QUEUE</text><text x="10" y="120">VENDOR COST</text><text x="190" y="120">SEPARATE</text><text x="350" y="120" text-anchor="end">CLIENT</text><text x="10" y="143">MONITORING OWNER AND EXIT PLAN ARE NAMED</text></svg><figcaption><span>RETAINER BOUNDARY / EXAMPLE</span><span>NO HIDDEN CAPACITY</span></figcaption></figure>`,
  },
  {
    title: 'Service continuity and exit dossier',
    desc: 'Document runbooks, access, open work, and an orderly transition',
    kind: 'CONTINUITY',
    foot: ['EXIT PATH DOCUMENTED', 'ACCESS REVOCATION INCLUDED'],
    visual: `<figure class="visual-diagram" aria-label="Service continuity dossier containing runbooks, access inventory, open work, vendor costs, ownership transfer, and exit steps"><svg viewBox="0 0 360 150" role="img" aria-label="Service continuity and exit dossier"><title>Service continuity and exit dossier</title><path d="M54 23H275L302 50V129H54Z" fill="#101317" stroke="#59636e"/><path d="M275 23V50H302" class="svg-line"/><path d="M42 31H263L290 58V137H42Z" fill="#151a20" stroke="#a7f3c1"/><path d="M263 31V58H290" fill="none" stroke="#a7f3c1"/><text x="60" y="51" fill="#a7f3c1">SERVICE RECORD / TRANSITION</text><path d="M60 60H268M60 64H268M60 86H268M60 108H268" class="svg-grid"/><text x="62" y="80">RUNBOOK · ACCESS · MONITOR</text><text x="62" y="102">OPEN WORK · COSTS · OWNER</text><text x="62" y="124">EXPORT · TRANSFER · REVOKE · CLOSE</text><text x="320" y="83" text-anchor="middle">REV</text><text x="320" y="101" text-anchor="middle">04</text></svg><figcaption><span>CONTINUITY / CLIENT HANDOFF</span><span>EXIT IS PART OF SUPPORT</span></figcaption></figure>`,
  },

  {
    title: 'Advisory decision frame',
    desc: 'Tie the business question to an owner, evidence, and a decision date',
    kind: 'DECISION FRAME',
    foot: ['SPONSOR + OWNER NAMED', 'NO-CHANGE BASELINE SET'],
    visual: `<figure class="visual-diagram" aria-label="Decision frame connects a business question to an accountable sponsor, evidence, decision date, and next action"><svg viewBox="0 0 360 150" role="img" aria-label="Advisory decision frame"><title>Advisory decision frame</title><rect x="9" y="39" width="82" height="52" class="svg-fill"/><rect x="106" y="39" width="76" height="52" class="svg-fill"/><rect x="197" y="39" width="68" height="52" fill="#17231e" stroke="#a7f3c1"/><rect x="280" y="39" width="72" height="52" class="svg-fill"/><path d="M91 65H106M182 65H197M265 65H280" class="svg-axis"/><text x="50" y="59" text-anchor="middle">QUESTION</text><text x="50" y="76" text-anchor="middle">BUSINESS NEED</text><text x="144" y="59" text-anchor="middle">SPONSOR</text><text x="144" y="76" text-anchor="middle">DECISION OWNER</text><text x="231" y="59" text-anchor="middle">EVIDENCE</text><text x="231" y="76" text-anchor="middle">BASELINE</text><text x="316" y="59" text-anchor="middle">BY WHEN</text><text x="316" y="76" text-anchor="middle">REVIEW DATE</text><text x="10" y="119">DEFINE THE DECISION BEFORE CHOOSING THE TOOL</text><text x="350" y="141" text-anchor="end">ACTION + OWNER FOLLOW</text></svg><figcaption><span>ADVISORY / DISCOVERY</span><span>DECISION FIRST</span></figcaption></figure>`,
  },
  {
    title: 'Evidence and source authority map',
    desc: 'Link each decision claim to a dated source and accountable steward',
    kind: 'EVIDENCE',
    foot: ['PRIMARY SOURCES LINKED', 'GAPS MARKED OPEN'],
    visual: `<figure class="visual-diagram" aria-label="Evidence map connects a decision claim to a dated primary source, data steward, and open evidence gap"><svg viewBox="0 0 360 150" role="img" aria-label="Evidence and source authority map"><title>Evidence and source authority map</title><rect x="8" y="48" width="76" height="42" class="svg-fill"/><rect x="109" y="48" width="86" height="42" fill="#17231e" stroke="#a7f3c1"/><rect x="220" y="27" width="67" height="36" class="svg-fill"/><rect x="220" y="78" width="67" height="36" class="svg-fill"/><rect x="306" y="52" width="46" height="42" fill="#241f14" stroke="#f0d89c"/><text x="46" y="65" text-anchor="middle">CLAIM</text><text x="46" y="81" text-anchor="middle">COST / FIT</text><text x="152" y="65" text-anchor="middle">SOURCE LINK</text><text x="152" y="81" text-anchor="middle">DATED / PRIMARY</text><text x="253" y="49" text-anchor="middle">STEWARD</text><text x="253" y="100" text-anchor="middle">FRESHNESS</text><text x="329" y="69" text-anchor="middle">GAP</text><text x="329" y="84" text-anchor="middle">OPEN?</text><path d="M84 69H109M195 69H207V45H220M207 69V96H220M287 45H297V73H306M287 96H297V73" fill="none" stroke="#717b86"/><text x="10" y="133">UNVERIFIED CLAIMS STAY VISIBLE</text></svg><figcaption><span>EVIDENCE LINEAGE</span><span>NO UNSOURCED CERTAINTY</span></figcaption></figure>`,
  },
  {
    title: 'Alternative options comparison',
    desc: 'Compare no-change, low-complexity, and proposed choices on shared criteria',
    kind: 'OPTION MATRIX',
    foot: ['CRITERIA EVIDENCE-LINKED', 'NO-CHANGE INCLUDED'],
    visual: `<figure class="visual-diagram" aria-label="Option matrix compares no-change, configure, buy, and build alternatives on fit, total cost, security, operations, and portability"><svg viewBox="0 0 360 150" role="img" aria-label="Alternative options comparison"><title>Alternative options comparison</title><g class="svg-grid"><path d="M111 35H350M111 56H350M111 77H350M111 98H350M111 119H350M168 35V119M225 35V119M282 35V119"/></g><text x="139" y="27" text-anchor="middle">KEEP</text><text x="196" y="27" text-anchor="middle">TUNE</text><text x="253" y="27" text-anchor="middle">BUY</text><text x="311" y="27" text-anchor="middle">BUILD</text><text x="8" y="51">BUSINESS FIT</text><text x="8" y="72">TOTAL COST</text><text x="8" y="93">SECURITY</text><text x="8" y="114">OPS / PORTABILITY</text><text x="139" y="51" text-anchor="middle">KEEP</text><text x="196" y="51" text-anchor="middle">CHANGE</text><text x="253" y="51" text-anchor="middle">VENDOR</text><text x="311" y="51" text-anchor="middle">CUSTOM</text><text x="139" y="72" text-anchor="middle">BASE</text><text x="196" y="72" text-anchor="middle">EST.</text><text x="253" y="72" text-anchor="middle">QUOTE</text><text x="311" y="72" text-anchor="middle">RANGE</text><text x="139" y="93" text-anchor="middle">KNOWN</text><text x="196" y="93" text-anchor="middle">CHECK</text><text x="253" y="93" text-anchor="middle">DILIGENCE</text><text x="311" y="93" text-anchor="middle">DESIGN</text><text x="8" y="140">QUALITATIVE LABELS REQUIRE SUPPORTING EVIDENCE</text></svg><figcaption><span>OPTION MATRIX / EXAMPLE</span><span>LIKE-FOR-LIKE CRITERIA</span></figcaption></figure>`,
  },
  {
    title: 'Lifecycle cost scenario bands',
    desc: 'Show one-time and recurring cost ranges across a defined horizon',
    kind: 'SCENARIOS',
    foot: ['ASSUMPTIONS LISTED', 'RANGE, NOT FORECAST'],
    visual: `<figure class="visual-diagram" aria-label="Illustrative lifecycle cost scenarios compare low, base, and high ranges over 12, 24, and 36 months"><svg viewBox="0 0 360 150" role="img" aria-label="Lifecycle cost scenario bands"><title>Lifecycle cost scenario bands</title><g class="svg-grid"><path d="M63 31H350M63 57H350M63 83H350M63 109H350M63 31V109"/></g><text x="8" y="48">36 MONTHS</text><text x="8" y="74">24 MONTHS</text><text x="8" y="100">12 MONTHS</text><rect x="106" y="36" width="145" height="10" fill="#a7f3c1" opacity=".35"/><rect x="143" y="62" width="116" height="10" fill="#f0d89c" opacity=".55"/><rect x="125" y="88" width="80" height="10" fill="#a7f3c1" opacity=".65"/><path d="M106 34V48M251 34V48M143 60V74M259 60V74M125 86V100M205 86V100" stroke="#717b86"/><text x="63" y="127">ONE-TIME + RECURRING</text><text x="350" y="127" text-anchor="end">LOW / BASE / HIGH</text><text x="180" y="146" text-anchor="middle">ONLY QUANTIFY WHERE SOURCES SUPPORT ASSUMPTIONS</text></svg><figcaption><span>COST MODEL / ILLUSTRATIVE</span><span>12–36 MONTH VIEW</span></figcaption></figure>`,
  },
  {
    title: 'Risk and portability heatmap',
    desc: 'Surface privacy, integration, support, and exit tradeoffs by option',
    kind: 'TRADEOFFS',
    foot: ['RISK OWNER IDENTIFIED', 'EXIT PATH COMPARED'],
    visual: `<figure class="visual-diagram" aria-label="Risk matrix compares privacy, integration, support, and exit portability across shortlisted choices"><svg viewBox="0 0 360 150" role="img" aria-label="Risk and portability heatmap"><title>Risk and portability heatmap</title><g class="svg-grid"><path d="M103 34H350M103 56H350M103 78H350M103 100H350M103 122H350M165 34V122M227 34V122M289 34V122"/></g><text x="134" y="26" text-anchor="middle">A</text><text x="196" y="26" text-anchor="middle">B</text><text x="258" y="26" text-anchor="middle">C</text><text x="320" y="26" text-anchor="middle">STATE</text><text x="8" y="50">PRIVACY</text><text x="8" y="72">INTEGRATION</text><text x="8" y="94">SUPPORT</text><text x="8" y="116">EXIT / LOCK-IN</text><rect x="105" y="37" width="58" height="16" fill="#a7f3c1" opacity=".55"/><rect x="167" y="37" width="58" height="16" fill="#f0d89c" opacity=".65"/><rect x="229" y="37" width="58" height="16" fill="#f0a7a7" opacity=".65"/><text x="320" y="50" text-anchor="middle">VERIFY</text><rect x="167" y="59" width="58" height="16" fill="#a7f3c1" opacity=".55"/><rect x="229" y="81" width="58" height="16" fill="#f0d89c" opacity=".65"/><rect x="105" y="103" width="58" height="16" fill="#a7f3c1" opacity=".55"/><text x="8" y="141">RISK CATEGORIES ARE NOT LEGAL OR SECURITY OPINIONS</text></svg><figcaption><span>RISK / PORTABILITY REVIEW</span><span>GAPS REQUIRE DILIGENCE</span></figcaption></figure>`,
  },
  {
    title: 'Recommendation path and confidence',
    desc: 'Choose pilot, phased rollout, or defer based on evidence readiness',
    kind: 'RECOMMENDATION',
    foot: ['UNRESOLVED EVIDENCE VISIBLE', 'SPONSOR DECIDES'],
    visual: `<figure class="visual-diagram" aria-label="Recommendation tree routes evidence-ready options to pilot or phased rollout and sends material evidence gaps to defer"><svg viewBox="0 0 360 150" role="img" aria-label="Recommendation path and confidence"><title>Recommendation path and confidence</title><rect x="8" y="52" width="81" height="42" class="svg-fill"/><text x="48" y="69" text-anchor="middle">EVIDENCE</text><text x="48" y="84" text-anchor="middle">SUFFICIENT?</text><path d="M89 73H117" class="svg-axis"/><path d="M139 52L160 73L139 94L118 73Z" fill="#151a20" stroke="#a7f3c1"/><text x="139" y="70" text-anchor="middle">RISK</text><text x="139" y="83" text-anchor="middle">BOUNDED?</text><path d="M160 73H182V36H203M182 73V109H203M117 73V132H203" fill="none" stroke="#717b86"/><text x="167" y="53">YES</text><text x="167" y="102">YES</text><text x="126" y="128">NO / GAP</text><rect x="203" y="22" width="66" height="28" fill="#17231e" stroke="#a7f3c1"/><text x="236" y="41" text-anchor="middle">PILOT</text><rect x="203" y="95" width="66" height="28" class="svg-fill"/><text x="236" y="114" text-anchor="middle">PHASED</text><rect x="286" y="61" width="65" height="38" fill="#241f14" stroke="#f0d89c"/><text x="318" y="77" text-anchor="middle">DEFER</text><text x="277" y="29">SPONSOR</text><path d="M269 36H286V61" class="svg-axis"/><path d="M269 109H286V99" class="svg-axis"/><text x="10" y="145">MISSING PRICING / SECURITY EVIDENCE → HOLD ADVICE</text></svg><figcaption><span>ADVISORY ROUTE / EXAMPLE</span><span>SPONSOR ACCEPTS TRADEOFF</span></figcaption></figure>`,
  },
  {
    title: 'Assumption sensitivity fan',
    desc: 'Show which uncertain inputs move the recommendation most',
    kind: 'SENSITIVITY',
    foot: ['SENSITIVITY INPUTS NAMED', 'NO FALSE PRECISION'],
    visual: `<figure class="visual-diagram" aria-label="Sensitivity diagram shows how usage, labor, and vendor pricing assumptions affect a cost range"><svg viewBox="0 0 360 150" role="img" aria-label="Assumption sensitivity fan"><title>Assumption sensitivity fan</title><g class="svg-grid"><path d="M48 25V121M48 121H350M48 97H350M48 73H350M48 49H350"/></g><text x="8" y="34">HIGH</text><text x="8" y="119">LOW</text><text x="14" y="76" transform="rotate(-90 14 76)" text-anchor="middle">COST RANGE</text><path d="M63 104L142 84L225 58L334 32" fill="none" stroke="#a7f3c1" stroke-width="2"/><path d="M63 113L142 99L225 80L334 63" fill="none" stroke="#717b86" stroke-width="2"/><path d="M63 95L142 68L225 38L334 19" fill="none" stroke="#f0d89c" stroke-width="2" stroke-dasharray="5 3"/><circle cx="142" cy="84" r="4" class="svg-accent"/><circle cx="225" cy="58" r="4" class="svg-accent"/><text x="63" y="139">BASE</text><text x="142" y="139" text-anchor="middle">USAGE</text><text x="225" y="139" text-anchor="middle">LABOR</text><text x="350" y="139" text-anchor="end">LICENSE</text></svg><figcaption><span>ASSUMPTION RANGE / ILLUSTRATIVE</span><span>STATE WHAT WOULD CHANGE</span></figcaption></figure>`,
  },
  {
    title: 'Advisory action roadmap',
    desc: 'Sequence sponsor-approved next steps with owners and revisit triggers',
    kind: 'ACTION PLAN',
    foot: ['ACTIONS 05 / 05 OWNED', 'DECISION GATES VISIBLE'],
    visual: `<figure class="visual-diagram" aria-label="Action roadmap sequences evidence closeout, pilot planning, approval, rollout, and review with owners and revisit gates"><svg viewBox="0 0 360 150" role="img" aria-label="Advisory action roadmap"><title>Advisory action roadmap</title><g class="svg-grid"><path d="M8 39H352M8 63H352M8 87H352M8 111H352"/></g><text x="10" y="32">ACTION</text><text x="177" y="32">OWNER</text><text x="350" y="32" text-anchor="end">GATE</text><text x="10" y="56">CLOSE EVIDENCE</text><text x="177" y="56">ANALYST</text><text x="350" y="56" text-anchor="end">SOURCES CHECKED</text><text x="10" y="80">PLAN PILOT</text><text x="177" y="80">OWNER</text><text x="350" y="80" text-anchor="end">COST / EXIT</text><text x="10" y="104">SPONSOR DECISION</text><text x="177" y="104">SPONSOR</text><text x="350" y="104" text-anchor="end">APPROVE / DEFER</text><text x="10" y="128">REVIEW TRIGGER</text><text x="177" y="128">OWNER</text><text x="350" y="128" text-anchor="end">DATE / TRIGGER</text><path d="M157 59V77M157 83V101M157 107V125" class="svg-axis"/></svg><figcaption><span>RECOMMENDED PLAN</span><span>OWNER PER STEP</span></figcaption></figure>`,
  },
  {
    title: 'Dated decision record',
    desc: 'Capture alternatives, evidence, approval, and revisit conditions',
    kind: 'DECISION LOG',
    foot: ['APPROVER + DATE RECORDED', 'REVISIT TRIGGER SET'],
    visual: `<figure class="visual-diagram" aria-label="Decision log records problem, alternatives, economics, risks, evidence, outcome, and review trigger"><svg viewBox="0 0 360 150" role="img" aria-label="Dated decision record"><title>Dated decision record</title><rect x="8" y="24" width="344" height="108" class="svg-fill"/><path d="M8 43H352M8 62H352M8 81H352M8 100H352M8 119H352" class="svg-grid"/><text x="18" y="38">DECISION / SPONSOR</text><text x="216" y="38">DATE / STATUS</text><text x="18" y="57">OPTIONS: NO-CHANGE / A / B / C</text><text x="18" y="76">COST: ONE-TIME + RECURRING · RANGE</text><text x="18" y="95">RISK: PRIVACY · SUPPORT · EXIT</text><text x="18" y="114">OUTCOME: APPROVE / PILOT / DEFER / REJECT</text><text x="18" y="129">REVISIT: VENDOR, USAGE, OR CONTRACT CHANGE</text></svg><figcaption><span>DECISION MEMO / TEMPLATE</span><span>DATED EVIDENCE ATTACHED</span></figcaption></figure>`,
  },
  {
    title: 'Independent advisory boundary',
    desc: 'Separate analysis and recommendation from client execution authority',
    kind: 'SCOPE / ETHICS',
    foot: ['CONFLICTS DISCLOSED', 'EXECUTION OWNER NAMED'],
    visual: `<figure class="visual-diagram" aria-label="Advisory scope separates evidence analysis and recommendation from sponsor approval and implementation ownership"><svg viewBox="0 0 360 150" role="img" aria-label="Independent advisory boundary"><title>Independent advisory boundary</title><rect x="8" y="35" width="100" height="67" class="svg-fill"/><rect x="130" y="35" width="100" height="67" fill="#17231e" stroke="#a7f3c1"/><rect x="252" y="35" width="100" height="67" class="svg-fill"/><path d="M108 69H130M230 69H252" class="svg-axis"/><text x="58" y="55" text-anchor="middle">ADVISOR</text><text x="58" y="72" text-anchor="middle">ANALYZE</text><text x="58" y="88" text-anchor="middle">DISCLOSE</text><text x="180" y="55" text-anchor="middle">RECOMMEND</text><text x="180" y="72" text-anchor="middle">OPTIONS</text><text x="180" y="88" text-anchor="middle">TRADEOFFS</text><text x="302" y="55" text-anchor="middle">SPONSOR</text><text x="302" y="72" text-anchor="middle">DECIDE</text><text x="302" y="88" text-anchor="middle">EXECUTE / OWNER</text><path d="M58 107V121H302V107" fill="none" stroke="#f0d89c" stroke-dasharray="4 3"/><text x="180" y="139" text-anchor="middle">CONFLICTS · SCOPE · MEETING CADENCE · DISCLOSURE</text></svg><figcaption><span>ADVISORY / EXECUTION BOUNDARY</span><span>NO IMPLIED AUDIT OPINION</span></figcaption></figure>`,
  },
  {
    title: 'Systems pulse desk',
    desc: 'One-screen view of service state, requests, latency, and incidents',
    kind: 'OPS DASH',
    foot: ['3 SERVICES / NOMINAL', 'P95 184 MS'],
    visual: `<figure class="visual-diagram" aria-label="Systems pulse desk: One-screen view of service state, requests, latency, and incidents"><svg viewBox="0 0 360 150" role="img" aria-label="Systems pulse desk"><title>Systems pulse desk</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">NEXUS / SYSTEMS PULSE</text><text x="341" y="22" text-anchor="end">LIVE · 14:32:08</text><path d="M18 29H342M18 70H342M18 108H342" class="svg-grid"/><text x="20" y="43">REQUESTS</text><text x="20" y="62" font-size="20">18.4k</text><text x="130" y="43">P95 LATENCY</text><text x="130" y="62" font-size="20">184ms</text><text x="244" y="43">INCIDENTS</text><text x="244" y="62" font-size="20" fill="#a7f3c1">00</text><path d="M20 96L48 91L76 95L104 81L132 86L160 76L188 82L216 73L244 78L272 64L300 70L338 57" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="124">API</text><text x="88" y="124">WORKERS</text><text x="177" y="124">QUEUE 04</text><text x="338" y="124" text-anchor="end">UPTIME 99.98%</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Cloud cost cockpit',
    desc: 'Daily spend, top services, and budget runway',
    kind: 'FINOPS',
    foot: ['MONTH TO DATE / $18.2K', 'BUDGET 72%'],
    visual: `<figure class="visual-diagram" aria-label="Cloud cost cockpit: Daily spend, top services, and budget runway"><svg viewBox="0 0 360 150" role="img" aria-label="Cloud cost cockpit"><title>Cloud cost cockpit</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">CLOUD COST / US-WEST</text><text x="341" y="22" text-anchor="end">DEC 01—31</text><path d="M18 29H342M18 110H342" class="svg-grid"/><text x="20" y="51">$18.2K</text><text x="20" y="66">SPEND · +4.1%</text><text x="20" y="90">BUDGET</text><rect x="72" y="80" width="144" height="12" fill="#17231e" stroke="#59636e"/><rect x="72" y="80" width="104" height="12" fill="#a7f3c1"/><text x="222" y="90">72% USED</text><text x="20" y="126">COMPUTE</text><rect x="84" y="117" width="102" height="7" fill="#a7f3c1"/><text x="196" y="125">$9.4K</text><text x="244" y="126">STORAGE</text><rect x="301" y="117" width="32" height="7" fill="#f0d89c"/></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Security posture panel',
    desc: 'Control coverage, open findings, and event trend',
    kind: 'SECURITY',
    foot: ['CONTROLS 94 / 100', '2 OPEN FINDINGS'],
    visual: `<figure class="visual-diagram" aria-label="Security posture panel: Control coverage, open findings, and event trend"><svg viewBox="0 0 360 150" role="img" aria-label="Security posture panel"><title>Security posture panel</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">POSTURE / CONTROL PLANE</text><text x="341" y="22" text-anchor="end">SCAN 09:14 UTC</text><path d="M18 29H342" class="svg-grid"/><circle cx="59" cy="76" r="28" fill="none" stroke="#30363e" stroke-width="8"/><circle cx="59" cy="76" r="28" fill="none" stroke="#a7f3c1" stroke-width="8" stroke-dasharray="165 176" transform="rotate(-90 59 76)"/><text x="59" y="80" text-anchor="middle">94</text><text x="101" y="58">IDENTITY</text><text x="341" y="58" text-anchor="end">98% / PASS</text><path d="M101 64H341M101 84H341M101 104H341" class="svg-grid"/><text x="101" y="78">PATCHING</text><text x="341" y="78" text-anchor="end">91% / 1 LATE</text><text x="101" y="98">BACKUP TEST</text><text x="341" y="98" text-anchor="end">100% / PASS</text><text x="101" y="118">OPEN FINDINGS</text><text x="341" y="118" text-anchor="end" fill="#f0d89c">02 / OWNER SET</text><text x="18" y="132">AUDIT TRAIL VERIFIED · POLICY DRIFT 0</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Data pipeline console',
    desc: 'Freshness, throughput, and stage-level flow',
    kind: 'DATA OPS',
    foot: ['PIPELINE ingest-v4', 'LAG 00:42'],
    visual: `<figure class="visual-diagram" aria-label="Data pipeline console: Freshness, throughput, and stage-level flow"><svg viewBox="0 0 360 150" role="img" aria-label="Data pipeline console"><title>Data pipeline console</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">PIPELINE / INGEST-V4</text><text x="341" y="22" text-anchor="end">RUN 8F2A / OK</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="43" width="68" height="28" class="svg-fill"/><rect x="116" y="43" width="68" height="28" fill="#17231e" stroke="#a7f3c1"/><rect x="214" y="43" width="68" height="28" class="svg-fill"/><text x="52" y="61" text-anchor="middle">SOURCE</text><text x="150" y="61" text-anchor="middle">TRANSFORM</text><text x="248" y="61" text-anchor="middle">WAREHOUSE</text><path d="M86 57H116M184 57H214" class="svg-axis"/><circle cx="101" cy="57" r="3" class="svg-accent"/><circle cx="199" cy="57" r="3" class="svg-accent"/><text x="18" y="91">ROWS / MIN</text><path d="M18 119L49 113L80 115L111 98L142 105L173 92L204 96L235 81L266 89L297 74L341 78" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="341" y="134" text-anchor="end">FRESHNESS 99.4% · SLA 5M</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Model quality station',
    desc: 'Evaluation score, latency, and token spend',
    kind: 'AI OPS',
    foot: ['MODEL route-07 / EVAL 4.2', 'QUALITY 96.1%'],
    visual: `<figure class="visual-diagram" aria-label="Model quality station: Evaluation score, latency, and token spend"><svg viewBox="0 0 360 150" role="img" aria-label="Model quality station"><title>Model quality station</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">MODEL QUALITY / ROUTE-07</text><text x="341" y="22" text-anchor="end">EVAL 4.2</text><path d="M18 29H342M18 105H342" class="svg-grid"/><text x="20" y="51">96.1</text><text x="20" y="66">GROUNDED</text><text x="105" y="51">420ms</text><text x="105" y="66">P95</text><text x="190" y="51">0.8%</text><text x="190" y="66">REFUSAL</text><text x="278" y="51">$0.42</text><text x="278" y="66">/ 1K CALLS</text><path d="M20 91H341" class="svg-grid"/><path d="M24 96L72 90L120 93L168 78L216 82L264 70L336 73" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="124">PASS 18 / 20</text><text x="180" y="124">DRIFT 0.6%</text><text x="341" y="124" text-anchor="end">GATE / HOLD</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Regional network board',
    desc: 'Availability and latency across edge regions',
    kind: 'NETWORK',
    foot: ['EDGE POPS 07 / HEALTHY', 'GLOBAL 99.98%'],
    visual: `<figure class="visual-diagram" aria-label="Regional network board: Availability and latency across edge regions"><svg viewBox="0 0 360 150" role="img" aria-label="Regional network board"><title>Regional network board</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">EDGE NETWORK / REGIONAL</text><text x="341" y="22" text-anchor="end">PATHS 07 / 07</text><path d="M18 29H342" class="svg-grid"/><path d="M55 72Q132 36 182 70T306 63M55 72Q167 111 275 86M182 70Q235 39 306 63" fill="none" stroke="#59636e"/><path d="M55 72Q132 36 182 70T306 63" fill="none" stroke="#a7f3c1" stroke-width="1.5"/><circle cx="55" cy="72" r="5" class="svg-accent"/><circle cx="122" cy="53" r="4" class="svg-accent"/><circle cx="182" cy="70" r="5" class="svg-accent"/><circle cx="245" cy="81" r="4" class="svg-warn"/><circle cx="306" cy="63" r="5" class="svg-accent"/><text x="41" y="91">SFO 18</text><text x="108" y="43">ORD 24</text><text x="169" y="91">FRA 31</text><text x="231" y="101">SIN 88</text><text x="294" y="51">TYO 39</text><text x="18" y="126">LATENCY / MS</text><text x="341" y="126" text-anchor="end">FAILOVER READY</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Service desk queue',
    desc: 'Severity mix, SLA clock, and aging tickets',
    kind: 'SUPPORT',
    foot: ['QUEUE 18 / 4 HIGH', 'SLA 92%'],
    visual: `<figure class="visual-diagram" aria-label="Service desk queue: Severity mix, SLA clock, and aging tickets"><svg viewBox="0 0 360 150" role="img" aria-label="Service desk queue"><title>Service desk queue</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">SERVICE DESK / LIVE QUEUE</text><text x="341" y="22" text-anchor="end">18 OPEN</text><path d="M18 29H342M18 112H342" class="svg-grid"/><text x="20" y="50">SEV-1</text><rect x="80" y="40" width="70" height="10" fill="#f0a7a7"/><text x="160" y="50">01 / 12M LEFT</text><text x="20" y="70">SEV-2</text><rect x="80" y="60" width="124" height="10" fill="#f0d89c"/><text x="214" y="70">04 / 2H LEFT</text><text x="20" y="90">SEV-3</text><rect x="80" y="80" width="202" height="10" fill="#717b86"/><text x="291" y="90">13</text><text x="20" y="128">FIRST RESPONSE / MEDIAN 14M</text><text x="341" y="128" text-anchor="end">AGING &gt; 24H / 02</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Release health console',
    desc: 'Build gates, rollout progress, and error budget',
    kind: 'DELIVERY',
    foot: ['RELEASE 2026.12.4', 'RING 02 / CANARY'],
    visual: `<figure class="visual-diagram" aria-label="Release health console: Build gates, rollout progress, and error budget"><svg viewBox="0 0 360 150" role="img" aria-label="Release health console"><title>Release health console</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">RELEASE HEALTH / 2026.12.4</text><text x="341" y="22" text-anchor="end">BUILD b-4810</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">COMPILE</text><text x="112" y="49" fill="#a7f3c1">PASS</text><text x="175" y="49">TESTS</text><text x="236" y="49" fill="#a7f3c1">PASS</text><text x="270" y="49">SIGN</text><text x="341" y="49" text-anchor="end">PASS</text><path d="M18 58H342" class="svg-grid"/><rect x="20" y="70" width="298" height="12" fill="#151a20" stroke="#59636e"/><rect x="20" y="70" width="182" height="12" fill="#a7f3c1"/><text x="20" y="99">CANARY 61%</text><text x="341" y="99" text-anchor="end">ERROR BUDGET 82%</text><path d="M20 125L61 120L102 122L143 111L184 115L225 104L266 108L307 100L341 103" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="138">P95 ERROR RATE / 15M</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Optimization outcomes',
    desc: 'Impact trend, active work, and realized gains',
    kind: 'OPTIMIZE',
    foot: ['VALUE REALIZED / $42K', '4 ACTIONS ACTIVE'],
    visual: `<figure class="visual-diagram" aria-label="Optimization outcomes: Impact trend, active work, and realized gains"><svg viewBox="0 0 360 150" role="img" aria-label="Optimization outcomes"><title>Optimization outcomes</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">OPTIMIZATION / OUTCOMES</text><text x="341" y="22" text-anchor="end">REVIEW 12 / 11</text><path d="M18 29H342M18 114H342" class="svg-grid"/><text x="20" y="51">$42K</text><text x="20" y="66">ANNUALIZED VALUE</text><path d="M20 96H341" class="svg-grid"/><rect x="27" y="83" width="28" height="13" fill="#717b86"/><rect x="85" y="75" width="28" height="21" fill="#717b86"/><rect x="143" y="63" width="28" height="33" fill="#a7f3c1"/><rect x="201" y="55" width="28" height="41" fill="#a7f3c1"/><rect x="259" y="43" width="28" height="53" fill="#a7f3c1"/><text x="27" y="109">A</text><text x="85" y="109">S</text><text x="143" y="109">O</text><text x="201" y="109">N</text><text x="259" y="109">D</text><text x="20" y="127">CYCLE TIME −18%</text><text x="341" y="127" text-anchor="end">2 VERIFIED / 1 AT RISK</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Advisory decision desk',
    desc: 'Decision stages, evidence coverage, and next review',
    kind: 'ADVISORY',
    foot: ['DECISIONS 06 / 08', 'EVIDENCE 92%'],
    visual: `<figure class="visual-diagram" aria-label="Advisory decision desk: Decision stages, evidence coverage, and next review"><svg viewBox="0 0 360 150" role="img" aria-label="Advisory decision desk"><title>Advisory decision desk</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ADVISORY / DECISION DESK</text><text x="341" y="22" text-anchor="end">SPONSOR 03 / ACTIVE</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="48">IN REVIEW</text><rect x="102" y="38" width="83" height="9" fill="#717b86"/><text x="194" y="48">03</text><text x="20" y="67">PILOT</text><rect x="102" y="57" width="55" height="9" fill="#a7f3c1"/><text x="166" y="67">02</text><text x="20" y="86">DEFERRED</text><rect x="102" y="76" width="29" height="9" fill="#f0d89c"/><text x="140" y="86">01</text><path d="M18 98H342" class="svg-grid"/><text x="20" y="116">SOURCE COVERAGE</text><rect x="149" y="106" width="133" height="11" fill="#151a20" stroke="#59636e"/><rect x="149" y="106" width="122" height="11" fill="#a7f3c1"/><text x="341" y="116" text-anchor="end">92%</text><text x="20" y="134">NEXT TRIGGER / VENDOR RENEWAL · 18 DAYS</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>STATUS + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Identity access cockpit',
    desc: 'Sign-in flow, privileged access, and policy health',
    kind: 'IDENTITY',
    foot: ['MFA 98.7% / PASS', 'PRIVILEGED 02 REVIEW'],
    visual: `<figure class="visual-diagram" aria-label="Identity access cockpit: Sign-in flow, privileged access, and policy health"><svg viewBox="0 0 360 150" role="img" aria-label="Identity access cockpit"><title>Identity access cockpit</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">IDENTITY / ACCESS CONTROL</text><text x="341" y="22" text-anchor="end">WINDOW 24H</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">SIGN-INS</text><text x="20" y="67">12,480</text><text x="121" y="49">MFA PASS</text><text x="121" y="67">98.7%</text><text x="238" y="49">RISK BLOCKS</text><text x="238" y="67">14</text><path d="M18 77H342M18 107H342" class="svg-grid"/><text x="20" y="94">SSO</text><rect x="78" y="85" width="226" height="8" fill="#17231e" stroke="#59636e"/><rect x="78" y="85" width="209" height="8" fill="#a7f3c1"/><text x="20" y="124">TOKEN ROTATION / 100%</text><text x="341" y="124" text-anchor="end">ACCESS REVIEW / 2 DUE</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Incident command board',
    desc: 'Active impact, response owners, and recovery clock',
    kind: 'INCIDENT',
    foot: ['SEV-2 / MITIGATING', 'MTTR 18M'],
    visual: `<figure class="visual-diagram" aria-label="Incident command board: Active impact, response owners, and recovery clock"><svg viewBox="0 0 360 150" role="img" aria-label="Incident command board"><title>Incident command board</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">INCIDENT COMMAND / INC-2841</text><text x="341" y="22" text-anchor="end" fill="#f0d89c">SEV-2</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">IMPACT</text><text x="91" y="49">3.2% CHECKOUT / US-EAST</text><path d="M20 58H342" class="svg-grid"/><text x="20" y="77">LEAD</text><text x="90" y="77">M.CHEN</text><text x="207" y="77">OPS</text><text x="341" y="77" text-anchor="end">R.PATEL</text><path d="M20 89H342" class="svg-grid"/><circle cx="44" cy="108" r="4" class="svg-accent"/><circle cx="144" cy="108" r="4" class="svg-accent"/><circle cx="252" cy="108" r="4" class="svg-warn"/><path d="M48 108H140M148 108H248" class="svg-axis"/><text x="20" y="130">14:02 DETECT</text><text x="130" y="130">14:06 PAGE</text><text x="236" y="130">14:18 MITIGATE</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Platform capacity room',
    desc: 'Compute headroom, reservations, and forecast',
    kind: 'CAPACITY',
    foot: ['CLUSTER 84 / HEALTHY', 'HEADROOM 27%'],
    visual: `<figure class="visual-diagram" aria-label="Platform capacity room: Compute headroom, reservations, and forecast"><svg viewBox="0 0 360 150" role="img" aria-label="Platform capacity room"><title>Platform capacity room</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">PLATFORM CAPACITY / PROD</text><text x="341" y="22" text-anchor="end">FORECAST / 30D</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">CPU</text><rect x="72" y="39" width="228" height="10" fill="#151a20" stroke="#59636e"/><rect x="72" y="39" width="164" height="10" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">72%</text><text x="20" y="70">MEMORY</text><rect x="72" y="60" width="228" height="10" fill="#151a20" stroke="#59636e"/><rect x="72" y="60" width="185" height="10" fill="#f0d89c"/><text x="341" y="70" text-anchor="end">81%</text><path d="M20 86H342M20 119H342" class="svg-grid"/><path d="M24 113L78 109L132 106L186 101L240 94L294 91L338 85" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="135">NODE POOL +6 / SCALE THRESHOLD 85%</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Product activation funnel',
    desc: 'Activation steps, conversion, and drop-off points',
    kind: 'PRODUCT',
    foot: ['ACTIVATION 38.4%', 'STEP-2 DROP 11%'],
    visual: `<figure class="visual-diagram" aria-label="Product activation funnel: Activation steps, conversion, and drop-off points"><svg viewBox="0 0 360 150" role="img" aria-label="Product activation funnel"><title>Product activation funnel</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ACTIVATION / FIRST SESSION</text><text x="341" y="22" text-anchor="end">COHORT / 7D</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="48">VISIT</text><rect x="100" y="38" width="190" height="10" fill="#717b86"/><text x="341" y="48" text-anchor="end">10.0K</text><text x="20" y="68">SETUP</text><rect x="100" y="58" width="146" height="10" fill="#a7f3c1"/><text x="341" y="68" text-anchor="end">7.7K</text><text x="20" y="88">FIRST VALUE</text><rect x="100" y="78" width="72" height="10" fill="#a7f3c1"/><text x="341" y="88" text-anchor="end">3.8K</text><path d="M18 101H342" class="svg-grid"/><text x="20" y="121">MEDIAN TIME TO VALUE</text><text x="341" y="121" text-anchor="end">6M 42S / −18%</text><text x="20" y="137">NEXT TEST / SHORTEN SETUP</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Supply chain watchtower',
    desc: 'Critical vendors, dependencies, and delivery risk',
    kind: 'SUPPLY CHAIN',
    foot: ['VENDORS 24 / MONITORED', '2 DELIVERY RISKS'],
    visual: `<figure class="visual-diagram" aria-label="Supply chain watchtower: Critical vendors, dependencies, and delivery risk"><svg viewBox="0 0 360 150" role="img" aria-label="Supply chain watchtower"><title>Supply chain watchtower</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">SUPPLY CHAIN / DEPENDENCIES</text><text x="341" y="22" text-anchor="end">SYNC 08:42 UTC</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">CORE CLOUD</text><text x="177" y="49">PRIMARY</text><text x="341" y="49" text-anchor="end" fill="#a7f3c1">HEALTHY</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">PAYMENT API</text><text x="177" y="73">TIER 1</text><text x="341" y="73" text-anchor="end" fill="#f0d89c">LATENCY +12%</text><path d="M18 80H342" class="svg-grid"/><text x="20" y="97">IDENTITY SSO</text><text x="177" y="97">TIER 1</text><text x="341" y="97" text-anchor="end" fill="#a7f3c1">HEALTHY</text><path d="M18 104H342" class="svg-grid"/><text x="20" y="122">BACKUP REGION</text><text x="177" y="122">FAILOVER</text><text x="341" y="122" text-anchor="end">TEST / 12D</text><text x="20" y="139">OWNERS + EXIT ROUTES ON FILE</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Compliance evidence room',
    desc: 'Control status, evidence freshness, and review dates',
    kind: 'GOVERNANCE',
    foot: ['CONTROLS 42 / 45', 'EVIDENCE 93% FRESH'],
    visual: `<figure class="visual-diagram" aria-label="Compliance evidence room: Control status, evidence freshness, and review dates"><svg viewBox="0 0 360 150" role="img" aria-label="Compliance evidence room"><title>Compliance evidence room</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">CONTROL EVIDENCE / QUARTERLY</text><text x="341" y="22" text-anchor="end">REVIEW 12 / 15</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">ACCESS</text><text x="119" y="49">12 / 12</text><text x="215" y="49">EVIDENCE</text><text x="341" y="49" text-anchor="end" fill="#a7f3c1">CURRENT</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">BACKUP</text><text x="119" y="73">08 / 09</text><text x="215" y="73">EVIDENCE</text><text x="341" y="73" text-anchor="end" fill="#f0d89c">1 DUE</text><path d="M18 80H342" class="svg-grid"/><text x="20" y="97">CHANGE LOG</text><text x="119" y="97">22 / 22</text><text x="215" y="97">EVIDENCE</text><text x="341" y="97" text-anchor="end" fill="#a7f3c1">CURRENT</text><path d="M18 104H342" class="svg-grid"/><text x="20" y="123">GAPS HAVE OWNERS</text><text x="341" y="123" text-anchor="end">NEXT REVIEW / 14D</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Device fleet monitor',
    desc: 'Endpoint health, patch state, and outlier detection',
    kind: 'FLEET',
    foot: ['DEVICES 1,842', 'PATCHED 96.8%'],
    visual: `<figure class="visual-diagram" aria-label="Device fleet monitor: Endpoint health, patch state, and outlier detection"><svg viewBox="0 0 360 150" role="img" aria-label="Device fleet monitor"><title>Device fleet monitor</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">DEVICE FLEET / ENDPOINTS</text><text x="341" y="22" text-anchor="end">CHECK-IN 4M AGO</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="52">ONLINE</text><text x="20" y="69">1,816</text><text x="127" y="52">PATCHED</text><text x="127" y="69">96.8%</text><text x="245" y="52">ISOLATED</text><text x="245" y="69" fill="#f0d89c">03</text><path d="M18 80H342M18 110H342" class="svg-grid"/><path d="M20 101L58 96L96 99L134 92L172 94L210 85L248 89L286 80L338 84" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="128">OS COMPLIANCE / 98.1%</text><text x="341" y="128" text-anchor="end">REBOOT PENDING / 17</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Integration health matrix',
    desc: 'API availability, error rate, and contract drift',
    kind: 'INTEGRATIONS',
    foot: ['ENDPOINTS 18 / HEALTHY', 'SCHEMA DRIFT 01'],
    visual: `<figure class="visual-diagram" aria-label="Integration health matrix: API availability, error rate, and contract drift"><svg viewBox="0 0 360 150" role="img" aria-label="Integration health matrix"><title>Integration health matrix</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">INTEGRATION HEALTH / API</text><text x="341" y="22" text-anchor="end">WINDOW / 60M</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">CRM</text><text x="110" y="49">99.99%</text><text x="220" y="49">P95 120MS</text><text x="341" y="49" text-anchor="end" fill="#a7f3c1">OK</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">BILLING</text><text x="110" y="73">99.91%</text><text x="220" y="73">P95 240MS</text><text x="341" y="73" text-anchor="end" fill="#f0d89c">WATCH</text><path d="M18 80H342" class="svg-grid"/><text x="20" y="97">WAREHOUSE</text><text x="110" y="97">99.98%</text><text x="220" y="97">P95 88MS</text><text x="341" y="97" text-anchor="end" fill="#a7f3c1">OK</text><path d="M18 104H342" class="svg-grid"/><text x="20" y="123">RETRY QUEUE / 08</text><text x="341" y="123" text-anchor="end">CONTRACT DIFF / 1</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Product signal observatory',
    desc: 'Adoption, retention, and usage trend in a compact view',
    kind: 'ANALYTICS',
    foot: ['WEEKLY ACTIVE 8.2K', 'RETENTION D30 41%'],
    visual: `<figure class="visual-diagram" aria-label="Product signal observatory: Adoption, retention, and usage trend in a compact view"><svg viewBox="0 0 360 150" role="img" aria-label="Product signal observatory"><title>Product signal observatory</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">PRODUCT SIGNALS / CORE</text><text x="341" y="22" text-anchor="end">WEEK 49</text><path d="M18 29H342M18 105H342" class="svg-grid"/><text x="20" y="51">WAU</text><text x="20" y="70">8.2K</text><text x="113" y="51">D30</text><text x="113" y="70">41%</text><text x="210" y="51">SESSIONS</text><text x="210" y="70">3.4 / USER</text><path d="M20 96L64 90L108 93L152 79L196 83L240 70L284 73L338 58" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="123">FEATURE DEPTH +8%</text><text x="341" y="123" text-anchor="end">COHORT / ORGANIC</text><text x="20" y="139">EVENT COVERAGE 96% / 2 GAPS</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Executive portfolio overview',
    desc: 'Outcome progress, delivery confidence, and decision load',
    kind: 'PORTFOLIO',
    foot: ['INITIATIVES 12 / 09 ON TRACK', 'DECISIONS 03 DUE'],
    visual: `<figure class="visual-diagram" aria-label="Executive portfolio overview: Outcome progress, delivery confidence, and decision load"><svg viewBox="0 0 360 150" role="img" aria-label="Executive portfolio overview"><title>Executive portfolio overview</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">PORTFOLIO / DELIVERY SIGNAL</text><text x="341" y="22" text-anchor="end">WEEKLY REVIEW</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">OUTCOMES</text><text x="20" y="67">74%</text><text x="117" y="49">SPEND</text><text x="117" y="67">68%</text><text x="213" y="49">CONFIDENCE</text><text x="213" y="67">HIGH</text><path d="M18 77H342M18 108H342" class="svg-grid"/><text x="20" y="96">DELIVERY / 12 INITIATIVES</text><rect x="207" y="86" width="125" height="9" fill="#151a20" stroke="#59636e"/><rect x="207" y="86" width="93" height="9" fill="#a7f3c1"/><text x="20" y="126">RISKS 02 / OWNER SET</text><text x="341" y="126" text-anchor="end">NEXT GATE / 5 DAYS</text></svg><figcaption><span>MINI DASHBOARD / SAMPLE</span><span>CONTROL + TREND + CONTEXT</span></figcaption></figure>`,
  },
  {
    title: 'Assessment evidence dashboard',
    desc: 'Evidence coverage, confidence, and priority findings',
    kind: 'ASSESSMENT',
    foot: ['SOURCES 18 / 20 CHECKED', '2 GAPS / OWNER SET'],
    visual: `<figure class="visual-diagram" aria-label="Assessment evidence dashboard: Evidence coverage, confidence, and priority findings"><svg viewBox="0 0 360 150" role="img" aria-label="Assessment evidence dashboard"><title>Assessment evidence dashboard</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ASSESSMENT / EVIDENCE</text><text x="341" y="22" text-anchor="end">BASELINE / DRAFT</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">SOURCES</text><rect x="100" y="39" width="188" height="9" fill="#151a20" stroke="#59636e"/><rect x="100" y="39" width="169" height="9" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">18 / 20</text><text x="20" y="70">HIGH CONF.</text><text x="110" y="70">12 FINDINGS</text><text x="230" y="70" fill="#f0d89c">2 UNVERIFIED</text><path d="M18 80H342M18 108H342" class="svg-grid"/><text x="20" y="99">PRIORITY</text><rect x="105" y="89" width="122" height="10" fill="#f0d89c"/><text x="238" y="99">3 BOTTLENECKS</text><text x="20" y="126">NEXT / VALIDATE COST + ACCESS OWNERS</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Assessment decision cockpit',
    desc: 'Risk, impact, and decision readiness across options',
    kind: 'ASSESSMENT',
    foot: ['OPTIONS 04 SCORED', 'DECISION READY 75%'],
    visual: `<figure class="visual-diagram" aria-label="Assessment decision cockpit: Risk, impact, and decision readiness across options"><svg viewBox="0 0 360 150" role="img" aria-label="Assessment decision cockpit"><title>Assessment decision cockpit</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ASSESSMENT / OPTIONS</text><text x="341" y="22" text-anchor="end">SPONSOR / REVIEW</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">RISK</text><text x="112" y="49">IMPACT</text><text x="218" y="49">FIT</text><text x="341" y="49" text-anchor="end">EVIDENCE</text><path d="M18 56H342M18 78H342M18 100H342" class="svg-grid"/><text x="20" y="72">CURRENT</text><text x="112" y="72">HIGH</text><text x="218" y="72">LOW</text><text x="341" y="72" text-anchor="end">VERIFIED</text><text x="20" y="94">CONFIGURE</text><text x="112" y="94">MED</text><text x="218" y="94">HIGH</text><text x="341" y="94" text-anchor="end">PARTIAL</text><text x="20" y="116">REPLACE</text><text x="112" y="116">HIGH</text><text x="218" y="116">MED</text><text x="341" y="116" text-anchor="end">OPEN</text><text x="20" y="137">UNVERIFIED COST BLOCKS FINAL RECOMMENDATION</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Automation run dashboard',
    desc: 'Throughput, completion, retries, and exception queue',
    kind: 'AUTOMATION',
    foot: ['RUNS 1,284 / DAY', 'SUCCESS 98.6%'],
    visual: `<figure class="visual-diagram" aria-label="Automation run dashboard: Throughput, completion, retries, and exception queue"><svg viewBox="0 0 360 150" role="img" aria-label="Automation run dashboard"><title>Automation run dashboard</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">AUTOMATION / RUN MONITOR</text><text x="341" y="22" text-anchor="end">FLOW order-sync-v3</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="50">1,284</text><text x="20" y="64">RUNS / DAY</text><text x="133" y="50">98.6%</text><text x="133" y="64">COMPLETE</text><text x="250" y="50">18</text><text x="250" y="64">RETRIES</text><path d="M18 76H342M18 111H342" class="svg-grid"/><path d="M20 102L54 96L88 99L122 87L156 91L190 83L224 87L258 74L292 79L338 68" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="130">EXCEPTIONS / 07</text><text x="341" y="130" text-anchor="end">P95 RUN 2.4S · IDEMPOTENT</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Automation recovery desk',
    desc: 'Exception aging, retry state, and human handoff',
    kind: 'AUTOMATION',
    foot: ['QUEUE 07 / 2 AGING', 'RECOVERY OWNER SET'],
    visual: `<figure class="visual-diagram" aria-label="Automation recovery desk: Exception aging, retry state, and human handoff"><svg viewBox="0 0 360 150" role="img" aria-label="Automation recovery desk"><title>Automation recovery desk</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">AUTOMATION / RECOVERY QUEUE</text><text x="341" y="22" text-anchor="end">LAST RUN / 14:28</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">RETRYING</text><rect x="110" y="39" width="106" height="9" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">04 / BACKOFF</text><text x="20" y="70">NEEDS INPUT</text><rect x="110" y="60" width="52" height="9" fill="#f0d89c"/><text x="341" y="70" text-anchor="end">02 / OWNER</text><text x="20" y="91">STOPPED</text><rect x="110" y="81" width="25" height="9" fill="#f0a7a7"/><text x="341" y="91" text-anchor="end">01 / APPROVAL</text><path d="M18 101H342" class="svg-grid"/><text x="20" y="120">REPLAY KEY VALID</text><text x="341" y="120" text-anchor="end">AUDIT WRITTEN</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Infrastructure build board',
    desc: 'Environment readiness, dependencies, and release gates',
    kind: 'DIGITAL BUILD',
    foot: ['ENVIRONMENTS 03 / READY', 'GATES 06 / 05 PASS'],
    visual: `<figure class="visual-diagram" aria-label="Infrastructure build board: Environment readiness, dependencies, and release gates"><svg viewBox="0 0 360 150" role="img" aria-label="Infrastructure build board"><title>Infrastructure build board</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">BUILD / ENVIRONMENTS</text><text x="341" y="22" text-anchor="end">RELEASE r-026</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">DEV</text><rect x="55" y="39" width="58" height="10" fill="#a7f3c1"/><text x="122" y="49">READY</text><text x="341" y="49" text-anchor="end">API PASS</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">STAGE</text><rect x="55" y="63" width="58" height="10" fill="#a7f3c1"/><text x="122" y="73">READY</text><text x="341" y="73" text-anchor="end">CONTENT PASS</text><path d="M18 80H342" class="svg-grid"/><text x="20" y="98">PROD</text><rect x="55" y="88" width="36" height="10" fill="#f0d89c"/><text x="122" y="98">GATE</text><text x="341" y="98" text-anchor="end">OWNER REVIEW</text><path d="M18 106H342" class="svg-grid"/><text x="20" y="126">DEPENDENCIES 12 / 12 MAPPED · ROLLBACK READY</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Digital asset lifecycle desk',
    desc: 'Asset inventory, ownership, and publishing state',
    kind: 'DIGITAL BUILD',
    foot: ['ASSETS 248 / OWNED', 'PUBLISH READY 96%'],
    visual: `<figure class="visual-diagram" aria-label="Digital asset lifecycle desk: Asset inventory, ownership, and publishing state"><svg viewBox="0 0 360 150" role="img" aria-label="Digital asset lifecycle desk"><title>Digital asset lifecycle desk</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ASSET LIFECYCLE</text><text x="341" y="22" text-anchor="end">CATALOG 4.8</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="48">DESIGN</text><text x="119" y="48">248</text><text x="202" y="48">OWNER</text><text x="341" y="48" text-anchor="end">NAMED</text><path d="M18 55H342" class="svg-grid"/><text x="20" y="72">CONTENT</text><text x="119" y="72">231</text><text x="202" y="72">RIGHTS</text><text x="341" y="72" text-anchor="end">VERIFIED</text><path d="M18 79H342" class="svg-grid"/><text x="20" y="96">PUBLISHED</text><text x="119" y="96">219</text><text x="202" y="96">REVIEW</text><text x="341" y="96" text-anchor="end">12 DUE</text><path d="M18 103H342" class="svg-grid"/><text x="20" y="121">ORPHANED / 04</text><text x="341" y="121" text-anchor="end">RETIREMENT QUEUE / 03</text><text x="20" y="139">SOURCE + VERSION + DESTINATION LINKED</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'AI quality operations board',
    desc: 'Evaluation quality, latency, cost, and drift signals',
    kind: 'AI SYSTEMS',
    foot: ['EVAL 96.1 / PASS', 'DRIFT 0.6%'],
    visual: `<figure class="visual-diagram" aria-label="AI quality operations board: Evaluation quality, latency, cost, and drift signals"><svg viewBox="0 0 360 150" role="img" aria-label="AI quality operations board"><title>AI quality operations board</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">AI QUALITY OPS</text><text x="341" y="22" text-anchor="end">route-07</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">GROUNDED</text><text x="118" y="49">96.1%</text><text x="211" y="49">P95</text><text x="341" y="49" text-anchor="end">420MS</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">REFUSAL</text><text x="118" y="73">0.8%</text><text x="211" y="73">COST / 1K</text><text x="341" y="73" text-anchor="end">$0.42</text><path d="M18 80H342M18 111H342" class="svg-grid"/><path d="M20 103L63 97L106 99L149 86L192 90L235 78L278 82L338 67" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="130">EVAL SET 4.2 / 1,200 CASES</text><text x="341" y="130" text-anchor="end">GATE / MONITOR</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'AI governance control panel',
    desc: 'Human review, tool scope, and evidence coverage',
    kind: 'AI SYSTEMS',
    foot: ['HUMAN REVIEW 100%', 'TOOLS 04 / ALLOWLIST'],
    visual: `<figure class="visual-diagram" aria-label="AI governance control panel: Human review, tool scope, and evidence coverage"><svg viewBox="0 0 360 150" role="img" aria-label="AI governance control panel"><title>AI governance control panel</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">AI GOVERNANCE</text><text x="341" y="22" text-anchor="end">rev-12</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">TOOL SCOPE</text><rect x="112" y="39" width="126" height="9" fill="#17231e" stroke="#59636e"/><rect x="112" y="39" width="126" height="9" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">ALLOWLIST / 04</text><text x="20" y="70">HUMAN REVIEW</text><rect x="112" y="60" width="126" height="9" fill="#17231e" stroke="#59636e"/><rect x="112" y="60" width="126" height="9" fill="#a7f3c1"/><text x="341" y="70" text-anchor="end">HIGH IMPACT / 100%</text><path d="M18 80H342M18 108H342" class="svg-grid"/><text x="20" y="99">PROVENANCE</text><text x="135" y="99">TRACE LINKED</text><text x="341" y="99" text-anchor="end">RETENTION / 30D</text><text x="20" y="127">EVAL COVERAGE 96% · DRIFT ALERT OWNER SET</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Managed support reliability desk',
    desc: 'SLO health, incident load, and maintenance coverage',
    kind: 'MANAGED SUPPORT',
    foot: ['SLO 99.95% / ON TRACK', 'PATCH AGE P95 11D'],
    visual: `<figure class="visual-diagram" aria-label="Managed support reliability desk: SLO health, incident load, and maintenance coverage"><svg viewBox="0 0 360 150" role="img" aria-label="Managed support reliability desk"><title>Managed support reliability desk</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">SUPPORT / RELIABILITY</text><text x="341" y="22" text-anchor="end">WINDOW / 30D</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">SLO</text><text x="88" y="49">99.97%</text><text x="200" y="49">BUDGET</text><text x="341" y="49" text-anchor="end">68% LEFT</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">INCIDENTS</text><text x="112" y="73">02 / SEV-3</text><text x="244" y="73">FRT</text><text x="341" y="73" text-anchor="end">14M</text><path d="M18 80H342M18 110H342" class="svg-grid"/><path d="M20 101L58 96L96 98L134 92L172 94L210 85L248 89L286 81L338 83" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="129">COVERAGE 24×5 / ON-CALL OWNER NAMED</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Advisory decision portfolio',
    desc: 'Option evidence, sponsor approvals, and review triggers',
    kind: 'ADVISORY',
    foot: ['DECISIONS 06 / 08', '2 PILOTS / 1 DEFERRED'],
    visual: `<figure class="visual-diagram" aria-label="Advisory decision portfolio: Option evidence, sponsor approvals, and review triggers"><svg viewBox="0 0 360 150" role="img" aria-label="Advisory decision portfolio"><title>Advisory decision portfolio</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">ADVISORY / DECISIONS</text><text x="341" y="22" text-anchor="end">WEEK 49</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">APPROVED</text><rect x="114" y="39" width="102" height="9" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">03 / OWNER SET</text><text x="20" y="70">PILOT</text><rect x="114" y="60" width="68" height="9" fill="#a7f3c1"/><text x="341" y="70" text-anchor="end">02 / GATE 14D</text><text x="20" y="91">DEFERRED</text><rect x="114" y="81" width="34" height="9" fill="#f0d89c"/><text x="341" y="91" text-anchor="end">01 / SOURCE GAP</text><path d="M18 101H342" class="svg-grid"/><text x="20" y="120">EVIDENCE 92%</text><text x="341" y="120" text-anchor="end">TRIGGER / RENEWAL</text><text x="20" y="138">NO-CHANGE BASELINE INCLUDED IN EACH MEMO</text></svg><figcaption><span>SERVICE DASHBOARD / SAMPLE</span><span>OUTCOME + EVIDENCE + NEXT ACTION</span></figcaption></figure>`,
  },
  {
    title: 'Assessment to action blueprint',
    desc: 'Evidence finding flows through owner, decision, and outcome check',
    kind: 'ASSESSMENT DIAGRAM',
    foot: ['FINDING → ACTION', 'OWNER + REVIEW DATE'],
    visual: `<figure class="visual-diagram" aria-label="Assessment to action blueprint: Evidence finding flows through owner, decision, and outcome check"><svg viewBox="0 0 360 150" role="img" aria-label="Assessment to action blueprint"><title>Assessment to action blueprint</title><text x="18" y="20">ASSESSMENT / TRACEABLE CHANGE</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="48" width="70" height="44" class="svg-fill"/><rect x="112" y="48" width="70" height="44" fill="#17231e" stroke="#a7f3c1"/><rect x="206" y="48" width="62" height="44" class="svg-fill"/><rect x="292" y="48" width="58" height="44" class="svg-fill"/><text x="53" y="65" text-anchor="middle">EVIDENCE</text><text x="53" y="81" text-anchor="middle">SOURCE 08</text><text x="147" y="65" text-anchor="middle">FINDING</text><text x="147" y="81" text-anchor="middle">WAIT 2.4D</text><text x="237" y="65" text-anchor="middle">ACTION</text><text x="237" y="81" text-anchor="middle">ROUTE</text><text x="321" y="65" text-anchor="middle">CHECK</text><text x="321" y="81" text-anchor="middle">30D</text><path d="M88 70H112M182 70H206M268 70H292" class="svg-axis"/><circle cx="100" cy="70" r="3" class="svg-accent"/><circle cx="194" cy="70" r="3" class="svg-accent"/><circle cx="280" cy="70" r="3" class="svg-accent"/><text x="18" y="119">BASELINE → PRIORITY → OWNER → MEASURED OUTCOME</text><text x="18" y="139">SOURCE EVIDENCE STAYS LINKED TO THE DECISION</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Automation value loop',
    desc: 'Connect trigger, workflow, exception handling, and measured benefit',
    kind: 'AUTOMATION DIAGRAM',
    foot: ['RUNS 1.2K / DAY', 'VALUE CHECK / 30D'],
    visual: `<figure class="visual-diagram" aria-label="Automation value loop: Connect trigger, workflow, exception handling, and measured benefit"><svg viewBox="0 0 360 150" role="img" aria-label="Automation value loop"><title>Automation value loop</title><text x="18" y="20">AUTOMATION / VALUE LOOP</text><path d="M18 29H342" class="svg-grid"/><circle cx="54" cy="72" r="25" class="svg-fill"/><circle cx="143" cy="72" r="25" fill="#17231e" stroke="#a7f3c1"/><circle cx="232" cy="72" r="25" class="svg-fill"/><circle cx="321" cy="72" r="25" class="svg-fill"/><text x="54" y="69" text-anchor="middle">EVENT</text><text x="54" y="84" text-anchor="middle">ORDER</text><text x="143" y="69" text-anchor="middle">FLOW</text><text x="143" y="84" text-anchor="middle">SYNC</text><text x="232" y="69" text-anchor="middle">RECOVER</text><text x="232" y="84" text-anchor="middle">RETRY</text><text x="321" y="69" text-anchor="middle">VALUE</text><text x="321" y="84" text-anchor="middle">−35%</text><path d="M79 72H118M168 72H207M257 72H296" class="svg-axis"/><text x="18" y="119">IDEMPOTENCY KEY · RETRY LIMIT · HUMAN ESCALATION</text><text x="18" y="139">MEASURE CYCLE TIME AND EXCEPTION RATE</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Infrastructure trust zones',
    desc: 'Show public edge, application zone, data boundary, and controls',
    kind: 'DIGITAL BUILD DIAGRAM',
    foot: ['ZONES 03 / ISOLATED', 'MFA + LOGGING'],
    visual: `<figure class="visual-diagram" aria-label="Infrastructure trust zones: Show public edge, application zone, data boundary, and controls"><svg viewBox="0 0 360 150" role="img" aria-label="Infrastructure trust zones"><title>Infrastructure trust zones</title><text x="18" y="20">INFRASTRUCTURE / TRUST BOUNDARIES</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="43" width="91" height="65" class="svg-fill"/><rect x="134" y="43" width="91" height="65" fill="#17231e" stroke="#a7f3c1"/><rect x="250" y="43" width="92" height="65" class="svg-fill"/><text x="63" y="62" text-anchor="middle">EDGE</text><text x="63" y="80" text-anchor="middle">WAF · CDN</text><text x="179" y="62" text-anchor="middle">APP</text><text x="179" y="80" text-anchor="middle">API · WORKERS</text><text x="296" y="62" text-anchor="middle">DATA</text><text x="296" y="80" text-anchor="middle">PRIVATE NET</text><path d="M109 75H134M225 75H250" class="svg-axis"/><text x="121" y="66" text-anchor="middle">TLS</text><text x="237" y="66" text-anchor="middle">ACL</text><text x="18" y="128">IDENTITY · NETWORK POLICY · BACKUP · AUDIT</text><text x="18" y="144">ENVIRONMENT PARITY / DEV → STAGE → PROD</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Digital product handoff map',
    desc: 'Link design, content, build, validation, and ownership',
    kind: 'DIGITAL BUILD DIAGRAM',
    foot: ['ASSETS 248 / LINKED', 'HANDOFF 06 / 06'],
    visual: `<figure class="visual-diagram" aria-label="Digital product handoff map: Link design, content, build, validation, and ownership"><svg viewBox="0 0 360 150" role="img" aria-label="Digital product handoff map"><title>Digital product handoff map</title><text x="18" y="20">DIGITAL PRODUCT / DELIVERY HANDOFF</text><path d="M18 29H342" class="svg-grid"/><path d="M42 68H315" class="svg-axis"/><rect x="18" y="46" width="64" height="43" class="svg-fill"/><rect x="103" y="46" width="64" height="43" class="svg-fill"/><rect x="188" y="46" width="64" height="43" fill="#17231e" stroke="#a7f3c1"/><rect x="273" y="46" width="69" height="43" class="svg-fill"/><text x="50" y="64" text-anchor="middle">DESIGN</text><text x="50" y="80" text-anchor="middle">SOURCE</text><text x="135" y="64" text-anchor="middle">CONTENT</text><text x="135" y="80" text-anchor="middle">RIGHTS</text><text x="220" y="64" text-anchor="middle">BUILD</text><text x="220" y="80" text-anchor="middle">VERSION</text><text x="307" y="64" text-anchor="middle">RELEASE</text><text x="307" y="80" text-anchor="middle">OWNER</text><circle cx="92" cy="68" r="3" class="svg-accent"/><circle cx="177" cy="68" r="3" class="svg-accent"/><circle cx="262" cy="68" r="3" class="svg-accent"/><text x="18" y="119">ACCEPTANCE · ACCESSIBILITY · PUBLISH DESTINATION</text><text x="18" y="139">VERSIONED HANDOFF WITH MAINTENANCE OWNER</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'AI evaluation lifecycle',
    desc: 'Trace dataset, test run, review gate, and monitored release',
    kind: 'AI SYSTEMS DIAGRAM',
    foot: ['CASES 1,200 / VERSIONED', 'QUALITY GATE 96%'],
    visual: `<figure class="visual-diagram" aria-label="AI evaluation lifecycle: Trace dataset, test run, review gate, and monitored release"><svg viewBox="0 0 360 150" role="img" aria-label="AI evaluation lifecycle"><title>AI evaluation lifecycle</title><text x="18" y="20">AI SYSTEM / EVALUATION LIFECYCLE</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="48" width="69" height="41" class="svg-fill"/><rect x="108" y="48" width="69" height="41" class="svg-fill"/><rect x="198" y="48" width="69" height="41" fill="#17231e" stroke="#a7f3c1"/><rect x="288" y="48" width="54" height="41" class="svg-fill"/><text x="52" y="65" text-anchor="middle">DATASET</text><text x="52" y="81" text-anchor="middle">1.2K</text><text x="142" y="65" text-anchor="middle">EVAL</text><text x="142" y="81" text-anchor="middle">RUN 42</text><text x="232" y="65" text-anchor="middle">REVIEW</text><text x="232" y="81" text-anchor="middle">HUMAN</text><text x="315" y="65" text-anchor="middle">DEPLOY</text><text x="315" y="81" text-anchor="middle">CANARY</text><path d="M87 69H108M177 69H198M267 69H288" class="svg-axis"/><text x="18" y="119">QUALITY · LATENCY · COST · SAFETY · DRIFT</text><text x="18" y="139">FAIL GATE → HOLD RELEASE → ASSIGN REVIEW OWNER</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'AI authority boundary map',
    desc: 'Visualize tool permissions, human gates, and audit trace',
    kind: 'AI SYSTEMS DIAGRAM',
    foot: ['TOOLS 04 / BOUNDED', 'HUMAN GATE / REQUIRED'],
    visual: `<figure class="visual-diagram" aria-label="AI authority boundary map: Visualize tool permissions, human gates, and audit trace"><svg viewBox="0 0 360 150" role="img" aria-label="AI authority boundary map"><title>AI authority boundary map</title><text x="18" y="20">AI AUTHORITY / EXPLICIT CONTROL</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="45" width="92" height="52" class="svg-fill"/><rect x="134" y="45" width="92" height="52" fill="#17231e" stroke="#a7f3c1"/><rect x="250" y="45" width="92" height="52" fill="#241f14" stroke="#f0d89c"/><text x="64" y="64" text-anchor="middle">MODEL</text><text x="64" y="82" text-anchor="middle">PROPOSE</text><text x="180" y="64" text-anchor="middle">TOOL GATE</text><text x="180" y="82" text-anchor="middle">ALLOWLIST</text><text x="296" y="64" text-anchor="middle">HUMAN</text><text x="296" y="82" text-anchor="middle">APPROVE</text><path d="M110 71H134M226 71H250" class="svg-axis"/><text x="18" y="119">READ / WRITE SCOPE · RATE LIMIT · REVOCATION</text><text x="18" y="139">EVERY RUN HAS TRACE ID + DECISION OWNER</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Managed service review dashboard',
    desc: 'Weekly service health, commitments, and open actions',
    kind: 'MANAGED SUPPORT',
    foot: ['OBJECTIVES 05 / 05', 'ACTIONS 03 OWNED'],
    visual: `<figure class="visual-diagram" aria-label="Managed service review dashboard: Weekly service health, commitments, and open actions"><svg viewBox="0 0 360 150" role="img" aria-label="Managed service review dashboard"><title>Managed service review dashboard</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">MANAGED SERVICE / WEEKLY REVIEW</text><text x="341" y="22" text-anchor="end">WEEK 49</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">SLO</text><text x="82" y="49">99.97%</text><text x="185" y="49">INCIDENTS</text><text x="341" y="49" text-anchor="end">02 / CLOSED</text><path d="M18 56H342" class="svg-grid"/><text x="20" y="73">PATCHES</text><text x="82" y="73">17 / 18</text><text x="185" y="73">BACKUP TEST</text><text x="341" y="73" text-anchor="end">PASS</text><path d="M18 80H342M18 109H342" class="svg-grid"/><path d="M20 101L58 96L96 98L134 89L172 92L210 82L248 85L286 75L338 79" fill="none" stroke="#a7f3c1" stroke-width="2"/><text x="20" y="128">CAPACITY 78% / WITHIN AGREED LIMITS</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Service outcome scorecard',
    desc: 'Track committed outcomes, evidence, and owner actions',
    kind: 'CROSS-SERVICE DASH',
    foot: ['OUTCOMES 08 / 10 ON TRACK', 'REVIEW 30D'],
    visual: `<figure class="visual-diagram" aria-label="Service outcome scorecard: Track committed outcomes, evidence, and owner actions"><svg viewBox="0 0 360 150" role="img" aria-label="Service outcome scorecard"><title>Service outcome scorecard</title><rect x="8" y="8" width="344" height="134" class="svg-fill"/><text x="18" y="22">SERVICE OUTCOMES / SCORECARD</text><text x="341" y="22" text-anchor="end">PORTFOLIO / Q4</text><path d="M18 29H342" class="svg-grid"/><text x="20" y="49">ASSESS</text><rect x="91" y="39" width="122" height="9" fill="#a7f3c1"/><text x="341" y="49" text-anchor="end">4 / 4 EVIDENCE</text><text x="20" y="70">AUTOMATE</text><rect x="91" y="60" width="91" height="9" fill="#a7f3c1"/><text x="341" y="70" text-anchor="end">3 / 4 VALUE</text><text x="20" y="91">BUILD + AI</text><rect x="91" y="81" width="108" height="9" fill="#a7f3c1"/><text x="341" y="91" text-anchor="end">4 / 5 GATES</text><path d="M18 101H342" class="svg-grid"/><text x="20" y="120">SUPPORT / 99.97% SLO</text><text x="341" y="120" text-anchor="end">ADVISORY / 02 DECISIONS</text><text x="20" y="138">NEXT REVIEW DATE + ACCOUNTABLE SPONSOR NAMED</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Advisory option decision tree',
    desc: 'Compare no-change, pilot, phased rollout, and defer routes',
    kind: 'ADVISORY DIAGRAM',
    foot: ['OPTIONS 04 / COMPARED', 'OPEN EVIDENCE / 02'],
    visual: `<figure class="visual-diagram" aria-label="Advisory option decision tree: Compare no-change, pilot, phased rollout, and defer routes"><svg viewBox="0 0 360 150" role="img" aria-label="Advisory option decision tree"><title>Advisory option decision tree</title><text x="18" y="20">ADVISORY / DECISION ROUTES</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="57" width="76" height="38" class="svg-fill"/><text x="56" y="73" text-anchor="middle">EVIDENCE</text><text x="56" y="87" text-anchor="middle">READY?</text><path d="M94 76H132M132 47V112M132 47H170M132 76H170M132 112H170" class="svg-axis"/><rect x="170" y="34" width="83" height="27" fill="#17231e" stroke="#a7f3c1"/><rect x="170" y="65" width="83" height="27" class="svg-fill"/><rect x="170" y="101" width="83" height="27" fill="#241f14" stroke="#f0d89c"/><text x="211" y="52" text-anchor="middle">PILOT</text><text x="211" y="83" text-anchor="middle">PHASED</text><text x="211" y="119" text-anchor="middle">DEFER</text><text x="267" y="52">SPONSOR</text><text x="267" y="83">GATE SET</text><text x="267" y="119">GAP OPEN</text><text x="18" y="145">NO-CHANGE BASELINE REMAINS A VALID OPTION</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Managed coverage boundary map',
    desc: 'Service hours, escalation path, capacity limit, and client handoff',
    kind: 'MANAGED SUPPORT DIAGRAM',
    foot: ['COVERAGE 24×5', 'ESCALATION OWNER NAMED'],
    visual: `<figure class="visual-diagram" aria-label="Managed coverage boundary map: Service hours, escalation path, capacity limit, and client handoff"><svg viewBox="0 0 360 150" role="img" aria-label="Managed coverage boundary map"><title>Managed coverage boundary map</title><text x="18" y="20">MANAGED SUPPORT / COVERAGE BOUNDARY</text><path d="M18 29H342" class="svg-grid"/><rect x="18" y="45" width="100" height="58" class="svg-fill"/><rect x="130" y="45" width="100" height="58" fill="#17231e" stroke="#a7f3c1"/><rect x="242" y="45" width="100" height="58" class="svg-fill"/><text x="68" y="65" text-anchor="middle">MONITOR</text><text x="68" y="83" text-anchor="middle">ALERT / TRIAGE</text><text x="180" y="65" text-anchor="middle">SUPPORT</text><text x="180" y="83" text-anchor="middle">AGREED HOURS</text><text x="292" y="65" text-anchor="middle">CLIENT</text><text x="292" y="83" text-anchor="middle">APPROVE / EXECUTE</text><path d="M118 74H130M230 74H242" class="svg-axis"/><text x="18" y="122">SEVERITY ROUTE · QUEUE CAP · THIRD-PARTY COSTS</text><text x="18" y="141">OUT-OF-SCOPE WORK → EXPLICIT CHANGE APPROVAL</text></svg><figcaption><span>SERVICE VISUAL / SAMPLE</span><span>OWNER + EVIDENCE + OUTCOME</span></figcaption></figure>`,
  },
  {
    title: 'Assessment maturity profile',
    desc: 'Compare baseline strength across service capability domains',
    kind: 'ASSESSMENT CHART',
    foot: ['PROFILE / 06 DOMAINS', 'EVIDENCE WEIGHTED'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Assessment maturity profile: Compare baseline strength across service capability domains"><svg viewBox="0 0 360 195" role="img" aria-label="Assessment maturity profile"><title>Assessment maturity profile</title><g class="svg-grid"><polygon points="180,28 247,57 247,125 180,158 113,125 113,57"/><polygon points="180,48 226,68 226,114 180,137 134,114 134,68"/><polygon points="180,68 205,78 205,103 180,116 155,103 155,78"/><path d="M180 92V28M180 92L247 57M180 92L247 125M180 92L180 158M180 92L113 125M180 92L113 57"/></g><polygon points="180,45 225,68 215,110 180,132 140,112 151,77" fill="#a7f3c1" fill-opacity=".15" stroke="#a7f3c1" stroke-width="2"/><g class="svg-accent"><circle cx="180" cy="45" r="3"/><circle cx="225" cy="68" r="3"/><circle cx="215" cy="110" r="3"/><circle cx="180" cy="132" r="3"/><circle cx="140" cy="112" r="3"/><circle cx="151" cy="77" r="3"/></g><text x="180" y="16" text-anchor="middle">RELIABILITY</text><text x="254" y="55">SECURITY</text><text x="254" y="130">DATA</text><text x="180" y="177" text-anchor="middle">OPERATIONS</text><text x="43" y="130">COST</text><text x="45" y="55">INTEGRATION</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Assessment priority matrix',
    desc: 'Place findings by impact and evidence confidence',
    kind: 'ASSESSMENT CHART',
    foot: ['FINDINGS / 12 SCORED', '4 PRIORITY ITEMS'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Assessment priority matrix: Place findings by impact and evidence confidence"><svg viewBox="0 0 360 195" role="img" aria-label="Assessment priority matrix"><title>Assessment priority matrix</title><g class="svg-grid"><path d="M58 30V158H344M58 126H344M58 94H344M58 62H344M154 30V158M249 30V158"/></g><path d="M58 158H344M58 158V30" class="svg-axis"/><text x="60" y="177">LOW IMPACT</text><text x="344" y="177" text-anchor="end">HIGH IMPACT</text><text x="16" y="100" transform="rotate(-90 16 100)" text-anchor="middle">EVIDENCE CONFIDENCE</text><circle cx="296" cy="53" r="9" class="svg-warn"/><text x="308" y="50">ACCESS</text><circle cx="224" cy="85" r="7" class="svg-accent"/><text x="234" y="88">QUEUE</text><circle cx="126" cy="120" r="6" class="svg-muted"/><text x="136" y="123">BACKUP</text><circle cx="283" cy="132" r="8" class="svg-warn"/><text x="294" y="136">COST</text><text x="62" y="22">HIGH CONFIDENCE ↑ / BUBBLE SIZE = REWORK DAYS</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Automation throughput trend',
    desc: 'Track completed work, retries, and manual fallback over time',
    kind: 'AUTOMATION CHART',
    foot: ['RUNS / HOUR', 'RETRY RATE 1.4%'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Automation throughput trend: Track completed work, retries, and manual fallback over time"><svg viewBox="0 0 360 195" role="img" aria-label="Automation throughput trend"><title>Automation throughput trend</title><g class="svg-grid"><path d="M48 28V155H344M48 123H344M48 91H344M48 59H344M48 28H344"/></g><path d="M48 155H344M48 155V28" class="svg-axis"/><path d="M58 132L102 119L146 126L190 94L234 101L278 73L332 61V155H58Z" fill="#a7f3c1" fill-opacity=".12"/><path d="M58 132L102 119L146 126L190 94L234 101L278 73L332 61" fill="none" stroke="#a7f3c1" stroke-width="2"/><path d="M58 147L102 143L146 145L190 138L234 140L278 132L332 135" fill="none" stroke="#f0d89c" stroke-width="1.5"/><text x="58" y="174">08:00</text><text x="152" y="174">12:00</text><text x="247" y="174">16:00</text><text x="344" y="174" text-anchor="end">20:00</text><text x="55" y="18">COMPLETED RUNS</text><text x="232" y="18" fill="#f0d89c">RETRIES</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Automation exception Pareto',
    desc: 'Find recurring failure classes driving recovery workload',
    kind: 'AUTOMATION CHART',
    foot: ['EXCEPTIONS / 30D', 'TOP 3 = 78%'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Automation exception Pareto: Find recurring failure classes driving recovery workload"><svg viewBox="0 0 360 195" role="img" aria-label="Automation exception Pareto"><title>Automation exception Pareto</title><g class="svg-grid"><path d="M50 30V157H344M50 125H344M50 93H344M50 61H344"/></g><path d="M50 157H344M50 157V30" class="svg-axis"/><rect x="72" y="53" width="32" height="104" fill="#f0d89c"/><rect x="132" y="77" width="32" height="80" fill="#a7f3c1"/><rect x="192" y="99" width="32" height="58" fill="#a7f3c1"/><rect x="252" y="119" width="32" height="38" fill="#717b86"/><rect x="312" y="137" width="22" height="20" fill="#717b86"/><path d="M88 45L148 68L208 90L268 111L323 129" fill="none" stroke="#f0d89c" stroke-width="2"/><circle cx="88" cy="45" r="3" class="svg-warn"/><circle cx="148" cy="68" r="3" class="svg-warn"/><circle cx="208" cy="90" r="3" class="svg-warn"/><text x="88" y="174" text-anchor="middle">TIMEOUT</text><text x="148" y="174" text-anchor="middle">AUTH</text><text x="208" y="174" text-anchor="middle">SCHEMA</text><text x="268" y="174" text-anchor="middle">RATE</text><text x="323" y="174" text-anchor="middle">OTHER</text><text x="56" y="20">COUNT BY FAILURE / CUMULATIVE SHARE</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Infrastructure dependency heatmap',
    desc: 'Map service coupling across network and runtime boundaries',
    kind: 'DIGITAL BUILD CHART',
    foot: ['DEPENDENCIES / 24', '4 HIGH COUPLING'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Infrastructure dependency heatmap: Map service coupling across network and runtime boundaries"><svg viewBox="0 0 360 195" role="img" aria-label="Infrastructure dependency heatmap"><title>Infrastructure dependency heatmap</title><text x="18" y="28">EDGE</text><text x="91" y="28">API</text><text x="159" y="28">DATA</text><text x="228" y="28">IDENTITY</text><text x="310" y="28">VENDOR</text><text x="10" y="58">WEB</text><text x="10" y="88">JOBS</text><text x="10" y="118">ADMIN</text><text x="10" y="148">REPORTS</text><g class="svg-grid"><path d="M58 35H344M58 65H344M58 95H344M58 125H344M58 155H344"/></g><rect x="64" y="40" width="40" height="19" fill="#a7f3c1" fill-opacity=".7"/><rect x="119" y="40" width="40" height="19" fill="#a7f3c1" fill-opacity=".8"/><rect x="174" y="40" width="40" height="19" fill="#f0d89c" fill-opacity=".8"/><rect x="229" y="40" width="40" height="19" fill="#a7f3c1" fill-opacity=".55"/><rect x="284" y="40" width="40" height="19" fill="#717b86"/><rect x="64" y="70" width="40" height="19" fill="#717b86"/><rect x="119" y="70" width="40" height="19" fill="#a7f3c1" fill-opacity=".8"/><rect x="174" y="70" width="40" height="19" fill="#a7f3c1" fill-opacity=".6"/><rect x="229" y="70" width="40" height="19" fill="#f0d89c" fill-opacity=".7"/><rect x="284" y="70" width="40" height="19" fill="#717b86"/><rect x="64" y="100" width="40" height="19" fill="#717b86"/><rect x="119" y="100" width="40" height="19" fill="#a7f3c1" fill-opacity=".5"/><rect x="174" y="100" width="40" height="19" fill="#717b86"/><rect x="229" y="100" width="40" height="19" fill="#a7f3c1" fill-opacity=".8"/><rect x="284" y="100" width="40" height="19" fill="#f0d89c"/><rect x="64" y="130" width="40" height="19" fill="#717b86"/><rect x="119" y="130" width="40" height="19" fill="#a7f3c1" fill-opacity=".55"/><rect x="174" y="130" width="40" height="19" fill="#f0d89c"/><rect x="229" y="130" width="40" height="19" fill="#717b86"/><rect x="284" y="130" width="40" height="19" fill="#a7f3c1" fill-opacity=".7"/><text x="344" y="178" text-anchor="end">LOW ───── HIGH COUPLING</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Release lead-time control chart',
    desc: 'See deployment time and change failure signals by release',
    kind: 'DIGITAL BUILD CHART',
    foot: ['RELEASES / 12', 'MEDIAN LEAD 3.2D'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Release lead-time control chart: See deployment time and change failure signals by release"><svg viewBox="0 0 360 195" role="img" aria-label="Release lead-time control chart"><title>Release lead-time control chart</title><g class="svg-grid"><path d="M42 30V154H344M42 123H344M42 92H344M42 61H344M42 30H344"/></g><path d="M42 154H344M42 154V30" class="svg-axis"/><path d="M42 78H344" stroke="#f0d89c" stroke-dasharray="5 4"/><text x="44" y="71">TARGET 4D</text><polyline points="55,116 80,99 105,108 130,74 155,92 180,83 205,104 230,66 255,88 280,72 305,95 333,61" fill="none" stroke="#a7f3c1" stroke-width="2"/><g class="svg-accent"><circle cx="55" cy="116" r="3"/><circle cx="80" cy="99" r="3"/><circle cx="105" cy="108" r="3"/><circle cx="130" cy="74" r="3"/><circle cx="155" cy="92" r="3"/><circle cx="180" cy="83" r="3"/><circle cx="205" cy="104" r="3"/><circle cx="230" cy="66" r="3"/><circle cx="255" cy="88" r="3"/><circle cx="280" cy="72" r="3"/><circle cx="305" cy="95" r="3"/><circle cx="333" cy="61" r="3"/></g><text x="55" y="174">R01</text><text x="180" y="174" text-anchor="middle">R06</text><text x="333" y="174" text-anchor="end">R12</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'AI task quality comparison',
    desc: 'Compare groundedness, task success, and review rates by workflow',
    kind: 'AI SYSTEMS CHART',
    foot: ['EVAL SET / 4 TASKS', 'SAMPLE N = 1,200'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="AI task quality comparison: Compare groundedness, task success, and review rates by workflow"><svg viewBox="0 0 360 195" role="img" aria-label="AI task quality comparison"><title>AI task quality comparison</title><text x="18" y="25">TASK</text><text x="147" y="25">SUCCESS</text><text x="232" y="25">GROUND</text><text x="341" y="25" text-anchor="end">REVIEW</text><g class="svg-grid"><path d="M18 33H342M18 63H342M18 93H342M18 123H342M18 153H342"/></g><text x="18" y="54">RETRIEVE</text><rect x="147" y="42" width="55" height="9" fill="#a7f3c1"/><text x="212" y="52">94%</text><rect x="232" y="42" width="68" height="9" fill="#a7f3c1"/><text x="341" y="52" text-anchor="end">08%</text><text x="18" y="84">CLASSIFY</text><rect x="147" y="72" width="59" height="9" fill="#a7f3c1"/><text x="212" y="82">97%</text><rect x="232" y="72" width="66" height="9" fill="#a7f3c1"/><text x="341" y="82" text-anchor="end">04%</text><text x="18" y="114">SUMMARIZE</text><rect x="147" y="102" width="52" height="9" fill="#f0d89c"/><text x="212" y="112">89%</text><rect x="232" y="102" width="61" height="9" fill="#f0d89c"/><text x="341" y="112" text-anchor="end">13%</text><text x="18" y="144">EXTRACT</text><rect x="147" y="132" width="58" height="9" fill="#a7f3c1"/><text x="212" y="142">96%</text><rect x="232" y="132" width="67" height="9" fill="#a7f3c1"/><text x="341" y="142" text-anchor="end">05%</text><text x="10" y="178">THRESHOLD BY TASK · REVIEW FAILURES BEFORE PROMOTION</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'AI latency distribution',
    desc: 'View response-time spread, percentile cutoffs, and service target',
    kind: 'AI SYSTEMS CHART',
    foot: ['P95 1.8S', 'TARGET 2.0S'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="AI latency distribution: View response-time spread, percentile cutoffs, and service target"><svg viewBox="0 0 360 195" role="img" aria-label="AI latency distribution"><title>AI latency distribution</title><g class="svg-grid"><path d="M42 30V155H344M42 124H344M42 93H344M42 62H344M42 30H344"/></g><path d="M42 155H344M42 155V30" class="svg-axis"/><rect x="58" y="134" width="27" height="21" fill="#717b86"/><rect x="92" y="111" width="27" height="44" fill="#a7f3c1"/><rect x="126" y="76" width="27" height="79" fill="#a7f3c1"/><rect x="160" y="48" width="27" height="107" fill="#a7f3c1"/><rect x="194" y="70" width="27" height="85" fill="#a7f3c1"/><rect x="228" y="100" width="27" height="55" fill="#f0d89c"/><rect x="262" y="124" width="27" height="31" fill="#f0d89c"/><rect x="296" y="139" width="27" height="16" fill="#717b86"/><path d="M251 30V155" stroke="#f0d89c" stroke-dasharray="5 4"/><text x="255" y="43">P95</text><text x="57" y="174">0</text><text x="112" y="174">0.5</text><text x="174" y="174">1.0</text><text x="234" y="174">1.5</text><text x="344" y="174" text-anchor="end">SECONDS</text><text x="44" y="19">REQUEST COUNT / 15 MIN</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Managed support SLO burn chart',
    desc: 'Compare rolling error-budget burn to the agreed service objective',
    kind: 'MANAGED SUPPORT CHART',
    foot: ['ERROR BUDGET 68% LEFT', 'WINDOW / 30D'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Managed support SLO burn chart: Compare rolling error-budget burn to the agreed service objective"><svg viewBox="0 0 360 195" role="img" aria-label="Managed support SLO burn chart"><title>Managed support SLO burn chart</title><g class="svg-grid"><path d="M48 30V155H344M48 124H344M48 93H344M48 62H344M48 30H344"/></g><path d="M48 155H344M48 155V30" class="svg-axis"/><path d="M48 66H344" stroke="#f0d89c" stroke-dasharray="5 4"/><text x="51" y="58">BURN LIMIT</text><polyline points="55,126 82,118 109,131 136,98 163,109 190,82 217,91 244,68 271,85 298,59 329,76" fill="none" stroke="#a7f3c1" stroke-width="2"/><g class="svg-accent"><circle cx="55" cy="126" r="3"/><circle cx="109" cy="131" r="3"/><circle cx="163" cy="109" r="3"/><circle cx="217" cy="91" r="3"/><circle cx="271" cy="85" r="3"/><circle cx="329" cy="76" r="3"/></g><text x="55" y="174">D01</text><text x="150" y="174">D10</text><text x="245" y="174">D20</text><text x="330" y="174" text-anchor="end">D30</text><text x="48" y="19">DAILY BURN / TARGET LINE</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Advisory lifecycle cost tornado',
    desc: 'Show the assumptions with the greatest effect on total option cost',
    kind: 'ADVISORY CHART',
    foot: ['12–36 MONTH RANGE', 'NO-CHANGE INCLUDED'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Advisory lifecycle cost tornado: Show the assumptions with the greatest effect on total option cost"><svg viewBox="0 0 360 195" role="img" aria-label="Advisory lifecycle cost tornado"><title>Advisory lifecycle cost tornado</title><text x="18" y="25">COST DRIVER</text><text x="344" y="25" text-anchor="end">LOWER ← BASE → HIGHER</text><g class="svg-grid"><path d="M18 34H342M18 64H342M18 94H342M18 124H342M18 154H342M184 34V154"/></g><text x="18" y="55">LICENSE</text><rect x="145" y="41" width="39" height="12" fill="#717b86"/><rect x="184" y="41" width="104" height="12" fill="#f0d89c"/><text x="18" y="85">MIGRATION</text><rect x="105" y="71" width="79" height="12" fill="#717b86"/><rect x="184" y="71" width="72" height="12" fill="#a7f3c1"/><text x="18" y="115">SUPPORT</text><rect x="155" y="101" width="29" height="12" fill="#717b86"/><rect x="184" y="101" width="88" height="12" fill="#f0d89c"/><text x="18" y="145">TRAINING</text><rect x="164" y="131" width="20" height="12" fill="#717b86"/><rect x="184" y="131" width="52" height="12" fill="#a7f3c1"/><text x="184" y="178" text-anchor="middle">ILLUSTRATIVE TOTAL COST / DEFINED HORIZON</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>COMPARE SIGNALS, NOT PROMISES</span></figcaption></figure>`,
  },
  {
    title: 'Assessment evidence closure curve',
    desc: 'Measure verified evidence accumulating through discovery and validation',
    kind: 'ASSESSMENT CHART',
    foot: ['EVIDENCE 90% VERIFIED', 'GAPS 02 / OWNED'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Assessment evidence closure curve: Measure verified evidence accumulating through discovery and validation"><svg viewBox="0 0 360 195" role="img" aria-label="Assessment evidence closure curve"><title>Assessment evidence closure curve</title><g class="svg-grid"><path d="M48 30V155H344M48 124H344M48 93H344M48 62H344M48 30H344"/></g><path d="M48 155H344M48 155V30" class="svg-axis"/><path d="M58 145L101 132L144 111L187 93L230 72L273 58L332 43" fill="none" stroke="#a7f3c1" stroke-width="2"/><path d="M58 145L101 128L144 108L187 84L230 68L273 48L332 32" fill="none" stroke="#717b86" stroke-dasharray="4 3"/><g class="svg-accent"><circle cx="101" cy="132" r="3"/><circle cx="187" cy="93" r="3"/><circle cx="273" cy="58" r="3"/></g><text x="58" y="174">SCOPE</text><text x="147" y="174">INTERVIEWS</text><text x="247" y="174">VERIFY</text><text x="344" y="174" text-anchor="end">CLOSE</text><text x="48" y="18">VERIFIED / EXPECTED</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Assessment remediation burn-down',
    desc: 'Track open findings by severity through accepted remediation',
    kind: 'ASSESSMENT CHART',
    foot: ['OPEN FINDINGS 12 → 03', 'REVIEW / WEEKLY'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Assessment remediation burn-down: Track open findings by severity through accepted remediation"><svg viewBox="0 0 360 195" role="img" aria-label="Assessment remediation burn-down"><title>Assessment remediation burn-down</title><g class="svg-grid"><path d="M48 30V155H344M48 124H344M48 93H344M48 62H344M48 30H344"/></g><path d="M48 155H344M48 155V30" class="svg-axis"/><polyline points="58,42 103,55 148,64 193,87 238,101 283,119 333,137" fill="none" stroke="#a7f3c1" stroke-width="2"/><polyline points="58,79 103,88 148,97 193,110 238,119 283,129 333,139" fill="none" stroke="#f0d89c" stroke-width="1.5"/><g class="svg-accent"><circle cx="58" cy="42" r="3"/><circle cx="148" cy="64" r="3"/><circle cx="238" cy="101" r="3"/><circle cx="333" cy="137" r="3"/></g><text x="58" y="174">W1</text><text x="148" y="174">W3</text><text x="238" y="174">W5</text><text x="333" y="174" text-anchor="end">W7</text><text x="48" y="18">OPEN ITEMS / HIGH SEVERITY</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Automation value realization bridge',
    desc: 'Break down time saved from baseline to verified net benefit',
    kind: 'AUTOMATION CHART',
    foot: ['NET / 142 HOURS', 'PER MONTH / EXAMPLE'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Automation value realization bridge: Break down time saved from baseline to verified net benefit"><svg viewBox="0 0 360 195" role="img" aria-label="Automation value realization bridge"><title>Automation value realization bridge</title><g class="svg-grid"><path d="M42 30V155H344M42 124H344M42 93H344M42 62H344M42 30H344"/></g><path d="M42 155H344M42 155V30" class="svg-axis"/><rect x="61" y="48" width="42" height="107" fill="#717b86"/><rect x="119" y="48" width="42" height="35" fill="#a7f3c1"/><path d="M103 83H119" stroke="#59636e"/><rect x="177" y="83" width="42" height="21" fill="#a7f3c1"/><path d="M161 104H177" stroke="#59636e"/><rect x="235" y="94" width="42" height="10" fill="#f0d89c"/><path d="M219 94H235" stroke="#59636e"/><rect x="293" y="94" width="42" height="61" fill="#a7f3c1"/><path d="M277 94H293" stroke="#59636e"/><text x="82" y="174" text-anchor="middle">BASE</text><text x="140" y="174" text-anchor="middle">WAIT</text><text x="198" y="174" text-anchor="middle">REWORK</text><text x="256" y="174" text-anchor="middle">OPS</text><text x="314" y="174" text-anchor="middle">NET</text><text x="48" y="18">HOURS RECOVERED / MONTH</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Automation cohort reliability grid',
    desc: 'Compare completion quality by run cohort and workflow stage',
    kind: 'AUTOMATION CHART',
    foot: ['COHORTS 05 / 95%+', 'RETRY OUTLIER / C4'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Automation cohort reliability grid: Compare completion quality by run cohort and workflow stage"><svg viewBox="0 0 360 195" role="img" aria-label="Automation cohort reliability grid"><title>Automation cohort reliability grid</title><text x="86" y="29" text-anchor="middle">TRIG</text><text x="141" y="29" text-anchor="middle">VALID</text><text x="196" y="29" text-anchor="middle">RUN</text><text x="251" y="29" text-anchor="middle">CHECK</text><text x="306" y="29" text-anchor="middle">END</text><text x="18" y="58">C1</text><text x="18" y="84">C2</text><text x="18" y="110">C3</text><text x="18" y="136">C4</text><text x="18" y="162">C5</text><g class="svg-grid"><path d="M58 35H344M58 63H344M58 89H344M58 115H344M58 141H344M58 167H344"/></g><rect x="62" y="39" width="48" height="20" fill="#a7f3c1"/><rect x="117" y="39" width="48" height="20" fill="#a7f3c1"/><rect x="172" y="39" width="48" height="20" fill="#a7f3c1"/><rect x="227" y="39" width="48" height="20" fill="#a7f3c1"/><rect x="282" y="39" width="48" height="20" fill="#a7f3c1"/><rect x="62" y="65" width="48" height="20" fill="#a7f3c1"/><rect x="117" y="65" width="48" height="20" fill="#a7f3c1"/><rect x="172" y="65" width="48" height="20" fill="#f0d89c"/><rect x="227" y="65" width="48" height="20" fill="#a7f3c1"/><rect x="282" y="65" width="48" height="20" fill="#a7f3c1"/><rect x="62" y="91" width="48" height="20" fill="#a7f3c1"/><rect x="117" y="91" width="48" height="20" fill="#a7f3c1"/><rect x="172" y="91" width="48" height="20" fill="#a7f3c1"/><rect x="227" y="91" width="48" height="20" fill="#a7f3c1"/><rect x="282" y="91" width="48" height="20" fill="#a7f3c1"/><rect x="62" y="117" width="48" height="20" fill="#a7f3c1"/><rect x="117" y="117" width="48" height="20" fill="#f0d89c"/><rect x="172" y="117" width="48" height="20" fill="#f0a7a7"/><rect x="227" y="117" width="48" height="20" fill="#f0d89c"/><rect x="282" y="117" width="48" height="20" fill="#a7f3c1"/><rect x="62" y="143" width="48" height="20" fill="#a7f3c1"/><rect x="117" y="143" width="48" height="20" fill="#a7f3c1"/><rect x="172" y="143" width="48" height="20" fill="#a7f3c1"/><rect x="227" y="143" width="48" height="20" fill="#a7f3c1"/><rect x="282" y="143" width="48" height="20" fill="#a7f3c1"/><text x="58" y="185">GREEN ≥ 95% · AMBER RETRY · RED REVIEW</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Infrastructure migration critical path',
    desc: 'Sequence prerequisites, migration waves, and validation gates',
    kind: 'DIGITAL BUILD CHART',
    foot: ['WAVE 02 / IN PROGRESS', 'ROLLBACK GATE / READY'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Infrastructure migration critical path: Sequence prerequisites, migration waves, and validation gates"><svg viewBox="0 0 360 195" role="img" aria-label="Infrastructure migration critical path"><title>Infrastructure migration critical path</title><g class="svg-grid"><path d="M104 34H344M104 64H344M104 94H344M104 124H344M104 154H344M104 34V154M164 34V154M224 34V154M284 34V154M344 34V154"/></g><text x="18" y="54">NETWORK</text><text x="18" y="84">DATA COPY</text><text x="18" y="114">CUTOVER</text><text x="18" y="144">VERIFY</text><rect x="108" y="41" width="98" height="15" fill="#a7f3c1"/><rect x="169" y="71" width="117" height="15" fill="#a7f3c1"/><rect x="230" y="101" width="72" height="15" fill="#f0d89c"/><rect x="290" y="131" width="48" height="15" fill="#717b86"/><path d="M206 49L169 79M286 79L230 109M302 109L290 139" fill="none" stroke="#717b86" stroke-dasharray="3 3"/><text x="104" y="176">01</text><text x="164" y="176">03</text><text x="224" y="176">05</text><text x="284" y="176">07</text><text x="344" y="176" text-anchor="end">09</text><text x="344" y="19" text-anchor="end">DAY / WAVE WINDOW</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Digital asset publication funnel',
    desc: 'Track readiness from source-approved asset to live destination',
    kind: 'DIGITAL BUILD CHART',
    foot: ['PUBLISHED 219 / 248', '12 REVIEW DUE'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Digital asset publication funnel: Track readiness from source-approved asset to live destination"><svg viewBox="0 0 360 195" role="img" aria-label="Digital asset publication funnel"><title>Digital asset publication funnel</title><g class="svg-grid"><path d="M48 30V155H344M48 124H344M48 93H344M48 62H344M48 30H344"/></g><path d="M48 155H344M48 155V30" class="svg-axis"/><path d="M72 42H320L287 70H105ZM105 72H287L257 99H135ZM135 101H257L230 128H162Z" fill="#a7f3c1" fill-opacity=".2" stroke="#a7f3c1"/><path d="M72 56H320M105 85H287M135 114H257" stroke="#59636e"/><text x="196" y="53" text-anchor="middle">SOURCE / 248</text><text x="196" y="82" text-anchor="middle">RIGHTS / 231</text><text x="196" y="112" text-anchor="middle">READY / 224</text><text x="196" y="145" text-anchor="middle">PUBLISHED / 219</text><text x="48" y="18">VERSIONED ASSETS / APPROVED CHANNELS</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'AI regression coverage matrix',
    desc: 'Find quality regressions by task and evaluation dimension',
    kind: 'AI SYSTEMS CHART',
    foot: ['CASES 1,200 / VERSIONED', 'REGRESSION 02 CELLS'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="AI regression coverage matrix: Find quality regressions by task and evaluation dimension"><svg viewBox="0 0 360 195" role="img" aria-label="AI regression coverage matrix"><title>AI regression coverage matrix</title><text x="18" y="29">TASK</text><text x="116" y="29">GROUND</text><text x="178" y="29">SAFETY</text><text x="239" y="29">FORMAT</text><text x="321" y="29" text-anchor="end">COST</text><text x="18" y="59">RETRIEVE</text><text x="18" y="87">CLASSIFY</text><text x="18" y="115">SUMMARIZE</text><text x="18" y="143">EXTRACT</text><g class="svg-grid"><path d="M98 35H342M98 64H342M98 92H342M98 120H342M98 148H342"/></g><rect x="108" y="39" width="43" height="20" fill="#a7f3c1"/><rect x="168" y="39" width="43" height="20" fill="#a7f3c1"/><rect x="228" y="39" width="43" height="20" fill="#f0d89c"/><rect x="288" y="39" width="43" height="20" fill="#a7f3c1"/><rect x="108" y="67" width="43" height="20" fill="#a7f3c1"/><rect x="168" y="67" width="43" height="20" fill="#a7f3c1"/><rect x="228" y="67" width="43" height="20" fill="#a7f3c1"/><rect x="288" y="67" width="43" height="20" fill="#a7f3c1"/><rect x="108" y="95" width="43" height="20" fill="#f0d89c"/><rect x="168" y="95" width="43" height="20" fill="#a7f3c1"/><rect x="228" y="95" width="43" height="20" fill="#f0a7a7"/><rect x="288" y="95" width="43" height="20" fill="#a7f3c1"/><rect x="108" y="123" width="43" height="20" fill="#a7f3c1"/><rect x="168" y="123" width="43" height="20" fill="#a7f3c1"/><rect x="228" y="123" width="43" height="20" fill="#a7f3c1"/><rect x="288" y="123" width="43" height="20" fill="#a7f3c1"/><text x="98" y="178">GREEN PASS · AMBER WATCH · RED FAIL</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'AI calibration reliability curve',
    desc: 'Compare expected confidence with observed answer correctness',
    kind: 'AI SYSTEMS CHART',
    foot: ['CALIBRATION ERROR 0.04', 'REVIEW / SUMMARIZE'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="AI calibration reliability curve: Compare expected confidence with observed answer correctness"><svg viewBox="0 0 360 195" role="img" aria-label="AI calibration reliability curve"><title>AI calibration reliability curve</title><g class="svg-grid"><path d="M58 30V155H344M58 124H344M58 93H344M58 62H344M58 30H344"/></g><path d="M58 155H344M58 155V30" class="svg-axis"/><path d="M58 155L344 30" stroke="#717b86" stroke-dasharray="4 4"/><polyline points="58,148 104,132 150,109 196,91 242,72 288,47 344,35" fill="none" stroke="#a7f3c1" stroke-width="2"/><g class="svg-accent"><circle cx="58" cy="148" r="3"/><circle cx="104" cy="132" r="3"/><circle cx="150" cy="109" r="3"/><circle cx="196" cy="91" r="3"/><circle cx="242" cy="72" r="3"/><circle cx="288" cy="47" r="3"/><circle cx="344" cy="35" r="3"/></g><text x="58" y="174">0</text><text x="201" y="174" text-anchor="middle">0.5</text><text x="344" y="174" text-anchor="end">1.0</text><text x="58" y="19">EXPECTED VS OBSERVED</text><text x="18" y="94" transform="rotate(-90 18 94)" text-anchor="middle">OBSERVED ACCURACY</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Managed maintenance coverage calendar',
    desc: 'See patch, backup, and review coverage across the service month',
    kind: 'MANAGED SUPPORT CHART',
    foot: ['PATCH 17 / 18', 'BACKUP TEST / PASS'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Managed maintenance coverage calendar: See patch, backup, and review coverage across the service month"><svg viewBox="0 0 360 195" role="img" aria-label="Managed maintenance coverage calendar"><title>Managed maintenance coverage calendar</title><text x="18" y="29">DAY</text><text x="102" y="29">PATCH</text><text x="174" y="29">BACKUP</text><text x="246" y="29">REV</text><text x="322" y="29" text-anchor="end">OWN</text><text x="18" y="58">01–07</text><text x="18" y="88">08–14</text><text x="18" y="118">15–21</text><text x="18" y="148">22–30</text><g class="svg-grid"><path d="M68 35H342M68 64H342M68 94H342M68 124H342M68 154H342"/></g><rect x="74" y="39" width="54" height="20" fill="#a7f3c1"/><rect x="146" y="39" width="54" height="20" fill="#a7f3c1"/><rect x="218" y="39" width="54" height="20" fill="#717b86"/><rect x="290" y="39" width="42" height="20" fill="#a7f3c1"/><rect x="74" y="69" width="54" height="20" fill="#f0d89c"/><rect x="146" y="69" width="54" height="20" fill="#a7f3c1"/><rect x="218" y="69" width="54" height="20" fill="#a7f3c1"/><rect x="290" y="69" width="42" height="20" fill="#a7f3c1"/><rect x="74" y="99" width="54" height="20" fill="#a7f3c1"/><rect x="146" y="99" width="54" height="20" fill="#717b86"/><rect x="218" y="99" width="54" height="20" fill="#a7f3c1"/><rect x="290" y="99" width="42" height="20" fill="#a7f3c1"/><rect x="74" y="129" width="54" height="20" fill="#a7f3c1"/><rect x="146" y="129" width="54" height="20" fill="#a7f3c1"/><rect x="218" y="129" width="54" height="20" fill="#f0d89c"/><rect x="290" y="129" width="42" height="20" fill="#a7f3c1"/><text x="68" y="180">GREEN DONE · AMBER DUE · GRAY OPEN</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
  {
    title: 'Advisory scenario range bands',
    desc: 'Compare low, base, and high cost scenarios over a planning horizon',
    kind: 'ADVISORY CHART',
    foot: ['HORIZON / 12–36M', 'ASSUMPTIONS EXPOSED'],
    largeChart: true,
    visual: `<figure class="visual-diagram large-chart" aria-label="Advisory scenario range bands: Compare low, base, and high cost scenarios over a planning horizon"><svg viewBox="0 0 360 195" role="img" aria-label="Advisory scenario range bands"><title>Advisory scenario range bands</title><text x="88" y="19">RANGE WIDTH = UNCERTAINTY</text><g class="svg-grid"><path d="M88 30V155H344M88 124H344M88 93H344M88 62H344M88 30H344"/></g><path d="M88 155H344M88 155V30" class="svg-axis"/><text x="18" y="54">NO CHANGE</text><text x="18" y="86">CONFIGURE</text><text x="18" y="118">BUY</text><text x="18" y="150">BUILD</text><path d="M142 50H230" stroke="#717b86" stroke-width="7"/><path d="M178 50H207" stroke="#d2d7dc" stroke-width="3"/><circle cx="193" cy="50" r="4" fill="#d2d7dc"/><path d="M114 82H282" stroke="#a7f3c1" stroke-width="7"/><path d="M174 82H230" stroke="#d2d7dc" stroke-width="3"/><circle cx="202" cy="82" r="4" fill="#d2d7dc"/><path d="M126 114H306" stroke="#f0d89c" stroke-width="7"/><path d="M190 114H248" stroke="#d2d7dc" stroke-width="3"/><circle cx="218" cy="114" r="4" fill="#d2d7dc"/><path d="M96 146H334" stroke="#717b86" stroke-width="7"/><path d="M174 146H255" stroke="#d2d7dc" stroke-width="3"/><circle cx="213" cy="146" r="4" fill="#d2d7dc"/><text x="88" y="177">LOW</text><text x="202" y="177" text-anchor="middle">BASE</text><text x="344" y="177" text-anchor="end">HIGH</text></svg><figcaption><span>SERVICE CHART / ILLUSTRATIVE</span><span>CLIENT DATA DEFINES THE SIGNAL</span></figcaption></figure>`,
  },
];

export const sheets: SheetDefinition[] = [
  { title: 'TRACE SYSTEMS', range: 'WIDGETS 11—15', offset: 0 },
  { title: 'RUNTIME SYSTEMS', range: 'WIDGETS 16—20', offset: 5 },
  { title: 'NETWORK SYSTEMS', range: 'WIDGETS 21—25', offset: 10 },
  { title: 'CONTROL SYSTEMS', range: 'WIDGETS 26—30', offset: 15 },
  { title: 'IDENTITY SYSTEMS', range: 'WIDGETS 31—35', offset: 20 },
  { title: 'RESILIENCE SYSTEMS', range: 'WIDGETS 36—40', offset: 25 },
  { title: 'DATA SYSTEMS', range: 'WIDGETS 41—45', offset: 30 },
  { title: 'DELIVERY SYSTEMS', range: 'WIDGETS 46—50', offset: 35 },
  { title: 'VISUAL SYSTEMS', range: 'WIDGETS 51—55', offset: 40 },
  { title: 'ANALYTICS SYSTEMS', range: 'WIDGETS 56—60', offset: 45 },
  { title: 'SIGNAL SYSTEMS', range: 'WIDGETS 61—65', offset: 50 },
  { title: 'ARCHITECTURE SYSTEMS', range: 'WIDGETS 66—70', offset: 55 },
  { title: 'ASSESSMENT / DISCOVERY', range: 'WIDGETS 71—75', offset: 60 },
  { title: 'ASSESSMENT / DECISIONS', range: 'WIDGETS 76—80', offset: 65 },
  { title: 'AUTOMATION / WORKFLOW', range: 'WIDGETS 81—85', offset: 70 },
  { title: 'AUTOMATION / OPERATIONS', range: 'WIDGETS 86—90', offset: 75 },
  { title: 'DIGITAL BUILD / ARCHITECTURE', range: 'WIDGETS 91—95', offset: 80 },
  { title: 'DIGITAL BUILD / DELIVERY', range: 'WIDGETS 96—100', offset: 85 },
  { title: 'AI SYSTEMS / EVALUATION', range: 'WIDGETS 101—105', offset: 90 },
  { title: 'AI SYSTEMS / CONTROLS', range: 'WIDGETS 106—110', offset: 95 },
  { title: 'MANAGED SUPPORT / RESPONSE', range: 'WIDGETS 111—115', offset: 100 },
  { title: 'MANAGED SUPPORT / REVIEWS', range: 'WIDGETS 116—120', offset: 105 },
  { title: 'ADVISORY / OPTIONS', range: 'WIDGETS 121—125', offset: 110 },
  { title: 'ADVISORY / DECISIONS', range: 'WIDGETS 126—130', offset: 115 },
  { title: 'MINI DASHBOARDS / OPERATIONS', range: 'WIDGETS 131—135', offset: 120 },
  { title: 'MINI DASHBOARDS / SIGNALS', range: 'WIDGETS 136—140', offset: 125 },
  { title: 'MINI DASHBOARDS / GOVERNANCE', range: 'WIDGETS 141—145', offset: 130 },
  { title: 'MINI DASHBOARDS / PORTFOLIO', range: 'WIDGETS 146—150', offset: 135 },
  { title: 'SERVICE DASHBOARDS / ASSESSMENT + AUTOMATION', range: 'WIDGETS 151—155', offset: 140 },
  { title: 'SERVICE DASHBOARDS / BUILD + AI + ADVISORY', range: 'WIDGETS 156—160', offset: 145 },
  { title: 'SERVICE VISUALS / ASSESS + AUTOMATE + BUILD', range: 'WIDGETS 161—165', offset: 150 },
  { title: 'SERVICE VISUALS / AI + SUPPORT + ADVISORY', range: 'WIDGETS 166—170', offset: 155 },
  { title: 'SERVICE CHARTS / ASSESSMENT + AUTOMATION', range: 'WIDGETS 171—175', offset: 160 },
  {
    title: 'SERVICE CHARTS / BUILD + AI + SUPPORT + ADVISORY',
    range: 'WIDGETS 176—180',
    offset: 165,
  },
  { title: 'SERVICE CHARTS / ASSESSMENT + AUTOMATION II', range: 'WIDGETS 181—185', offset: 170 },
  {
    title: 'SERVICE CHARTS / BUILD + AI + SUPPORT + ADVISORY II',
    range: 'WIDGETS 186—190',
    offset: 175,
  },
];

export const widgetCount = widgets.length;
const plateCategories = [
  { title: 'SYSTEMS', firstPlate: 1, lastPlate: 12 },
  { title: 'WORKFLOWS', firstPlate: 13, lastPlate: 18 },
  { title: 'AI + SERVICES', firstPlate: 19, lastPlate: 24 },
  { title: 'DASHBOARDS', firstPlate: 25, lastPlate: 30 },
  { title: 'VISUALS + CHARTS', firstPlate: 31, lastPlate: 36 },
];

export const widgetPlates = sheets.map((sheet, index) => ({
  number: index + 1,
  title: sheet.title,
  range: sheet.range,
  category:
    plateCategories.find(({ firstPlate, lastPlate }) => index + 1 >= firstPlate && index + 1 <= lastPlate)?.title ??
    'OTHER',
}));

export const widgetCatalog = widgets.map((widget, index) => {
  const plateIndex = Math.floor(index / 5);
  const plate = sheets[plateIndex];

  return {
    id: index + 1,
    number: index + 11,
    title: widget.title,
    desc: widget.desc,
    kind: widget.kind,
    plate: plateIndex + 1,
    plateTitle: plate?.title ?? '',
  };
});
