import { BehaviorSubject } from 'rxjs'

/**
 * Enum mô tả trạng thái Runner
 */
export enum RunnerStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  STOPPED = 'STOPPED',
  ERROR = 'ERROR'
}

/**
 * Interface chung cho tất cả Runner
 */
export interface IRunner {
  readonly name: string
  readonly status: BehaviorSubject<RunnerStatus>

  /** Cấu hình trước khi chạy */
  configure(): Promise<void>

  /** Khởi động Runner */
  start(call: () => Promise<void>): Promise<void>

  /** Dừng Runner */
  stop(call: () => Promise<void>): Promise<void>
}
