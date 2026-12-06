import Select from '@douyinfe/semi-ui/lib/es/select';

interface Props<T extends string> {
  id: string;
  label: string;
  value: T;
  options: { label: string; value: T }[];
  onChange: (value: T) => void;
  descriptionId?: string;
}

export default function SelectField<T extends string>({
  id, label, value, options, onChange, descriptionId,
}: Props<T>) {
  return (
    <div className="form-field select-field">
      <span id={`${id}-label`}>{label}</span>
      <Select
        id={id}
        aria-labelledby={`${id}-label`}
        aria-describedby={descriptionId}
        value={value}
        optionList={options}
        onChange={(next) => {
          const option = options.find((entry) => entry.value === next);
          if (option) onChange(option.value);
        }}
      />
    </div>
  );
}
