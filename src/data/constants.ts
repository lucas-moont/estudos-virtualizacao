export const DATASET_SIZE_OPTIONS = [1_000, 50_000, 200_000] as const

export type DatasetSize = (typeof DATASET_SIZE_OPTIONS)[number]

export const DEFAULT_DATASET_SIZE: DatasetSize = 50_000

export const SEED = 20260828

export const SCROLL_CONTAINER_HEIGHT_PX = 560
