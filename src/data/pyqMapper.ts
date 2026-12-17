import { Question } from "./questionTypes";
import { GATE_PYQ_PAPERS } from "./gatePyqData";

export type SubjectKey =
  | "dbms"
  | "ds"
  | "algo"
  | "cn"
  | "os"
  | "cprog"
  | "coa"
  | "dl"
  | "toc"
  | "cd"
  | "dm"
  | "em"
  | "ga";

export interface PyqTopicBucket {
  id: string;
  name: string;
  rank: number;
  questions: Question[];
}

export interface PyqSubjectCatalog {
  id: SubjectKey;
  name: string;
  topics: PyqTopicBucket[];
  allQuestions: Question[];
}

interface TopicDef {
  id: string;
  name: string;
  rank: number;
  legacyChapterId: string;
}

const SUBJECT_DEFS: { id: SubjectKey; name: string; topics: TopicDef[] }[] = [
  {
    id: "coa",
    name: "Computer Organization and Architecture",
    topics: [
      { id: "coa-cache", name: "Cache memory and performance", rank: 1, legacyChapterId: "coa-cache" },
      { id: "coa-pipe", name: "Instruction pipelining and hazards", rank: 2, legacyChapterId: "coa-pipeline" },
      { id: "coa-isa", name: "Instruction sets, encoding and execution", rank: 3, legacyChapterId: "coa-pipeline" },
      { id: "coa-io", name: "I/O, interrupts and DMA", rank: 4, legacyChapterId: "coa-pipeline" },
      { id: "coa-mem", name: "Main memory and interfacing", rank: 5, legacyChapterId: "coa-cache" },
      { id: "coa-alu", name: "Datapath, ALU and control unit", rank: 6, legacyChapterId: "coa-pipeline" },
    ],
  },
  {
    id: "os",
    name: "Operating Systems",
    topics: [
      { id: "os-sched", name: "CPU scheduling", rank: 1, legacyChapterId: "os-sched" },
      { id: "os-vm", name: "Paging, virtual memory and TLB", rank: 2, legacyChapterId: "os-mem" },
      { id: "os-proc", name: "Processes, threads and system calls", rank: 3, legacyChapterId: "os-sched" },
      { id: "os-sync", name: "Process synchronization and semaphores", rank: 4, legacyChapterId: "os-deadlock" },
      { id: "os-dead", name: "Deadlocks and resource allocation", rank: 5, legacyChapterId: "os-deadlock" },
      { id: "os-page", name: "Page replacement and demand paging", rank: 6, legacyChapterId: "os-mem" },
    ],
  },
  {
    id: "dbms",
    name: "DBMS",
    topics: [
      { id: "dbms-norm", name: "Database normalization", rank: 1, legacyChapterId: "dbms-norm" },
      { id: "dbms-sql", name: "SQL queries", rank: 2, legacyChapterId: "dbms-sql" },
      { id: "dbms-index", name: "Indexing and B/B+ trees", rank: 3, legacyChapterId: "dbms-sql" },
      { id: "dbms-serial", name: "Serializability and schedule properties", rank: 4, legacyChapterId: "dbms-sql" },
      { id: "dbms-conc", name: "Concurrency protocols and transactions", rank: 5, legacyChapterId: "dbms-sql" },
      { id: "dbms-fd", name: "Functional dependencies and keys", rank: 6, legacyChapterId: "dbms-norm" },
    ],
  },
  {
    id: "cn",
    name: "Computer Networks",
    topics: [
      { id: "cn-ip", name: "IP addressing, subnetting and CIDR", rank: 1, legacyChapterId: "cn-net" },
      { id: "cn-eth", name: "Ethernet and medium access", rank: 2, legacyChapterId: "cn-dll" },
      { id: "cn-dll", name: "Data link flow control and ARQ", rank: 3, legacyChapterId: "cn-dll" },
      { id: "cn-tcp-cong", name: "TCP windows and congestion control", rank: 4, legacyChapterId: "cn-net" },
      { id: "cn-frag", name: "IPv4 fragmentation", rank: 5, legacyChapterId: "cn-net" },
      { id: "cn-tcp-conn", name: "TCP connections and socket API", rank: 6, legacyChapterId: "cn-net" },
    ],
  },
  {
    id: "ds",
    name: "Data Structures",
    topics: [
      { id: "ds-bst", name: "Binary search trees", rank: 1, legacyChapterId: "ds-trees" },
      { id: "ds-heap", name: "Heaps and priority queues", rank: 2, legacyChapterId: "ds-trees" },
      { id: "ds-stack", name: "Stacks and queues", rank: 3, legacyChapterId: "ds-linear" },
      { id: "ds-bt", name: "Binary trees and traversal", rank: 4, legacyChapterId: "ds-trees" },
      { id: "ds-ll", name: "Linked lists", rank: 5, legacyChapterId: "ds-linear" },
      { id: "ds-ops", name: "Data structure operations and complexity", rank: 6, legacyChapterId: "ds-linear" },
    ],
  },
  {
    id: "algo",
    name: "Algorithms",
    topics: [
      { id: "algo-mst", name: "Minimum spanning trees", rank: 1, legacyChapterId: "algo-graph" },
      { id: "algo-asym", name: "Asymptotic analysis", rank: 2, legacyChapterId: "algo-dp" },
      { id: "algo-graph", name: "Graph traversals and ordering", rank: 3, legacyChapterId: "algo-graph" },
      { id: "algo-design", name: "Algorithm design and tracing", rank: 4, legacyChapterId: "algo-dp" },
      { id: "algo-rec", name: "Recurrences and divide-and-conquer", rank: 5, legacyChapterId: "algo-dp" },
      { id: "algo-sort", name: "Sorting", rank: 6, legacyChapterId: "algo-sort" },
    ],
  },
  {
    id: "cprog",
    name: "C Programming",
    topics: [
      { id: "c-loops", name: "Loops and program output", rank: 1, legacyChapterId: "ds-linear" },
      { id: "c-func", name: "Functions, parameters and scope", rank: 2, legacyChapterId: "ds-linear" },
      { id: "c-ptr", name: "Pointers and pointer arithmetic", rank: 3, legacyChapterId: "ds-linear" },
      { id: "c-rec", name: "Recursion and function tracing", rank: 4, legacyChapterId: "ds-linear" },
      { id: "c-str", name: "Strings and character arrays", rank: 5, legacyChapterId: "ds-linear" },
      { id: "c-arr", name: "Multidimensional arrays and indexing", rank: 6, legacyChapterId: "ds-linear" },
    ],
  },
  {
    id: "dl",
    name: "Digital Logic",
    topics: [
      { id: "dl-num", name: "Number representation and arithmetic", rank: 1, legacyChapterId: "dl-bool" },
      { id: "dl-comb", name: "Combinational circuits", rank: 2, legacyChapterId: "dl-bool" },
      { id: "dl-bool", name: "Boolean identities and canonical forms", rank: 3, legacyChapterId: "dl-bool" },
      { id: "dl-fp", name: "Floating-point and IEEE 754", rank: 4, legacyChapterId: "dl-bool" },
      { id: "dl-kmap", name: "Karnaugh maps and logic minimization", rank: 5, legacyChapterId: "dl-bool" },
      { id: "dl-seq", name: "Sequential circuits and flip-flops", rank: 6, legacyChapterId: "dl-seq" },
    ],
  },
  {
    id: "toc",
    name: "Theory of Computation",
    topics: [
      { id: "toc-fa", name: "Finite automata and minimization", rank: 1, legacyChapterId: "toc-fa" },
      { id: "toc-cfg", name: "Context-free languages and grammars", rank: 2, legacyChapterId: "toc-cfg" },
      { id: "toc-re", name: "Regular expressions and regular languages", rank: 3, legacyChapterId: "toc-fa" },
      { id: "toc-tm", name: "Decidability and Turing machines", rank: 4, legacyChapterId: "toc-tm" },
      { id: "toc-clos", name: "Language classification and closure", rank: 5, legacyChapterId: "toc-tm" },
      { id: "toc-pda", name: "Pushdown automata", rank: 6, legacyChapterId: "toc-cfg" },
    ],
  },
  {
    id: "cd",
    name: "Compiler Design",
    topics: [
      { id: "cd-parse", name: "Parsing and grammar properties", rank: 1, legacyChapterId: "cd-parse" },
      { id: "cd-sdt", name: "Syntax-directed translation", rank: 2, legacyChapterId: "cd-parse" },
      { id: "cd-lr", name: "LR parsing", rank: 3, legacyChapterId: "cd-parse" },
      { id: "cd-opt", name: "Code optimization and data-flow analysis", rank: 4, legacyChapterId: "cd-parse" },
      { id: "cd-phase", name: "Compiler phases", rank: 5, legacyChapterId: "cd-parse" },
      { id: "cd-ll", name: "LL parsing, FIRST and FOLLOW", rank: 6, legacyChapterId: "cd-parse" },
    ],
  },
  {
    id: "dm",
    name: "Discrete Mathematics",
    topics: [
      { id: "dm-graph", name: "Graph connectivity, degree and properties", rank: 1, legacyChapterId: "em-dm" },
      { id: "dm-set", name: "Sets, relations and functions", rank: 2, legacyChapterId: "em-dm" },
      { id: "dm-group", name: "Groups, monoids and algebraic structures", rank: 3, legacyChapterId: "em-dm" },
      { id: "dm-comb", name: "Combinatorial counting", rank: 4, legacyChapterId: "em-dm" },
      { id: "dm-fol", name: "First-order logic", rank: 5, legacyChapterId: "em-dm" },
      { id: "dm-rec", name: "Recurrences and generating functions", rank: 6, legacyChapterId: "em-dm" },
    ],
  },
  {
    id: "em",
    name: "Engineering Mathematics",
    topics: [
      { id: "em-rv", name: "Random variables and probability distributions", rank: 1, legacyChapterId: "em-prob" },
      { id: "em-eigen", name: "Eigenvalues and eigenvectors", rank: 2, legacyChapterId: "em-la" },
      { id: "em-linsys", name: "Linear systems, rank and LU decomposition", rank: 3, legacyChapterId: "em-la" },
      { id: "em-prob", name: "Counting and basic probability", rank: 4, legacyChapterId: "em-prob" },
      { id: "em-mat", name: "Matrices and determinants", rank: 5, legacyChapterId: "em-la" },
      { id: "em-calc", name: "Limits and continuity", rank: 6, legacyChapterId: "em-la" },
    ],
  },
  {
    id: "ga",
    name: "General Aptitude",
    topics: [
      { id: "ga-vocab", name: "Vocabulary and word choice", rank: 1, legacyChapterId: "ga-quant" },
      { id: "ga-alg", name: "Algebra and number properties", rank: 2, legacyChapterId: "ga-quant" },
      { id: "ga-logic", name: "Deduction and logic", rank: 3, legacyChapterId: "ga-quant" },
      { id: "ga-ratio", name: "Ratios, percentages and arithmetic", rank: 4, legacyChapterId: "ga-quant" },
      { id: "ga-geom", name: "Geometry and mensuration", rank: 5, legacyChapterId: "ga-quant" },
      { id: "ga-prob", name: "Probability and counting", rank: 6, legacyChapterId: "ga-quant" },
    ],
  },
];

