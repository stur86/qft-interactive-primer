/**
 * LaTeX input based on MathLive's <math-field> web component.
 * Loaded lazily (MathLive is large) from Exercise.tsx.
 */
import { useEffect, useRef } from "react";
import { MathfieldElement } from "mathlive";

// KaTeX's CSS already loads the same fonts; MathLive should not fetch its own.
MathfieldElement.fontsDirectory = null;
MathfieldElement.soundsDirectory = null;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "math-field": React.DetailedHTMLProps<React.HTMLAttributes<MathfieldElement>, MathfieldElement> & {
        "math-virtual-keyboard-policy"?: string;
        "smart-fence"?: string;
        class?: string;
      };
    }
  }
}

interface Props {
  value: string;
  onChange: (latex: string) => void;
  onSubmit: () => void;
  ariaLabel?: string;
}

export default function MathInput({ value, onChange, onSubmit, ariaLabel }: Props) {
  const ref = useRef<MathfieldElement>(null);
  const cb = useRef({ onChange, onSubmit });
  cb.current = { onChange, onSubmit };

  useEffect(() => {
    const mf = ref.current;
    if (!mf) return;
    mf.smartMode = false;
    mf.mathVirtualKeyboardPolicy = "auto";
    // Typing "a^\dagger" etc. should just work; keep plain letters as variables.
    mf.inlineShortcuts = { ...mf.inlineShortcuts, dag: "^\\dagger", hbar: "\\hbar" };
    if (mf.value !== value) mf.value = value;
    const onInput = () => cb.current.onChange(mf.value);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        cb.current.onSubmit();
      }
    };
    mf.addEventListener("input", onInput);
    mf.addEventListener("keydown", onKey);
    return () => {
      mf.removeEventListener("input", onInput);
      mf.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const mf = ref.current;
    if (mf && mf.value !== value) mf.value = value;
  }, [value]);

  return <math-field ref={ref} class="math-input" aria-label={ariaLabel ?? "Answer (LaTeX)"} />;
}
