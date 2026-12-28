// Frames for the 2104 max pass on [4,-2,-3,4,1]. The debugger steps through the REAL
// Java source line by line (sumOfExtremes + beats), running the actual algorithm so
// every value is correct by construction. n is always shown.
import type { StepFrame, StepCell } from '../AlgoStepper.astro';

export const pseudo = [
  'private long sumOfExtremes(int[] nums, boolean max) {', // 0
  '    int n = nums.length;', // 1
  '    long total = 0;', // 2
  '    Deque<Integer> stack = new ArrayDeque<>();', // 3
  '    for (int i = 0; i <= n; i++) {', // 4
  '        while (!stack.isEmpty() && (i == n || beats(nums[i], nums[stack.peek()], max))) {', // 5
  '            int j = stack.pop();', // 6
  '            int left = stack.isEmpty() ? -1 : stack.peek();', // 7
  '            total += (long) nums[j] * (j - left) * (i - j);', // 8
  '        }', // 9
  '        stack.push(i);', // 10
  '    }', // 11
  '    return total;', // 12
  '}', // 13
  '', // 14
  'private boolean beats(int incoming, int onStack, boolean max) {', // 15
  '    return max ? onStack <= incoming : onStack >= incoming;', // 16
  '}', // 17
];

function build(): StepFrame[] {
  const nums = [4, -2, -3, 4, 1];
  const n = nums.length;
  const frames: StepFrame[] = [];
  const stack: number[] = [];
  let total = 0;

  const arr = (cur: number, popped: number[] = []): StepCell[] =>
    nums.map((v, idx) => ({ v, i: idx, s: idx === cur ? 'cur' : popped.includes(idx) ? 'pop' : 'idle' }));
  // the stack holds INDICES, so show the index as the cell value (and the array value as a small label)
  const stk = (flashTop = false): StepCell[] =>
    stack.map((idx, k) => ({
      v: idx === n ? 'n' : idx,
      i: idx === n ? '' : 'val ' + nums[idx],
      s: flashTop && k === stack.length - 1 ? 'top' : 'idle',
    }));
  const lanes = (cur: number, flashTop = false, popped: number[] = []): StepFrame['lanes'] => [
    { label: 'nums', cells: arr(cur, popped) },
    { label: 'stack', cells: stk(flashTop) },
  ];
  const lbl = (i: number) => (i === n ? 'n' : String(i));
  const add = (line: number, vars: Record<string, string | number>, cur: number, note: string, flashTop = false, popped: number[] = []) =>
    frames.push({ line, vars, lanes: lanes(cur, flashTop, popped), note });

  add(0, { total }, -1, 'call sumOfExtremes(nums, max = true) — sum of every subarray maximum');
  add(1, { n, total }, -1, `n = nums.length = ${n}`);
  add(2, { n, total }, -1, 'total = 0  (long: the products can overflow int)');
  add(3, { n, total }, -1, 'stack = empty ArrayDeque of indices');

  for (let i = 0; i <= n; i++) {
    const cur = i < n ? i : -1;
    add(4, { i: lbl(i), n, total }, cur, i < n ? `i = ${i} ≤ n = ${n} → enter body` : `i = n = ${n} → last pass (sentinel)`);

    for (;;) {
      const empty = stack.length === 0;
      const topIdx = empty ? -1 : stack[stack.length - 1];
      if (empty) {
        add(5, { i: lbl(i), n, total }, cur, '!stack.isEmpty() is false → while condition false, exit loop');
        break;
      }
      if (i === n) {
        add(5, { i: lbl(i), n, total }, cur, `i == n → the (i == n || …) short-circuits to true (beats not called, nums[n] never read) → pop`, true);
      } else {
        const beatsRes = nums[topIdx] <= nums[i];
        add(16, { i: lbl(i), n, incoming: nums[i], onStack: nums[topIdx], total }, cur,
          `beats(incoming=${nums[i]}, onStack=${nums[topIdx]}): onStack ≤ incoming → ${nums[topIdx]} ≤ ${nums[i]} → ${beatsRes}`, true);
        add(5, { i: lbl(i), n, total }, cur, `while condition → ${beatsRes ? 'true → pop' : 'false → exit loop'}`, true);
        if (!beatsRes) break;
      }

      const j = stack.pop()!;
      add(6, { i: lbl(i), n, j, total }, cur, `j = stack.pop() = ${j}  (value ${nums[j]})`, false, [j]);
      const left = stack.length ? stack[stack.length - 1] : -1;
      add(7, { i: lbl(i), n, j, left, total }, cur, `left = ${left === -1 ? 'stack empty → −1' : 'stack.peek() = ' + left}`, false, [j]);
      const contrib = nums[j] * (j - left) * (i - j);
      total += contrib;
      add(8, { i: lbl(i), n, j, left, total }, cur,
        `total += ${nums[j]}·(${j}−${left})·(${lbl(i)}−${j}) = ${contrib >= 0 ? '+' : ''}${contrib}  →  total = ${total}`, false, [j]);
    }

    stack.push(i);
    add(10, { i: lbl(i), n, total }, i < n ? i : -1,
      i < n ? `stack.push(${i}) → stack holds indices [${stack.map((x) => (x === n ? 'n' : x)).join(', ')}]`
            : `stack.push(n) — harmless; the for condition i ≤ n now fails, loop ends`, i < n);
  }

  if (total !== 38) throw new Error(`lc2104 max pass: expected 38, got ${total}`);
  add(12, { total }, -1, `return total = ${total}.  Σmax = 38; the mirror (min) pass gives Σmin = −21, so the answer is 38 − (−21) = 59.`);
  return frames;
}

export const frames = build();