/**
 * Exact verified overrides for questions whose text/concept spans multiple subjects
 * or has ambiguous keywords. Keyed by raw question id (e.g. "gate26-s1-q38").
 */
const EXACT_PYQ_OVERRIDES: Record<string, [SubjectKey, string]> = {
  // COA fixes
  "gate26-s1-q38": ["coa", "coa-cache"],
  "gate26-s2-q44": ["coa", "coa-isa"],
  "gate26-s2-q56": ["coa", "coa-cache"],
  "gate25-s1-q36": ["coa", "coa-cache"],
  "gate25-s1-q53": ["coa", "coa-cache"],
  "gate25-s2-q39": ["coa", "coa-cache"],
  "gate25-s2-q55": ["coa", "coa-cache"],
  "gate25-s2-q32": ["coa", "coa-alu"], // Booth's algorithm
  "gate24-s1-q53": ["coa", "coa-cache"], // WBC vs WTC cache
  "gate24-s1-q54": ["coa", "coa-io"], // 512 GB hard disk
  "gate2023-q41": ["coa", "coa-isa"], // C to assembly
  "gate22-q24": ["coa", "coa-cache"], // WB vs WT cache
  "gate22-q54": ["coa", "coa-cache"], // 2 KB direct mapped data cache
  "gate22-q61": ["coa", "coa-pipe"], // 5-stage RISC pipeline

  // OS fixes
  "gate26-s1-q29": ["os", "os-dead"],
  "gate26-s2-q53": ["os", "os-vm"], // File system free block linked list
  "gate26-s2-q55": ["os", "os-vm"], // Variable partitioning contiguous allocation
  "gate25-s1-q14": ["os", "os-vm"], // 32-bit logical address, paging
  "gate25-s1-q29": ["os", "os-proc"], // Multiprogramming C segment / I/O queue
  "gate25-s1-q38": ["os", "os-sched"], // 2 processors, CPU bursts
  "gate25-s1-q51": ["os", "os-vm"], // Linked file allocation on 512MB disk
  "gate24-s1-q24": ["os", "os-proc"], // Threads
  "gate24-s1-q40": ["os", "os-sync"], // Two threads updating shared variables
  "gate24-s1-q57": ["os", "os-proc"], // fork() and wait()
  "gate24-s2-q64": ["os", "os-vm"], // 2-level page table
  "gate2023-q22": ["os", "os-proc"], // User mode to kernel mode
  "gate22-q26": ["os", "os-dead"], // Deadlocks
  "gate22-q42": ["os", "os-sched"], // Round robin scheduling
  "gate22-q63": ["os", "os-vm"], // Contiguous vs linked file allocation

  // DBMS fixes
  "gate26-s1-q65": ["dbms", "dbms-fd"],
  "gate26-s2-q42": ["dbms", "dbms-fd"],
  "gate25-s1-q21": ["dbms", "dbms-index"], // B+ tree insertion
  "gate25-s2-q46": ["dbms", "dbms-fd"], // Functional dependencies
  "gate25-s2-q57": ["dbms", "dbms-index"], // B+ tree root to leaf
  "gate24-s1-q44": ["dbms", "dbms-fd"], // Functional dependencies
  "gate24-s2-q20": ["dbms", "dbms-norm"], // Owner & weak entity sets (ER model)
  "gate24-s2-q26": ["dbms", "dbms-index"], // File organizations for scan
  "gate24-s2-q56": ["dbms", "dbms-fd"], // Useful functional dependency
  "gate2023-q62": ["dbms", "dbms-index"], // Primary index file search
  "gate22-q31": ["dbms", "dbms-fd"], // R(A,B,C,D,E) with FDs
  "gate24-s2-q19": ["dbms", "dbms-conc"], // Transaction durability

  // CN fixes
  "gate26-s1-q19": ["cn", "cn-tcp-conn"], // HTTP browser/server
  "gate26-s2-q21": ["cn", "cn-tcp-cong"], // File transfer over links
  "gate26-s2-q22": ["cn", "cn-ip"], // Broadcast protocol
  "gate23-q50": ["cn", "cn-tcp-cong"],
  "gate2023-q50": ["cn", "cn-tcp-cong"], // myTCP protocol
  "gate22-q60": ["cn", "cn-tcp-cong"], // TCP over 1 Gbps link

  // DS fixes
  "gate25-s1-q26": ["ds", "ds-bst"], // BST properties

  // Algo fixes
  "gate26-s2-q32": ["algo", "algo-sort"], // Merge sort execution
  "gate25-s1-q33": ["algo", "algo-sort"], // Bubble sort tracing
  "gate25-s2-q20": ["algo", "algo-design"], // Unordered list min comparisons
  "gate24-s1-q17": ["algo", "algo-sort"], // Check if array is sorted
  "gate22-q49": ["algo", "algo-mst"], // Distinct edge weights MST

  // C Programming fixes
  "gate26-s1-q61": ["cprog", "c-rec"], // Recursive function bar(n)
  "gate25-s2-q62": ["cprog", "c-arr"], // Array indexing & pointers
  "gate24-s1-q33": ["cprog", "c-func"], // Operator precedence & associativity
  "gate22-q43": ["cprog", "c-arr"], // 3D array int a[3][3][3]

  // Digital Logic fixes
  "gate26-s1-q22": ["dl", "dl-num"], // Sign-magnitude representation
  "gate25-s2-q50": ["dl", "dl-bool"], // Boolean algebraic equations
  "gate24-s2-q30": ["dl", "dl-bool"], // Boolean variable x
  "gate24-s2-q49": ["dl", "dl-num"], // Radix-5 notation
  "gate2023-q31": ["dl", "dl-num"], // Radix-4 to radix-5
  "gate22-q18": ["dl", "dl-num"], // 4-bit 2's complement registers

  // TOC fixes
  "gate24-s1-q59": ["toc", "toc-cfg"], // CFG in Chomsky Normal Form
  "gate24-s1-q61": ["toc", "toc-re"], // Regular expressions over {0,1}
  "gate24-s2-q52": ["toc", "toc-cfg"], // CFG 3 rules
  "gate22-q46": ["toc", "toc-tm"], // Undecidable problems

  // Compiler Design fixes
  "gate26-s1-q27": ["cd", "cd-phase"], // Lexical error in C statements
  "gate25-s1-q46": ["cd", "cd-ll"], // First and Follow
  "gate25-s1-q52": ["cd", "cd-opt"], // 3-address code basic blocks
  "gate25-s2-q21": ["cd", "cd-opt"], // Backpatching
  "gate25-s2-q51": ["cd", "cd-parse"], // Dangling else grammars G1, G2
  "gate24-s2-q43": ["cd", "cd-opt"], // Triples in intermediate code

  // Discrete Math fixes
  "gate26-s1-q12": ["dm", "dm-comb"], // 4x4 {0,1} matrices even 1s
  "gate26-s2-q36": ["dm", "dm-graph"], // Spanning trees of K_n
  "gate25-s2-q42": ["dm", "dm-set"], // Partial order on functions
  "gate24-s2-q63": ["dm", "dm-group"], // Group Z_n
  "gate22-q30": ["dm", "dm-graph"], // Disconnected graph max edges
  "gate22-q32": ["dm", "dm-comb"], // 6 identical balls in 3 identical bins
  "gate22-q36": ["dm", "dm-rec"], // Sequence recurrence
  "gate22-q51": ["dm", "dm-rec"], // Recurrence relation f(2n)
  "gate22-q58": ["dm", "dm-graph"], // Directed graph V={1..5}

  // Engineering Math fixes
  "gate26-s1-q46": ["em", "em-calc"], // f(x) = (|x|/2 - x)(x - |x|/2)
  "gate26-s2-q27": ["em", "em-calc"], // Definite integral I(a)
  "gate25-s1-q58": ["em", "em-rv"], // Probability density function P(x)
  "gate25-s2-q11": ["em", "em-mat"], // Matrix A^8
  "gate25-s2-q12": ["em", "em-calc"], // Definite integral t ln t
  "gate25-s2-q64": ["em", "em-calc"], // Quadratic polynomial square invariant
  "gate25-s2-q65": ["em", "em-rv"], // Unit interval uniform distribution
  "gate24-s2-q18": ["em", "em-prob"], // Six unbiased dice
  "gate24-s2-q44": ["em", "em-rv"], // Random variables x, y, z = xy
  "gate22-q34": ["em", "em-calc"], // Limit x -> 0+
  "gate22-q52": ["em", "em-mat"], // Adjacency matrix properties
};

