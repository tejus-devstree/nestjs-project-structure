export const SALT_ROUNDS = 10;

/**
 * Survey Status Enum
 */
export enum SURVEY_STATUS {
  ACTIVE = "active",
  IN_PROGRESS = "in_progress",
  FINALIZED = "finalized",

  COMPLETED = "completed",
  CANCELED = "canceled",
}

/**
 * Survey Status Enum
 */
export enum DASHBOARD_UI_TABS {
  TODAY = "today",
  TOMORROW = "tomorrow",
  OVERDUE = "overdue",
  ALL = "all",
  RESUBMISSIONS = "resubmissions",
}

/**
 * Question Type Enum
 */
export enum QUESTION_TYPE {
  TEXT = "text",
  NUMBER = "number",
  SINGLE_CHOICE = "single_choice",
  MULTI_CHOICE = "multi_choice",
  DATE = "date",
  BOOLEAN = "boolean",
  PHOTO = "photo",
  FILE_UPLOAD = "file_upload",
  SIGNATURE = "signature",
  LOCATION = "location",
  // Additional aliases and types used by external supplier (HSBC)
  SINGLE = "single",
  MULTI = "multi",
  SINGLE_SELECT = "single-select",
  MULTI_SELECT = "multi-select",
  FREE_TEXT = "free-text",
  CURRENCY = "currency",
  TIME = "time",
}

/**
 * Rule Type Enum
 */
export enum RULE_TYPE {
  CONDITIONAL = "conditional",
  CALCULATION = "calculation",
  VALIDATION = "validation",
  NAVIGATION = "navigation",
}

/**
 * Action Type Enum
 */
export enum ACTION_TYPE {
  SET_CODE = "set_code",
  SKIP_QUESTION = "skip_question",
  SHOW_QUESTION = "show_question",
  CALCULATE = "calculate",
  VALIDATE = "validate",
}

/**
 * Operator Type Enum
 */
export enum OPERATOR_TYPE {
  EQ = "eq",
  NEQ = "neq",
  GT = "gt",
  GTE = "gte",
  LT = "lt",
  LTE = "lte",
  IN = "in",
  NOT_IN = "not_in",
  CONTAINS = "contains",
  STARTS_WITH = "starts_with",
  ENDS_WITH = "ends_with",
  EXISTS = "exists",
  IS_EMPTY = "is_empty",
}

/**
 * User Role Enum
 */
export enum USER_ROLE {
  SUPER_ADMIN = "super_admin",
  ADMIN = "admin",
  MANAGER = "manager",
  SURVEYOR = "surveyor",
}

/**
 * Device Platform Enum
 */
export enum DEVICE_PLATFORM {
  IOS = "ios",
  ANDROID = "android",
}

export enum UserAuthProvider {
  AzureEntraSSO = "AzureEntraSSO",
  AzureB2C = "AzureB2C",
}

export enum UserProviderStatus {
  Ok = "Ok",
  UserNotFound = "UserNotFound",
  UserPairedWithAnotherProvider = "UserPairedWithAnotherProvider",
}

export enum UserStatus {
  Active = 1,
  Disabled = 2,
}

export enum UserRole {
  InternalUser = "InternalUser",
  ExternalUser = "ExternalUser",
  Admin = "Admin",
}

export enum SURVEY_MASTER_SECTION_TYPE {
  SINGLE_QUESTION = "single_question",
  MULTI_QUESTION = "multiple_question",
}
