import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Play, Send, CheckCircle2, XCircle, Circle, Clock, Zap, Loader2 } from "lucide-react";
import { PlayerCard } from "@/components/PlayerCard";
import { MatchResultModal } from "@/components/MatchResultModal";

export const Route = createFileRoute("/")({
  component: BattlePage,
});

type LangId = "javascript" | "typescript" | "python" | "c" | "cpp" | "java" | "go" | "rust";

type LangDef = { id: LangId; label: string; ext: string; starter: string };

const LANGUAGES: LangDef[] = [
  {
    id: "javascript",
    label: "JavaScript",
    ext: "js",
    starter: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const c = target - nums[i];
    if (map.has(c)) return [map.get(c), i];
    map.set(nums[i], i);
  }
  return [];
}`,
  },
  {
    id: "typescript",
    label: "TypeScript",
    ext: "ts",
    starter: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const c = target - nums[i];
    if (map.has(c)) return [map.get(c)!, i];
    map.set(nums[i], i);
  }
  return [];
}`,
  },
  {
    id: "python",
    label: "Python",
    ext: "py",
    starter: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        c = target - n
        if c in seen:
            return [seen[c], i]
        seen[n] = i
    return []`,
  },
  {
    id: "c",
    label: "C",
    ext: "c",
    starter: `#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                int* res = (int*)malloc(2 * sizeof(int));
                res[0] = i; res[1] = j;
                *returnSize = 2;
                return res;
            }
        }
    }
    *returnSize = 0;
    return NULL;
}`,
  },
  {
    id: "cpp",
    label: "C++",
    ext: "cpp",
    starter: `#include <vector>
#include <unordered_map>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int,int> m;
    for (int i = 0; i < (int)nums.size(); i++) {
        int c = target - nums[i];
        if (m.count(c)) return {m[c], i};
        m[nums[i]] = i;
    }
    return {};
}`,
  },
  {
    id: "java",
    label: "Java",
    ext: "java",
    starter: `import java.util.*;

class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int c = target - nums[i];
            if (map.containsKey(c)) return new int[]{ map.get(c), i };
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
  },
  {
    id: "go",
    label: "Go",
    ext: "go",
    starter: `func twoSum(nums []int, target int) []int {
    m := map[int]int{}
    for i, n := range nums {
        if j, ok := m[target-n]; ok {
            return []int{j, i}
        }
        m[n] = i
    }
    return nil
}`,
  },
  {
    id: "rust",
    label: "Rust",
    ext: "rs",
    starter: `use std::collections::HashMap;

pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
    let mut map = HashMap::new();
    for (i, &n) in nums.iter().enumerate() {
        if let Some(&j) = map.get(&(target - n)) {
            return vec![j as i32, i as i32];
        }
        map.insert(n, i);
    }
    vec![]
}`,
  },
];

type TestStatus = "pass" | "fail" | "pending" | "running";
type TestCase = { name: string; status: TestStatus };

const INITIAL_TESTS: TestCase[] = [
  { name: "nums=[2,7,11,15], target=9", status: "pass" },
  { name: "nums=[3,2,4], target=6", status: "pass" },
  { name: "nums=[3,3], target=6", status: "pass" },
  { name: "nums=[1,2,3,4,5], target=9", status: "fail" },
  { name: "Hidden test #5", status: "pending" },
  { name: "Hidden test #6", status: "pending" },
];