/**
 * Classifies a GATE PYQ into its true SubjectKey using word-boundary-safe rules
 * primarily on the actual question text, falling back to concept prefix only when needed.
 */
export function classifyPyqSubject(q: Question): SubjectKey | null {
  if (q.id && EXACT_PYQ_OVERRIDES[q.id]) {
    return EXACT_PYQ_OVERRIDES[q.id][0];
  }
  const t = (q.text || "").toLowerCase().replace(/\u2019/g, "'");
  const c = (q.concept || "").toLowerCase();
  const id = (q.id || "").toLowerCase();

  // 0. General Aptitude (Q01-Q10 in GATE CS papers are always GA)
  if (/-q0?[1-9]$|-q10$/.test(id) || c.startsWith("general aptitude")) {
    return "ga";
  }

  // 1. C Programming
  if (
    /#include\s*<|printf\s*\(|scanf\s*\(|\bint\s+main\s*\(|\bstruct\s+\w+|\bvoid\s+\w+\s*\(|following\s+(?:ansi[- ]?)?c\s+(?:program|code|function)/.test(
      t
    )
  ) {
    return "cprog";
  }

  // 2. Computer Networks
  if (
    /\b(ipv4|ipv6|ip\s+address|subnet|cidr|router|routing\s+table|forwarding\s+table|bgp|ospf|rip|distance\s+vector|link\s+state|tcp|udp|congestion\s+window|cwnd|mss|rtt|three[- ]way\s+handshake|ethernet|csma|aloha|go[- ]back[- ]n|selective\s+repeat|stop[- ]and[- ]wait|sliding\s+window|crc|framing|arp|dns|http|socket|mtu|fragmentation|datagram|mac\s+address)\b/.test(
      t
    )
  ) {
    return "cn";
  }

  // 3. DBMS
  if (
    /\b(sql|select\s+[\s\S]*\bfrom\b|relational\s+algebra|relational\s+schema|relational\s+(?:data\s+)?model|natural\s+join|outer\s+join|group\s+by|having\b|tuple\s+relational|b\+?\s*-?\s*tree|b\+\s*tree|functional\s+dependenc|bcnf|3nf|2nf|1nf|normal\s+form|candidate\s+key|superkey|foreign\s+key|serializab|conflict\s+serializable|view\s+serializable|2pl|two[- ]phase\s+locking|timestamp\s+ordering|acid|dirty\s+read|lossless\s+join|dependency\s+preserv)\b/.test(
      t
    )
  ) {
    return "dbms";
  }

  // 4. Operating Systems
  if (
    /\b(cpu\s+scheduling|fcfs|sjf|srtf|round\s+robin|turnaround\s+time|waiting\s+time|burst\s+time|arrival\s+time|gantt|semaphore|mutex|critical\s+section|deadlock|banker|resource[- ]allocation\s+graph|fork\s*\(|system\s+call|context\s+switch|page\s+table|page\s+fault|page\s+replacement|demand\s+paging|virtual\s+address|physical\s+address|virtual\s+memory|tlb|belady|lru|fifo\s+page|optimal\s+page|thrashing|thread)\b/.test(
      t
    )
  ) {
    return "os";
  }

  // 5. Computer Organization & Architecture (including Disk I/O, DMA, Cache, Pipeline, ISA)
  if (
    /\b(cache|direct[- ]mapped|set[- ]associative|fully\s+associative|write[- ]back|write[- ]through|hit\s+rate|miss\s+penalty|emat|pipeline|pipelined|data\s+hazard|control\s+hazard|stall|speedup|cpi|clock\s+cycle|clock\s+frequency|mips|risc|cisc|instruction\s+set|addressing\s+mode|microoperation|alu|datapath|control\s+unit|dma|interrupt|memory\s+interleaving|main\s+memory|chip\s+select|rotation\s+speed|seek\s+time|rpm|disk\s+drive)\b/.test(
      t
    )
  ) {
    return "coa";
  }

  // 6. Digital Logic
  if (
    /\b(k[- ]map|karnaugh|minterm|maxterm|boolean\s+(?:function|expression|algebra|circuit)|logic\s+gate|nand|nor|xor|xnor|multiplexer|mux|demultiplexer|decoder|encoder|half\s+adder|full\s+adder|flip[- ]flop|jk\s+flip|d\s+flip|t\s+flip|sr\s+flip|synchronous\s+counter|ripple\s+counter|saturating\s+.*counter|shift\s+register|ieee\s*754|floating[- ]point|2's\s+complement|two's\s+complement|1's\s+complement|bcd|combinational\s+circuit|sequential\s+circuit|sequential\s+machine|prime\s+implicant)\b/.test(
      t
    )
  ) {
    return "dl";
  }

  // 7. Compiler Design
  if (
    /\b(lexical\s+analy|token|parser|parsing|ll\(1\)|lr\(0\)|slr|lalr|clr|lr\(1\)|first\s*\(|follow\s*\(|shift[- ]reduce|reduce[- ]reduce|syntax[- ]directed|sdt|s[- ]attributed|l[- ]attributed|three[- ]address\s+code|tac|basic\s+block|control\s+flow\s+graph|live\s+variable|reaching\s+definition|data[- ]flow\s+analysis|backpatching|activation\s+record|static\s+single\s+assignment|ssa|symbol\s+table|viable\s+prefix|left\s+recursion|left\s+factoring|dangling\s+else)\b/.test(
      t
    )
  ) {
    return "cd";
  }

  // 8. Theory of Computation
  if (
    /\b(dfa|nfa|finite\s+automata|finite\s+state\s+machine|mealy|moore|regular\s+expression|regular\s+language|pumping\s+lemma|myhill[- ]nerode|context[- ]free|cfg|chomsky\s+normal\s+form|cnf|greibach|pushdown\s+automata|pda|turing\s+machine|decidable|undecidable|recursively\s+enumerable|recursive\s+language|halting\s+problem|rice's\s+theorem|closure\s+propert|ambiguous\s+grammar)\b/.test(
      t
    )
  ) {
    return "toc";
  }

  // 9. Data Structures
  if (
    /\b(binary\s+search\s+tree|bst|avl\s+tree|red[- ]black|binary\s+tree|inorder|preorder|postorder|level\s+order|min[- ]heap|max[- ]heap|binary\s+heap|priority\s+queue|linked\s+list|doubly\s+linked|circular\s+linked|stack\s+data\s+structure|postfix|infix|prefix\s+expression|hash\s+table|linear\s+probing|quadratic\s+probing|double\s+hashing|separate\s+chaining|collision\s+resolution|disjoint\s+set|union[- ]find)\b/.test(
      t
    )
  ) {
    return "ds";
  }

  // 10. Algorithms
  if (
    /\b(minimum\s+spanning\s+tree|mst|kruskal|prim'?s|dijkstra|bellman[- ]ford|floyd[- ]warshall|shortest\s+path|topological\s+sort|strongly\s+connected|bfs|dfs|breadth[- ]first|depth[- ]first|asymptotic|big[- ]o|\btheta\b|\bomega\b|recurrence\s+relation|master\s+theorem|divide[- ]and[- ]conquer|dynamic\s+programming|knapsack|longest\s+common\s+subsequence|lcs|matrix\s+chain|greedy\s+algorithm|huffman|quicksort|quick\s+sort|mergesort|merge\s+sort|heapsort|heap\s+sort|insertion\s+sort|bubble\s+sort|selection\s+sort|counting\s+sort|radix\s+sort|binary\s+search|np[- ]complete|np[- ]hard|polynomial\s+time)\b/.test(
      t
    )
  ) {
    return "algo";
  }

  // 11. Discrete Mathematics (check graph/logic/sets/groups before Engineering Math)
  if (
    /\b(propositional\s+logic|first[- ]order\s+logic|predicate|quantifier|tautology|satisfiable|contrapositive|equivalence\s+relation|partial\s+order|poset|hasse|lattice|equivalence\s+class|bijection|surjective|injective|onto\s+function|one[- ]to[- ]one|pigeonhole|generating\s+function|chromatic\s+number|planar\s+graph|eulerian|hamiltonian|bipartite|degree\s+of\s+(?:each\s+)?vertex|handshaking|isomorphic\s+graph|group\s+theory|abelian|monoid|semigroup|subgroup|lagrange's\s+theorem|inclusion[- ]exclusion|derangement|matchings\s+in\s+g)\b/.test(
      t
    )
  ) {
    return "dm";
  }

  // 12. Engineering Mathematics
  if (
    /\b(eigenvalue|eigenvector|determinant|singular\s+matrix|non[- ]singular|rank\s+of\s+(?:a\s+)?matrix|lu\s+decomposition|system\s+of\s+linear\s+equations|gauss(?:ian)?\s+elimination|\bmatrix\b|\bmatrices\b|random\s+variable|probability\s+distribution|normal\s+distribution|poisson|binomial|exponential\s+distribution|uniform\s+distribution|expected\s+value|expectation|variance|standard\s+deviation|bayes|conditional\s+probability|independent\s+events|\blimit\b|\bderivative\b|\bintegral\b|continuous|differentiable|local\s+minima|local\s+maxima|taylor\s+series|rolle)\b/.test(
      t
    )
  ) {
    return "em";
  }

  // Fallback to concept prefix ONLY when text had no clear match
  if (c.startsWith("database") || c.startsWith("dbms")) return "dbms";
  if (c.startsWith("operating system")) return "os";
  if (c.startsWith("computer network")) return "cn";
  if (c.startsWith("computer organization")) return "coa";
  if (c.startsWith("digital logic")) return "dl";
  if (c.startsWith("theory of computation")) return "toc";
  if (c.startsWith("compiler")) return "cd";
  if (c.startsWith("data structure")) return "ds";
  if (c.startsWith("algorithm")) return "algo";
  if (c.startsWith("programming")) return "cprog";
  if (c.startsWith("discrete math") || c.startsWith("graph theory") || c.startsWith("combinatorics")) return "dm";
  if (c.startsWith("engineering math") || c.startsWith("linear algebra") || c.startsWith("probability") || c.startsWith("calculus")) return "em";

  return null;
}

/**
 * Maps a question (given its already-verified SubjectKey) to one of the 6 ranked PDF topics.
 */
export function classifyPyqTopic(q: Question, subject: SubjectKey): string {
  if (q.id && EXACT_PYQ_OVERRIDES[q.id]) {
    return EXACT_PYQ_OVERRIDES[q.id][1];
  }
  const t = `${q.text || ""} ${q.concept || ""}`.toLowerCase().replace(/\u2019/g, "'");

  switch (subject) {
    case "coa":
      if (/\b(pipeline|pipelined|hazard|stall|speedup)\b/.test(t)) return "coa-pipe";
      if (/\b(dma|interrupt|i\/o|disk|rotation\s+speed|seek\s+time|rpm)\b/.test(t)) return "coa-io";
      if (/\b(main\s+memory|interleaving|chip\s+select|dram|sram|memory\s+chip)\b/.test(t)) return "coa-mem";
      if (/\b(datapath|alu|control\s+unit|microprogram|hardwired)\b/.test(t)) return "coa-alu";
      if (/\b(addressing\s+mode|instruction\s+set|isa|opcode|risc|cisc|encoding|cpi|execution\s+time)\b/.test(t)) return "coa-isa";
      return "coa-cache";

    case "os":
      if (/\b(page\s+replacement|demand\s+paging|belady|lru|fifo|optimal\s+page|page\s+fault|thrashing)\b/.test(t)) return "os-page";
      if (/\b(paging|virtual\s+memory|virtual\s+address|page\s+table|tlb|segmentation)\b/.test(t)) return "os-vm";
      if (/\b(deadlock|banker|resource[- ]allocation|safe\s+state)\b/.test(t)) return "os-dead";
      if (/\b(semaphore|mutex|synchronization|critical\s+section|producer|consumer|peterson)\b/.test(t)) return "os-sync";
      if (/\b(fork\s*\(|system\s+call|thread|process\s+state|context\s+switch)\b/.test(t)) return "os-proc";
      return "os-sched";

    case "dbms":
      if (/\b(sql|select\s+|group\s+by|having|join|relational\s+algebra|tuple\s+relational)\b/.test(t)) return "dbms-sql";
      if (/\b(b\+|b-tree|index|indexing|block\s+anchor|primary\s+index)\b/.test(t)) return "dbms-index";
      if (/\b(serializab|conflict|view\s+serializable|precedence\s+graph|schedule)\b/.test(t)) return "dbms-serial";
      if (/\b(2pl|concurrency|transaction|timestamp|locking|acid|dirty\s+read|recoverab)\b/.test(t)) return "dbms-conc";
      if (/\b(functional\s+dependenc|candidate\s+key|superkey|closure|primary\s+key)\b/.test(t)) return "dbms-fd";
      return "dbms-norm";

    case "cn":
      if (/\b(fragmentation|mtu|offset|mf\s+bit)\b/.test(t)) return "cn-frag";
      if (/\b(ethernet|csma|aloha|mac\s+address|medium\s+access|collision\s+domain)\b/.test(t)) return "cn-eth";
      if (/\b(flow\s+control|go[- ]back[- ]n|selective\s+repeat|stop[- ]and[- ]wait|sliding\s+window|arq|crc)\b/.test(t)) return "cn-dll";
      if (/\b(congestion\s+window|cwnd|ssthresh|slow\s+start|aimd|throughput)\b/.test(t)) return "cn-tcp-cong";
      if (/\b(socket|three[- ]way\s+handshake|syn|fin|tcp\s+connection|port\s+number|udp)\b/.test(t)) return "cn-tcp-conn";
      return "cn-ip";

    case "ds":
      if (/\b(bst|binary\s+search\s+tree|avl)\b/.test(t)) return "ds-bst";
      if (/\b(heap|priority\s+queue|min[- ]heap|max[- ]heap)\b/.test(t)) return "ds-heap";
      if (/\b(stack|queue|postfix|infix|prefix)\b/.test(t)) return "ds-stack";
      if (/\b(linked\s+list|doubly\s+linked|singly\s+linked)\b/.test(t)) return "ds-ll";
      if (/\b(binary\s+tree|inorder|preorder|postorder|traversal)\b/.test(t)) return "ds-bt";
      return "ds-ops";

    case "algo":
      if (/\b(minimum\s+spanning\s+tree|mst|kruskal|prim)\b/.test(t)) return "algo-mst";
      if (/\b(asymptotic|big[- ]o|\btheta\b|\bomega\b|time\s+complexity)\b/.test(t)) return "algo-asym";
      if (/\b(bfs|dfs|topological|strongly\s+connected|dijkstra|bellman|floyd|shortest\s+path)\b/.test(t)) return "algo-graph";
      if (/\b(recurrence|master\s+theorem|divide[- ]and[- ]conquer)\b/.test(t)) return "algo-rec";
      if (/\b(quicksort|mergesort|heapsort|insertion\s+sort|bubble\s+sort|sorting|binary\s+search)\b/.test(t)) return "algo-sort";
      return "algo-design";

    case "cprog":
      if (/\b(pointer|dereferenc|\*\w+)\b/.test(t)) return "c-ptr";
      if (/\b(recurs|base\s+case)\b/.test(t) || /return\s+\w+\s*\(/.test(t)) return "c-rec";
      if (/\b(char\s*\*|string|strlen|strcpy|strcmp|char\s+\w+\[)\b/.test(t)) return "c-str";
      if (/\[\s*\w+\s*\]\s*\[\s*\w+\s*\]|2d\s+array|multidimensional/.test(t)) return "c-arr";
      if (/\b(for\s*\(|while\s*\(|do\s*\{)\b/.test(t)) return "c-loops";
      return "c-func";

    case "dl":
      if (/\b(ieee\s*754|floating[- ]point|mantissa|exponent)\b/.test(t)) return "dl-fp";
      if (/\b(k[- ]map|karnaugh|prime\s+implicant|minimization)\b/.test(t)) return "dl-kmap";
      if (/\b(flip[- ]flop|counter|sequential|shift\s+register|mealy|moore|clock)\b/.test(t)) return "dl-seq";
      if (/\b(multiplexer|mux|decoder|encoder|adder|combinational)\b/.test(t)) return "dl-comb";
      if (/\b(2's\s+complement|two's\s+complement|hexadecimal|octal|binary\s+representation|bcd)\b/.test(t)) return "dl-num";
      return "dl-bool";

    case "toc":
      if (/\b(pushdown\s+automata|pda|dpda)\b/.test(t)) return "toc-pda";
      if (/\b(turing\s+machine|decidab|undecidab|halting|rice|recursively\s+enumerable)\b/.test(t)) return "toc-tm";
      if (/\b(closure|closed\s+under)\b/.test(t)) return "toc-clos";
      if (/\b(context[- ]free|cfg|grammar|chomsky|cnf|ambiguous)\b/.test(t)) return "toc-cfg";
      if (/\b(regular\s+expression|regular\s+language|pumping\s+lemma)\b/.test(t)) return "toc-re";
      return "toc-fa";

    case "cd":
      if (/\b(syntax[- ]directed|sdt|s[- ]attributed|l[- ]attributed|semantic\s+rule)\b/.test(t)) return "cd-sdt";
      if (/\b(lr\(0\)|slr|lalr|clr|lr\(1\)|shift[- ]reduce|reduce[- ]reduce|viable\s+prefix)\b/.test(t)) return "cd-lr";
      if (/\b(ll\(1\)|first\s*\(|follow\s*\(|left\s+recursion|left\s+factoring)\b/.test(t)) return "cd-ll";
      if (/\b(optimization|data[- ]flow|live\s+variable|reaching\s+definition|ssa|basic\s+block|three[- ]address)\b/.test(t)) return "cd-opt";
      if (/\b(lexical|token|phase|linker|loader|assembler|preprocessor)\b/.test(t)) return "cd-phase";
      return "cd-parse";

    case "dm":
      if (/\b(first[- ]order|predicate|quantifier|propositional|tautology|logic|contrapositive)\b/.test(t)) return "dm-fol";
      if (/\b(group|monoid|semigroup|subgroup|abelian|algebraic\s+structure|ring|field)\b/.test(t)) return "dm-group";
      if (/\b(set|relation|function|poset|lattice|bijection|injective|surjective|equivalence)\b/.test(t)) return "dm-set";
      if (/\b(recurrence|generating\s+function)\b/.test(t)) return "dm-rec";
      if (/\b(pigeonhole|combinat|permut|derangement|counting|subset)\b/.test(t)) return "dm-comb";
      return "dm-graph";

    case "em":
      if (/\b(eigenvalue|eigenvector)\b/.test(t)) return "em-eigen";
      if (/\b(system\s+of\s+linear|lu\s+decomposition|rank\s+of|nullity|consistent)\b/.test(t)) return "em-linsys";
      if (/\b(determinant|matrix|matrices|singular|inverse)\b/.test(t)) return "em-mat";
      if (/\b(limit|continuous|continuity|differentiable|derivative|integral|maxima|minima)\b/.test(t)) return "em-calc";
      if (/\b(random\s+variable|distribution|density\s+function|expectation|expected\s+value|variance|normal|poisson|binomial|uniform)\b/.test(t)) return "em-rv";
      return "em-prob";

    case "ga":
      if (/\b(synonym|antonym|analogy|vocabulary|grammar|article|adverb|sentence|passage|inference)\b/.test(t)) return "ga-vocab";
      if (/\b(ratio|percentage|profit|loss|interest|speed|distance|average|median)\b/.test(t)) return "ga-ratio";
      if (/\b(triangle|circle|square|rectangle|cylinder|area|volume|perimeter|geometry|angle|symmetry)\b/.test(t)) return "ga-geom";
      if (/\b(probability|dice|coin|combinat|ways\s+to|arrange)\b/.test(t)) return "ga-prob";
      if (/\b(logic|deduction|blood\s+relation|direction|series|pattern|statement)\b/.test(t)) return "ga-logic";
      return "ga-alg";
  }
}

function buildPyqData() {
  const legacyMap: Record<string, Question[]> = {};
  const subjectBuckets: Record<SubjectKey, Record<string, Question[]>> = {
    dbms: {},
    ds: {},
    algo: {},
    cn: {},
    os: {},
    cprog: {},
    coa: {},
    dl: {},
    toc: {},
    cd: {},
    dm: {},
    em: {},
    ga: {},
  };

  const legacyLookup: Record<string, string> = {};
  for (const s of SUBJECT_DEFS) {
    for (const top of s.topics) {
      legacyLookup[top.id] = top.legacyChapterId;
    }
  }

  for (const paper of GATE_PYQ_PAPERS) {
    for (const q of paper.questions) {
      const subj = classifyPyqSubject(q);
      if (!subj) continue;
      const topicId = classifyPyqTopic(q, subj);
      const enrichedQ: Question = {
        ...q,
        id: `pyq-${paper.year}-${q.id}`,
        year: q.year || `GATE ${paper.year}`,
      };

      if (!subjectBuckets[subj][topicId]) subjectBuckets[subj][topicId] = [];
      subjectBuckets[subj][topicId].push(enrichedQ);

      const legacyId = legacyLookup[topicId];
      if (legacyId) {
        if (!legacyMap[legacyId]) legacyMap[legacyId] = [];
        legacyMap[legacyId].push(enrichedQ);
      }
    }
  }

  const catalog: PyqSubjectCatalog[] = SUBJECT_DEFS.map((s) => {
    const topics: PyqTopicBucket[] = s.topics.map((top) => ({
      id: top.id,
      name: top.name,
      rank: top.rank,
      questions: subjectBuckets[s.id][top.id] || [],
    }));
    const allQuestions = topics.flatMap((t) => t.questions);
    return { id: s.id, name: s.name, topics, allQuestions };
  });

  return { legacyMap, catalog };
}

const BUILT_PYQ_DATA = buildPyqData();

export const PYQ_BY_CHAPTER: Record<string, Question[]> = BUILT_PYQ_DATA.legacyMap;
export const PYQ_SUBJECT_CATALOG: PyqSubjectCatalog[] = BUILT_PYQ_DATA.catalog;
