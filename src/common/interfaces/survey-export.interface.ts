/**
 * Survey Export Interfaces
 * Defines the structure for exporting survey data to JSON format
 */

export interface ExportedSurveyBank {
  id: string;
  name: string;
}

export interface ExportedSurvey {
  id: string;
  title: string;
  description: string;
  version: string;
  bank: ExportedSurveyBank;
}

export interface ExportedPage {
  pageNumber: number;
  pageName: string;
}

export interface ExportedSection {
  pageId: number;
  sectionNumber: number;
  sectionName: string;
  sectionType: string;
}

export interface ExportedCode {
  code: string;
  description: string;
}

export interface ExportedOption {
  code: string;
  label: string;
  answerId: string;
}

export interface ExportedProcessOptions {
  optionType: string;
  optionsList?: ExportedOption[];
  maxLength?: number;
  values?: any[];
  hasOtherOptionWithDynamicTextInput: boolean;
}

export interface ExportedProcessReporting {
  code: string;
  value: string;
}

export interface ExportedProcessDependents {
  codes: string[];
  questions: string[];
}

export interface ExportedProcess {
  processId: string;
  processType: string;
  page: number;
  pageTitle: string;
  section: number;
  sectionTitle: string;
  conditions: { all: string[] };
  question: string;
  options: ExportedProcessOptions;
  reporting?: ExportedProcessReporting[];
  dependents?: ExportedProcessDependents;
}

export interface ExportedSurveyJson {
  survey: ExportedSurvey;
  pageMaster: ExportedPage[];
  sectionMaster: ExportedSection[];
  codes: ExportedCode[];
  processes: ExportedProcess[];
}