function BattlePage() {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [langId, setLangId] = useState<LangId>("javascript");
  const lang = LANGUAGES.find((l) => l.id === langId)!;
  const [code, setCode] = useState<string>(lang.starter);
  const [dirty, setDirty] = useState(false);

  const handleLangChange = (id: LangId) => {
    const next = LANGUAGES.find((l) => l.id === id)!;
    if (dirty) {
      const ok = typeof window !== "undefined" ? window.confirm("Switch language and reset your code?") : true;
      if (!ok) return;
    }
    setLangId(id);
    setCode(next.starter);
    setDirty(false);
  };
  const [oppProgress, setOppProgress] = useState(33);
  const [oppTyping, setOppTyping] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [tests, setTests] = useState<TestCase[]>(INITIAL_TESTS);
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const t = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    const p = setInterval(() => {
      setOppProgress((v) => Math.min(100, v + Math.random() * 6));
      setOppTyping(Math.random() > 0.3);
    }, 2200);
    return () => { clearInterval(t); clearInterval(p); };
  }, []);

  const time = useMemo(() => {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const s = String(secondsLeft % 60).padStart(2, "0");
    return `${m}:${s}`;
  }, [secondsLeft]);

  const passed = tests.filter((t) => t.status === "pass").length;
  const myProgress = (passed / tests.length) * 100;
  const oppPassed = Math.round((oppProgress / 100) * tests.length);
  const lowTime = secondsLeft < 60;

  const lines: string[] = code.split("\n");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleRun = async () => {
    if (running || submitting) return;
    setRunning(true);
    // Mark visible tests as running
    setTests((prev) => prev.map((t) => (t.status === "pending" ? t : { ...t, status: "running" })));
    // Simulate sequential test execution
    for (let i = 0; i < INITIAL_TESTS.length; i++) {
      await new Promise((r) => setTimeout(r, 350));
      setTests((prev) => {
        const next = [...prev];
        const original = INITIAL_TESTS[i];
        next[i] = { ...next[i], status: original.status === "pending" ? "pending" : original.status };
        return next;
      });
    }
    setRunning(false);
    showToast("Sample tests finished");
  };

  const handleSubmit = async () => {
    if (running || submitting) return;
    setSubmitting(true);
    setTests((prev) => prev.map((t) => ({ ...t, status: "running" })));
    // Reveal hidden tests one by one
    for (let i = 0; i < INITIAL_TESTS.length; i++) {
      await new Promise((r) => setTimeout(r, 400));
      setTests((prev) => {
        const next = [...prev];
        // hidden tests pass on submit
        const finalStatus: TestStatus =
          INITIAL_TESTS[i].status === "pending" ? "pass" : INITIAL_TESTS[i].status;
        next[i] = { ...next[i], status: finalStatus };
        return next;
      });
    }
    setSubmitting(false);
    setShowResult(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Top arena bar */}
      <div className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card p-4 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-4 items-center">
        <PlayerCard
          name="You"
          rating={1842}
          rank="Diamond"
          accent="blue"
          progress={myProgress}
          passed={passed}
          total={tests.length}
        />
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--neon-green)] animate-blink" />
            Live · Round 1
          </div>
          <div
            className={`font-mono text-4xl md:text-5xl font-bold tabular-nums tracking-tight ${
              lowTime ? "text-destructive animate-pulse" : "text-gradient-primary"
            }`}
          >
            <Clock className="inline -mt-1 mr-2" size={28} />
            {time}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">Best of 1 · Two Sum</div>
        </div>
        <PlayerCard
          name="ByteWolf"
          rating={1908}
          rank="Master"
          align="right"
          accent="purple"
          progress={oppProgress}
          passed={oppPassed}
          total={tests.length}
          typing={oppTyping}
        />
      </div>

      {/* Split panels */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Problem */}
        <section className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card overflow-hidden flex flex-col min-h-[560px]">
          <div className="px-5 py-3 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-muted-foreground">#1</span>
              <h2 className="font-semibold">Two Sum</h2>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[var(--neon-green)]/15 text-[var(--neon-green)] border border-[var(--neon-green)]/30">
                Easy
              </span>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-3">
              <span><Zap size={12} className="inline -mt-0.5" /> 100 pts</span>
              <span>⏱ 15:00</span>
            </div>
          </div>
          <div className="p-5 overflow-y-auto text-sm leading-relaxed space-y-4">
            <p>
              Given an array of integers <code className="font-mono text-[var(--neon-blue)]">nums</code> and an integer{" "}
              <code className="font-mono text-[var(--neon-blue)]">target</code>, return <em>indices of the two numbers</em> such that they add up to target.
            </p>
            <p className="text-muted-foreground">
              You may assume that each input has exactly one solution, and you may not use the same element twice.
            </p>
            <div>
              <h3 className="font-semibold text-sm mb-2">Example 1</h3>
              <pre className="font-mono text-xs bg-background/60 border border-border rounded-lg p-3 overflow-x-auto">
{`Input:  nums = [2,7,11,15], target = 9
Output: [0,1]
Explain: nums[0] + nums[1] == 9`}
              </pre>
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-2">Constraints</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1 text-xs">
                <li>2 ≤ nums.length ≤ 10⁴</li>
                <li>-10⁹ ≤ nums[i] ≤ 10⁹</li>
                <li>Only one valid answer exists.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-sm mb-2">Follow-up</h3>
              <p className="text-muted-foreground text-xs">
                Can you come up with an algorithm that is less than O(n²) time complexity?
              </p>
            </div>
          </div>
        </section>

        {/* Editor */}
        <section className="rounded-2xl border border-border bg-card/70 backdrop-blur shadow-card overflow-hidden flex flex-col min-h-[560px]">
          <div className="px-4 py-2.5 border-b border-border flex items-center justify-between bg-background/40">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-warning/80" style={{ background: "var(--warning)" }} />
              <span className="h-3 w-3 rounded-full bg-[var(--neon-green)]" />
              <span className="ml-3 text-xs font-mono text-muted-foreground">solution.{lang.ext}</span>
            </div>
            <select
              value={langId}
              onChange={(e) => handleLangChange(e.target.value as LangId)}
              className="bg-secondary/60 border border-border rounded-md text-xs px-2 py-1 outline-none focus:border-[var(--neon-blue)] cursor-pointer"
              aria-label="Programming language"
            >
              {LANGUAGES.map((l) => (
                <option key={l.id} value={l.id}>{l.label}</option>
              ))}
            </select>
          </div>
          <div className="flex-1 grid grid-cols-[44px_1fr] font-mono text-sm overflow-hidden">
            <div className="bg-background/40 text-muted-foreground/70 text-right pr-2 py-3 select-none border-r border-border">
              {lines.map((_, i) => (
                <div key={i} className="leading-6">{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => { setCode(e.target.value); setDirty(true); }}
              spellCheck={false}
              className="bg-transparent outline-none resize-none p-3 leading-6 text-foreground caret-[var(--neon-blue)]"
            />
          </div>
          {/* Test results */}
          <div className="border-t border-border bg-background/40 max-h-44 overflow-y-auto">
            <div className="px-4 py-2 text-[10px] uppercase tracking-wider text-muted-foreground flex items-center justify-between">
              <span>Test Cases</span>
              <span className="font-mono">{passed}/{tests.length} passed</span>
            </div>
            <ul className="px-2 pb-2 space-y-1">
              {tests.map((t) => (
                <li key={t.name} className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-secondary/50 text-xs font-mono">
                  {t.status === "pass" && <CheckCircle2 size={14} className="text-[var(--neon-green)]" />}
                  {t.status === "fail" && <XCircle size={14} className="text-destructive" />}
                  {t.status === "pending" && <Circle size={14} className="text-muted-foreground" />}
                  {t.status === "running" && <Loader2 size={14} className="text-[var(--neon-blue)] animate-spin" />}
                  <span className="truncate">{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Actions */}
          <div className="px-4 py-3 border-t border-border flex items-center justify-between gap-2">
            <button
              onClick={handleRun}
              disabled={running || submitting}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-border hover:bg-secondary text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
              {running ? "Running..." : "Run code"}
            </button>
            <button
              onClick={handleSubmit}
              disabled={running || submitting}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-gradient-primary text-sm font-semibold text-primary-foreground glow-blue hover:brightness-110 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </div>
        </section>
      </div>

      <MatchResultModal open={showResult} onClose={() => setShowResult(false)} result="win" />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-md bg-card border border-border shadow-card text-sm">
          {toast}
        </div>
      )}
    </div>
  );
}
