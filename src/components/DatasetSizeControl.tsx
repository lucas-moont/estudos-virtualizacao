import { DATASET_SIZE_OPTIONS, type DatasetSize } from '../data/constants'

type DatasetSizeControlProps = {
  value: DatasetSize
  onChange: (size: DatasetSize) => void
}

function formatSize(size: DatasetSize): string {
  if (size >= 1_000 && size % 1_000 === 0) {
    return `${size / 1_000}k`
  }
  return String(size)
}

export function DatasetSizeControl({ value, onChange }: DatasetSizeControlProps) {
  return (
    <fieldset className="dataset-size">
      <legend>Tamanho da lista</legend>
      {DATASET_SIZE_OPTIONS.map((size) => (
        <label key={size}>
          <input
            type="radio"
            name="dataset-size"
            checked={value === size}
            onChange={() => onChange(size)}
          />
          {formatSize(size)}
        </label>
      ))}
    </fieldset>
  )
}
