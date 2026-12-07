/**
 * Interactive exercises and derivations.
 *
 * An exercise is a sequence of steps. Each step is answered (LaTeX, multiple
 * choice, number or word) or revealed. Steps unlock one at a time. Everything
 * can be skipped: "Fill in" reveals the rest, and the global "auto-fill
 * derivations" setting opens derivations already completed.
 */
import {
  Children,
  createContext,
  isValidElement,
  lazy,
  Suspense,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Check, Eye, Lightbulb, RotateCcw, FastForward, X, ChevronRight, Sigma, PenLine } from "lucide-react";
import { useBook, stepKey, type StepState } from "../app/store";
import { checkLatex, checkNumber, checkText, describeTolerance } from "../exercises/check";

const MathInput = lazy(() => import("./MathInput"));

// ------------------------------------------------------------------ contexts

interface ExerciseCtxValue {
  id: string;
  total: number;
  states: (StepState | undefined)[];
  firstOpen: number;
}
const ExerciseCtx = createContext<ExerciseCtxValue | null>(null);

interface StepCtxValue {
  done: boolean;
  showHint: boolean;
  selected: Set<number>;
  toggle: (i: number) => void;
  multiple: boolean;
}
const StepCtx = createContext<StepCtxValue | null>(null);

// ------------------------------------------------------------------ exercise

interface ExerciseProps {
  exerciseId: string;
  title: string;
  kind: string;
  totalSteps: number;
  children?: ReactNode;
}

export function Exercise({ exerciseId, title, kind, totalSteps, children }: ExerciseProps) {
  const steps = useBook((s) => s.steps);
  const autoFill = useBook((s) => s.autoFill);
  const setStep = useBook((s) => s.setStep);
  const reset = useBook((s) => s.resetExercise);
  const isDerivation = kind === "derivation";

  const states = useMemo(
    () =>
      Array.from({ length: totalSteps }, (_, i) => {
        const s = steps[stepKey(exerciseId, i)];
        if (s) return s;
        return isDerivation && autoFill ? ({ status: "revealed" } as StepState) : undefined;
      }),
    [steps, exerciseId, totalSteps, isDerivation, autoFill],
  );
  const firstOpen = states.findIndex((s) => !s);
  const doneCount = states.filter(Boolean).length;
  const correctCount = states.filter((s) => s?.status === "correct").length;
  const complete = totalSteps > 0 && doneCount === totalSteps;

  const fillIn = () => {
    for (let i = 0; i < totalSteps; i++) if (!states[i]) setStep(exerciseId, i, { status: "revealed" });
  };

  const Icon = isDerivation ? Sigma : PenLine;
  return (
    <ExerciseCtx.Provider value={{ id: exerciseId, total: totalSteps, states, firstOpen: firstOpen < 0 ? totalSteps : firstOpen }}>
      <section className={`exercise ${isDerivation ? "exercise-derivation" : ""}`} id={exerciseId}>
        <header className="exercise-header">
          <div className="flex items-center gap-2 min-w-0">
            <Icon size={18} className="shrink-0 text-primary" aria-hidden />
            <span className="badge badge-sm badge-soft badge-primary shrink-0">{isDerivation ? "Derivation" : "Exercise"}</span>
            <h4 className="exercise-title">{title}</h4>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {totalSteps > 0 && (
              <span className="text-xs opacity-70 font-ui mr-1" title={`${correctCount} answered, ${doneCount - correctCount} revealed`}>
                {doneCount}/{totalSteps}
              </span>
            )}
            {!complete && totalSteps > 0 && (
              <button className="btn btn-xs btn-ghost" onClick={fillIn} title="Reveal all remaining steps">
                <FastForward size={14} /> Fill in
              </button>
            )}
            {doneCount > 0 && (
              <button className="btn btn-xs btn-ghost" onClick={() => reset(exerciseId)} title="Clear your answers">
                <RotateCcw size={14} />
                <span className="sr-only">Reset</span>
              </button>
            )}
          </div>
        </header>
        {totalSteps > 0 && (
          <progress className="progress progress-primary h-1 w-full block" value={doneCount} max={totalSteps} />
        )}
        <div className="exercise-body">{children}</div>
      </section>
    </ExerciseCtx.Provider>
  );
}

// ------------------------------------------------------------------ step

