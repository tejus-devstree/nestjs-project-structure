import { MESSAGE_CODE } from "./message-codes";

export type SupportedLang = "en"; // English, Hindi, Gujarati (add more if needed)

export const messages: Record<MESSAGE_CODE, Record<SupportedLang, string>> = {
  // Generic
  [MESSAGE_CODE.SUCCESS]: { en: "Request successfully completed" },
  [MESSAGE_CODE.FAILED]: { en: "Request failed" },
  [MESSAGE_CODE.VALIDATION_ERROR]: { en: "Validation failed" },
  [MESSAGE_CODE.UNAUTHORIZED]: { en: "Unauthorized access" },
  [MESSAGE_CODE.FORBIDDEN]: { en: "Forbidden request" },
  [MESSAGE_CODE.NOT_FOUND]: { en: "Resource not found" },
  [MESSAGE_CODE.INTERNAL_ERROR]: { en: "Internal server error" },

  // Country
  [MESSAGE_CODE.COUNTRY_CREATED]: { en: "Country created successfully" },
  [MESSAGE_CODE.COUNTRY_FETCHED]: { en: "Country fetched successfully" },
  [MESSAGE_CODE.COUNTRY_UPDATED]: { en: "Country updated successfully" },
  [MESSAGE_CODE.COUNTRY_DELETED]: { en: "Country deleted successfully" },

  // State
  [MESSAGE_CODE.STATE_CREATED]: { en: "State created successfully" },
  [MESSAGE_CODE.STATE_FETCHED]: { en: "State fetched successfully" },
  [MESSAGE_CODE.STATE_UPDATED]: { en: "State updated successfully" },
  [MESSAGE_CODE.STATE_DELETED]: { en: "State deleted successfully" },

  // City
  [MESSAGE_CODE.CITY_CREATED]: { en: "City created successfully" },
  [MESSAGE_CODE.CITY_FETCHED]: { en: "City fetched successfully" },
  [MESSAGE_CODE.CITY_UPDATED]: { en: "City updated successfully" },
  [MESSAGE_CODE.CITY_DELETED]: { en: "City deleted successfully" },

  // User
  [MESSAGE_CODE.USER_CREATED]: { en: "User created successfully" },
  [MESSAGE_CODE.USER_FETCHED]: { en: "User fetched successfully" },
  [MESSAGE_CODE.USER_UPDATED]: { en: "User updated successfully" },
  [MESSAGE_CODE.USER_DELETED]: { en: "User deleted successfully" },
  [MESSAGE_CODE.USER_RESTORED]: { en: "User restored successfully" },

  // Auth
  [MESSAGE_CODE.LOGIN_SUCCESS]: { en: "Login successful" },
  [MESSAGE_CODE.FORGOT_PASSWORD_EMAIL_SENT]: { en: "Password reset email has been sent" },
  [MESSAGE_CODE.RESET_PASSWORD]: { en: "Password changed successfully" },
  [MESSAGE_CODE.LOGOUT_SUCCESS]: { en: "Logout successful" },
  [MESSAGE_CODE.LOGOUT_ALL_DEVICES_SUCCESS]: { en: "Logged out from all devices successfully" },
  [MESSAGE_CODE.USER_SESSIONS_FETCHED]: { en: "User sessions fetched successfully" },
  [MESSAGE_CODE.USER_SESSION_REVOKED]: { en: "User session revoked successfully" },

  // Lender
  [MESSAGE_CODE.LENDER_CREATED]: { en: "Lender created successfully" },
  [MESSAGE_CODE.LENDER_FETCHED]: { en: "Lender fetched successfully" },
  [MESSAGE_CODE.LENDER_UPDATED]: { en: "Lender updated successfully" },
  [MESSAGE_CODE.LENDER_DELETED]: { en: "Lender deleted successfully" },

  // Survey Master Questions
  [MESSAGE_CODE.SURVEY_MASTER_QUESTION_CREATED]: { en: "Survey master question created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_QUESTION_FETCHED]: { en: "Survey master question fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_QUESTION_UPDATED]: { en: "Survey master question updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_QUESTION_DELETED]: { en: "Survey master question deleted successfully" },

  // Survey Master Answers
  [MESSAGE_CODE.SURVEY_MASTER_ANSWER_CREATED]: { en: "Survey master answer created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_ANSWER_FETCHED]: { en: "Survey master answer fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_ANSWER_UPDATED]: { en: "Survey master answer updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_ANSWER_DELETED]: { en: "Survey master answer deleted successfully" },

  // Survey Master Pages
  [MESSAGE_CODE.SURVEY_MASTER_PAGE_CREATED]: { en: "Survey master page created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_PAGE_FETCHED]: { en: "Survey master page fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_PAGE_UPDATED]: { en: "Survey master page updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_PAGE_DELETED]: { en: "Survey master page deleted successfully" },

  // Survey Master Sections
  [MESSAGE_CODE.SURVEY_MASTER_SECTION_CREATED]: { en: "Survey master section created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_SECTION_FETCHED]: { en: "Survey master section fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_SECTION_UPDATED]: { en: "Survey master section updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_SECTION_DELETED]: { en: "Survey master section deleted successfully" },

  // Survey Master Configs
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_CREATED]: { en: "Survey master config created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_FETCHED]: { en: "Survey master config fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_UPDATED]: { en: "Survey master config updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_DELETED]: { en: "Survey master config deleted successfully" },

  // Survey Master Code Definitions
  [MESSAGE_CODE.SURVEY_MASTER_CODE_DEFINITION_CREATED]: { en: "Survey master code definition created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CODE_DEFINITION_FETCHED]: { en: "Survey master code definition fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CODE_DEFINITION_UPDATED]: { en: "Survey master code definition updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CODE_DEFINITION_DELETED]: { en: "Survey master code definition deleted successfully" },

  // Survey Master Config Change History
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_CHANGE_HISTORY_CREATED]: { en: "Survey master config change history created successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_CHANGE_HISTORY_FETCHED]: { en: "Survey master config change history fetched successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_CHANGE_HISTORY_UPDATED]: { en: "Survey master config change history updated successfully" },
  [MESSAGE_CODE.SURVEY_MASTER_CONFIG_CHANGE_HISTORY_DELETED]: { en: "Survey master config change history deleted successfully" },

  // Survey Cases
  [MESSAGE_CODE.SURVEY_CASE_CREATED]: { en: "Survey case created successfully" },
  [MESSAGE_CODE.SURVEY_CASE_FETCHED]: { en: "Survey case fetched successfully" },
  [MESSAGE_CODE.SURVEY_CASE_UPDATED]: { en: "Survey case updated successfully" },
  [MESSAGE_CODE.SURVEY_CASE_DELETED]: { en: "Survey case deleted successfully" },

  // Survey Case Sessions
  [MESSAGE_CODE.SURVEY_CASE_SESSION_CREATED]: { en: "Survey case session created successfully" },
  [MESSAGE_CODE.SURVEY_CASE_SESSION_FETCHED]: { en: "Survey case session fetched successfully" },
  [MESSAGE_CODE.SURVEY_CASE_SESSION_UPDATED]: { en: "Survey case session updated successfully" },
  [MESSAGE_CODE.SURVEY_CASE_SESSION_DELETED]: { en: "Survey case session deleted successfully" },

  // Survey Case Answers
  [MESSAGE_CODE.SURVEY_CASE_ANSWER_CREATED]: { en: "Survey case answer created successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ANSWER_FETCHED]: { en: "Survey case answer fetched successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ANSWER_UPDATED]: { en: "Survey case answer updated successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ANSWER_DELETED]: { en: "Survey case answer deleted successfully" },

  // Survey Case Codes
  [MESSAGE_CODE.SURVEY_CASE_CODE_CREATED]: { en: "Survey case code created successfully" },
  [MESSAGE_CODE.SURVEY_CASE_CODE_FETCHED]: { en: "Survey case code fetched successfully" },
  [MESSAGE_CODE.SURVEY_CASE_CODE_UPDATED]: { en: "Survey case code updated successfully" },
  [MESSAGE_CODE.SURVEY_CASE_CODE_DELETED]: { en: "Survey case code deleted successfully" },

  // Survey Case Attachments
  [MESSAGE_CODE.SURVEY_CASE_ATTACHMENT_CREATED]: { en: "Survey case attachment created successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ATTACHMENT_FETCHED]: { en: "Survey case attachment fetched successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ATTACHMENT_UPDATED]: { en: "Survey case attachment updated successfully" },
  [MESSAGE_CODE.SURVEY_CASE_ATTACHMENT_DELETED]: { en: "Survey case attachment deleted successfully" },
};
