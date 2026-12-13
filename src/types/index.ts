export type LearningStatus = 'not_started' | 'in_progress' | 'completed'
export type WorksheetStatus = 'draft' | 'submitted' | 'reviewed'
export type AssessmentStatus = 'in_progress' | 'submitted' | 'graded'
export type Region = 'desa' | 'kota'
export type OptionKey = 'A' | 'B' | 'C' | 'D'
export type GameKey = 'wheel' | 'detective' | 'matching' | 'quiz'

export interface LocalProfile {
  id: string
  displayName: string
  classLabel?: string
  createdAt: string
  updatedAt: string
}

export interface LearningProgress {
  id: string
  profileId: string
  contentKey: string
  status: LearningStatus
  progressPercent: number
  updatedAt: string
}

export type WorksheetAnswerValue =
  | string
  | number
  | boolean
  | null
  | string[]
  | Record<string, string>

export type WorksheetAnswers = Record<string, WorksheetAnswerValue>

export interface WorksheetSubmission {
  id: string
  profileId: string
  worksheetKey: string
  answers: WorksheetAnswers
  status: WorksheetStatus
  submittedAt?: string
  updatedAt: string
  teacherScore?: number
  teacherNotes?: string
}

export interface Essay1Grade {
  fisik: boolean
  pekerjaan: boolean
  sosial: boolean
}

export interface Essay2Grade {
  explanation: number
  example: number
}

export interface AssessmentAnswers {
  multipleChoice: Record<string, OptionKey | null>
  essays: Record<string, string>
}

export interface AssessmentAttempt {
  id: string
  profileId: string
  answers: AssessmentAnswers
  mcScore?: number
  essayScore?: number
  totalScore?: number
  essay1Grade?: Essay1Grade
  essay2Grade?: Essay2Grade
  status: AssessmentStatus
  submittedAt?: string
  createdAt: string
  gradedAt?: string
}

export interface ReflectionRecord {
  id: string
  profileId: string
  reflectionKey: string
  answers: Record<string, string>
  updatedAt: string
}

export interface AppSetting {
  key: string
  value: unknown
  updatedAt: string
}

export interface GameProgress {
  id: string
  profileId: string
  gameKey: GameKey
  bestStars: number
  bestScore: number
  plays: number
  lastPlayedAt: string
  updatedAt: string
}

export interface BackupFile {
  app: 'petualangan-interaksi-sosial'
  schemaVersion: number
  exportedAt: string
  data: {
    localProfiles: LocalProfile[]
    learningProgress: LearningProgress[]
    worksheetSubmissions: WorksheetSubmission[]
    assessmentAttempts: AssessmentAttempt[]
    reflections: ReflectionRecord[]
    appSettings: AppSetting[]
    gameProgress: GameProgress[]
  }
}

export interface ComparisonAspect {
  key: 'environment' | 'livelihood' | 'social' | 'facilities' | 'rhythm'
  title: string
  village: string
  city: string
}

export interface ScenarioStep {
  id: string
  phase: string
  durationMinutes: number
  description: string[]
}

export interface Scenario {
  meeting: 1 | 2
  title: string
  totalMinutes: number
  steps: ScenarioStep[]
}

export interface ClassificationStatement {
  id: string
  statement: string
  answer: Region
}

export interface JobClassification {
  id: string
  job: string
  answer: Region
}

export interface AnalysisQuestion {
  id: string
  prompt: string
  answerKey: string
}

export interface MultipleChoiceOption {
  key: OptionKey
  text: string
}

export interface MultipleChoiceQuestion {
  id: number
  prompt: string
  options: MultipleChoiceOption[]
  answer: OptionKey
  explanation?: string
}

export interface EssayQuestion {
  id: number
  prompt: string
  maxLength: number
  guidance: string
  scoring: string
}

export interface MatchingPair {
  id: string
  left: string
  rightKey: string
}

export interface MatchingOption {
  key: string
  text: string
}

export interface RubricLevel {
  score: string
  label: string
  description: string
}

export interface RubricRow {
  aspect: string
  levels: RubricLevel[]
}

export interface GlossaryEntry {
  term: string
  definition: string
}