interface StepProps {
  stepIndex: number;
  stepType: "latex" | "choice" | "number" | "text";
  answers: string;
  prefix: string;
  suffix: string;
  tol: string;
  unit: string;
  multiple: boolean;
  display: string;
  prefixHtml: string;
  suffixHtml: string;
  answerHtml: string;
  node?: { children?: any[] };
  children?: ReactNode;
}

/** Find which choices are correct from the hast node (they are marked by directives.ts). */
function correctChoices(node: StepProps["node"]): Set<number> {
  const out = new Set<number>();
  const walk = (n: any) => {
    if (n?.tagName === "x-choice" && n.properties?.correct) out.add(Number(n.properties.choiceIndex));
    n?.children?.forEach(walk);
  };
  walk(node);
  return out;
}

export function Step(props: StepProps) {
  const ex = useContext(ExerciseCtx);
  if (!ex) return <div>{props.children}</div>;
  if (props.stepIndex > ex.firstOpen) return null;
  return <StepInner {...props} ex={ex} />;
}

function StepInner({
  stepIndex,
  stepType,
  answers: answersJson,
  prefixHtml,
  suffixHtml,
  answerHtml,
  tol,
  unit,
  multiple,
  display,
  node,
  children,
  ex,
}: StepProps & { ex: ExerciseCtxValue }) {
  const setStep = useBook((s) => s.setStep);
  const state = ex.states[stepIndex];
  const done = !!state;
  const answers: string[] = useMemo(() => JSON.parse(answersJson || "[]"), [answersJson]);
  const correct = useMemo(() => correctChoices(node), [node]);

  const [value, setValue] = useState(state?.value ?? "");
  const [selected, setSelected] = useState<Set<number>>(
    () => new Set(state?.value ? state.value.split(",").filter(Boolean).map(Number) : []),
  );
  const [wrong, setWrong] = useState(0);
  const [checking, setChecking] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const toggle = (i: number) => {
    if (done) return;
    setWrong(0);
    setSelected((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(i) && multiple) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const check = async () => {
    if (done) return;
    let ok = false;
    let stored = value;
    setChecking(true);
    try {
      if (stepType === "choice") {
        ok = selected.size === correct.size && [...selected].every((i) => correct.has(i));
        stored = [...selected].join(",");
      } else if (stepType === "latex") ok = await checkLatex(value, answers);
      else if (stepType === "number") ok = checkNumber(value, answers, tol);
      else ok = checkText(value, answers);
    } finally {
      setChecking(false);
    }
    if (ok) setStep(ex.id, stepIndex, { status: "correct", value: stored });
    else setWrong((w) => w + 1);
  };

  const reveal = () =>
    setStep(ex.id, stepIndex, {
      status: "revealed",
      value: stepType === "choice" ? [...correct].join(",") : value,
    });

  // The explanation is shown after the answer, so split it out of the prompt.
  const all = Children.toArray(children);
  const isExplain = (c: unknown) => isValidElement(c) && c.type === Explain;
  const prompt = all.filter((c) => !isExplain(c));
  const explain = all.filter(isExplain);

  // Revealed choice steps show the correct options as selected.
  const shownSelection = done && state?.status === "revealed" && stepType === "choice" ? correct : selected;
  const canSubmit = stepType === "choice" ? selected.size > 0 : value.trim() !== "";

  return (
    <StepCtx.Provider value={{ done, showHint, selected: shownSelection, toggle, multiple }}>
      <div className={`step ${done ? "step-done" : "step-open"}`}>
        <div className="step-marker" aria-hidden>
          {done ? state!.status === "correct" ? <Check size={14} /> : <Eye size={13} /> : stepIndex + 1}
        </div>
        <div className="step-content">
          <div className="step-prompt">{prompt}</div>

          {!done && stepType !== "choice" && (
            <div className="step-input-row">
              {prefixHtml && <span className="step-affix" dangerouslySetInnerHTML={{ __html: prefixHtml }} />}
              {stepType === "latex" ? (
                <Suspense fallback={<span className="loading loading-dots loading-sm" />}>
                  <MathInput value={value} onChange={(v) => (setValue(v), setWrong(0))} onSubmit={check} />
                </Suspense>
              ) : (
                <input
                  className="input input-sm w-48 font-mono"
                  value={value}
                  // Not inputMode="decimal": phone number pads have no "e" or "-", so scientific notation could not be typed.
                  inputMode="text"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder={stepType === "number" ? "number" : "answer"}
                  onChange={(e) => (setValue(e.target.value), setWrong(0))}
                  onKeyDown={(e) => e.key === "Enter" && check()}
                  aria-label="Answer"
                />
              )}
              {suffixHtml && <span className="step-affix" dangerouslySetInnerHTML={{ __html: suffixHtml }} />}
              {unit && <span className="font-ui text-sm opacity-80">{unit}</span>}
              {stepType === "number" && (
                <span className="font-ui text-xs opacity-60" title="How close your number must be to the answer">
                  {describeTolerance(tol) === "exact" ? "exact value" : `accepted within ${describeTolerance(tol)}`}
                </span>
              )}
            </div>
          )}

          {!done && (
            <div className="step-actions">
              <button className="btn btn-sm btn-primary" onClick={check} disabled={!canSubmit || checking}>
                {checking ? <span className="loading loading-spinner loading-xs" /> : <Check size={14} />} Check
              </button>
              {hasHint(node) && (
                <button className="btn btn-sm btn-ghost" onClick={() => setShowHint((h) => !h)}>
                  <Lightbulb size={14} /> {showHint ? "Hide hint" : "Hint"}
                </button>
              )}
              <button className="btn btn-sm btn-ghost" onClick={reveal}>
                <Eye size={14} /> Show me
              </button>
              {wrong > 0 && (
                <span className="text-error text-sm font-ui inline-flex items-center gap-1" role="status">
                  <X size={14} /> Not quite{wrong > 1 ? ` (${wrong} tries)` : ""}. Try again, take a hint, or reveal.
                </span>
              )}
            </div>
          )}

          {done && stepType !== "choice" && (
            <div className="step-answer">
              {state!.status === "correct" ? (
                <span className="badge badge-success badge-sm">correct</span>
              ) : (
                <span className="badge badge-ghost badge-sm">shown</span>
              )}
              <AnswerDisplay
                type={stepType}
                answer={display || answers[0] || ""}
                html={answerHtml}
                unit={unit}
              />
            </div>
          )}
          {explain}
        </div>
      </div>
    </StepCtx.Provider>
  );
}

function hasHint(node: StepProps["node"]): boolean {
  return !!node?.children?.some((c: any) => c.tagName === "x-hint");
}

function AnswerDisplay({ type, answer, html, unit }: { type: string; answer: string; html: string; unit: string }) {
  // latex answers come rendered from the build (directives.ts)
  if (type === "latex") return <span dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <span className="font-mono">
      {type === "text" ? answer.split("|")[0] : answer}
      {unit && ` ${unit}`}
    </span>
  );
}

// ------------------------------------------------------------------ step parts

export function Choices({ children }: { children?: ReactNode }) {
  return <ul className="choices" role="list">{children}</ul>;
}

export function Choice({ choiceIndex, correct, children }: { choiceIndex: number; correct: boolean; children?: ReactNode }) {
  const step = useContext(StepCtx);
  if (!step) return <li>{children}</li>;
  const sel = step.selected.has(choiceIndex);
  const state = step.done ? (correct ? "choice-correct" : sel ? "choice-wrong" : "choice-idle") : sel ? "choice-selected" : "";
  return (
    <li className={`choice ${state}`}>
      <button type="button" onClick={() => step.toggle(choiceIndex)} disabled={step.done} aria-pressed={sel}>
        <span className={`choice-box ${step.multiple ? "rounded" : "rounded-full"}`} aria-hidden>
          {(sel || (step.done && correct)) && <Check size={12} />}
        </span>
        <span className="choice-label">{children}</span>
      </button>
    </li>
  );
}

export function Hint({ children, inline }: { children?: ReactNode; inline?: boolean }) {
  const step = useContext(StepCtx);
  if (!step?.showHint || step.done) return null;
  const Tag = inline ? "p" : "div";
  return (
    <Tag className="step-hint">
      <Lightbulb size={14} className="inline -mt-0.5 mr-1 text-warning" aria-hidden />
      {children}
    </Tag>
  );
}

export function Explain({ children, inline }: { children?: ReactNode; inline?: boolean }) {
  const step = useContext(StepCtx);
  if (step && !step.done) return null;
  const Tag = inline ? "p" : "div";
  return <Tag className="step-explain">{children}</Tag>;
}

export function Solution({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <details className="solution">
      <summary>
        <ChevronRight size={16} className="solution-chevron" aria-hidden /> {title}
      </summary>
      <div className="solution-body">{children}</div>
    </details>
  );
}
