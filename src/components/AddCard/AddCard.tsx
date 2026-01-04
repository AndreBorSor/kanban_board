import { useState } from "react";

type Props = {
  onSubmit: (title: string) => void;
};

export function AddCard({ onSubmit }: Props) {
  const [mode, setMode] = useState<"idle" | "editing">("idle");
  const [value, setValue] = useState("");

  const submit = () => {
    if (!value.trim()) return;
    onSubmit(value.trim());
    setValue("");
    setMode("idle");
  };

  return (
    <div className="addWrap">
      {mode === "editing" ? (
        <>
          <input className="input" value={value} onChange={(e) => setValue(e.target.value)} placeholder="New task title..." />
          <button className="submitButton" onClick={submit}>
            Submit
          </button>
        </>
      ) : (
        <button className="addButton" onClick={() => setMode("editing")}>
          + Add card
        </button>
      )}
    </div>
  );
}
