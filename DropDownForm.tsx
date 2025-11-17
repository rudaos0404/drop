import React, { FC, FormEvent } from "react";
import { container, labelStyle, selectStyle, buttons, primaryBtn, secondaryBtn } from "./DropDownForm.css";

type TOption = {
  value: string;
  label: string;
};

type TDropDownFormProps = {
  label?: string;
  options: TOption[];
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onCancel?: () => void;
  disabled?: boolean;
};

const DropDownForm: FC<TDropDownFormProps> = ({
  label = "항목 선택",
  options,
  value,
  onChange,
  onSubmit,
  onCancel,
  disabled = false,
}) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!disabled) onSubmit();
  };

  return (
    <form className={container} onSubmit={handleSubmit}>
      {label && <label className={labelStyle}>{label}</label>}

      <select
        className={selectStyle}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <div className={buttons}>
        <button
          type="submit"
          className={primaryBtn}
          disabled={disabled}
        >
          확인
        </button>

        {onCancel && (
          <button
            type="button"
            className={secondaryBtn}
            onClick={onCancel}
          >
            취소
          </button>
        )}
      </div>
    </form>
  );
};

export default DropDownForm;
