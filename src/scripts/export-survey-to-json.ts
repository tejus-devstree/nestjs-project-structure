import { AppDataSource } from "@common/modules/database/datasource";
import { Lender } from "@common/modules/database/entities/lenders.entity";
import { CodeDefinition } from "@common/modules/database/entities/survey-master/survey-master-code-definition.entity";
import { SurveyMasterConfig } from "@common/modules/database/entities/survey-master/survey-master-configs.entity";
import { SurveyMasterPage } from "@common/modules/database/entities/survey-master/survey-master-pages.entity";
import { SurveyMasterQuestion } from "@common/modules/database/entities/survey-master/survey-master-questions.entity";
import { SurveyMasterSection } from "@common/modules/database/entities/survey-master/survey-master-sections.entity";
import { config as loadEnv } from "dotenv";
import { writeFileSync } from "fs";
import { DataSource } from "typeorm";

// Load environment variables
loadEnv();

/**
 * Interface definitions for the exported JSON structure
 */
interface ExportedSurvey {
  id: string;
  title: string;
  description: string;
  version: string;
  bank: {
    id: string;
    name: string;
  };
}

interface ExportedPage {
  pageNumber: number;
  pageName: string;
}

interface ExportedSection {
  pageId: number;
  sectionNumber: number;
  sectionName: string;
  sectionType: string;
}

interface ExportedCode {
  code: string;
  description: string;
}

interface ExportedOption {
  code: string;
  label: string;
  answerId: string;
}

interface ExportedProcess {
  processId: string;
  processType: string;
  page: number;
  pageTitle: string;
  section: number;
  sectionTitle: string;
  conditions: { all: string[] };
  question: string;
  options: {
    optionType: string;
    optionsList?: ExportedOption[];
    maxLength?: number;
    values?: any[];
    hasOtherOptionWithDynamicTextInput: boolean;
  };
  reporting?: Array<{ code: string; value: string }>;
  dependents?: { codes: string[]; questions: string[] };
}

/**
 * Export survey data from database to JSON format
 * @param surveyConfigId - The ID of the survey config to export (optional - exports first found if not provided)
 * @param lenderCode - The lender code to filter by (optional)
 * @returns The exported JSON object
 */
export async function exportSurveyToJson(surveyConfigId?: string, lenderCode?: string) {
  let dataSource: DataSource | undefined;

  try {
    // Initialize database connection if not already initialized
    if (!AppDataSource.isInitialized) {
      dataSource = await AppDataSource.initialize();
      console.log("✅ Database connected");
    } else {
      dataSource = AppDataSource;
    }

    // Get repositories
    const lenderRepo = dataSource.getRepository(Lender);
    const configRepo = dataSource.getRepository(SurveyMasterConfig);
    const pageRepo = dataSource.getRepository(SurveyMasterPage);
    const sectionRepo = dataSource.getRepository(SurveyMasterSection);
    const questionRepo = dataSource.getRepository(SurveyMasterQuestion);
    const codeRepo = dataSource.getRepository(CodeDefinition);

    // Find the survey config
    let surveyConfig: SurveyMasterConfig | null = null;

    if (surveyConfigId) {
      surveyConfig = await configRepo.findOne({
        where: { id: surveyConfigId, isDeleted: false },
      });
    } else if (lenderCode) {
      const lender = await lenderRepo.findOne({
        where: { code: lenderCode, isDeleted: false },
      });
      if (lender) {
        surveyConfig = await configRepo.findOne({
          where: { lenderId: lender.id, isDeleted: false, isLatest: true },
        });
      }
    } else {
      // Get the first available config
      surveyConfig = await configRepo.findOne({
        where: { isDeleted: false, isLatest: true },
      });
    }

    if (!surveyConfig) {
      throw new Error("No survey config found");
    }

    console.log(`📄 Exporting survey config: ${surveyConfig.name} v${surveyConfig.version}`);

    // Get lender information
    const lender = await lenderRepo.findOne({
      where: { id: surveyConfig.lenderId, isDeleted: false },
    });

    if (!lender) {
      throw new Error(`Lender not found for config: ${surveyConfig.id}`);
    }

    // Fetch all related data
    const pages = await pageRepo.find({
      where: { surveyMasterConfigId: surveyConfig.id },
      order: { orderIndex: "ASC" },
    });

    const sections = await sectionRepo.find({
      where: { surveyMasterConfigId: surveyConfig.id },
      order: { orderIndex: "ASC" },
    });

    const questions = await questionRepo.find({
      where: { sectionId: undefined }, // Will be filtered by section IDs below
    });

    // Get questions for all sections
    const sectionIds = sections.map((s) => s.id);
    const allQuestions = sectionIds.length
      ? await questionRepo
          .createQueryBuilder("q")
          .where("q.section_id IN (:...sectionIds)", { sectionIds })
          .andWhere("q.is_deleted = :isDeleted", { isDeleted: false })
          .orderBy("q.order_index", "ASC")
          .getMany()
      : [];

    const codes = await codeRepo.find({
      where: { surveyMasterConfigId: surveyConfig.id },
    });

    // Build page map for quick lookup
    const pageMap = new Map<string, { page: SurveyMasterPage; orderIndex: number }>();
    pages.forEach((p) => pageMap.set(p.id, { page: p, orderIndex: p.orderIndex }));

    // Build section map for quick lookup
    const sectionMap = new Map<string, { section: SurveyMasterSection; pageOrderIndex: number }>();
    sections.forEach((s) => {
      const pageInfo = pageMap.get(s.surveyMasterPageId);
      sectionMap.set(s.id, {
        section: s,
        pageOrderIndex: pageInfo?.orderIndex ?? 0,
      });
    });

    // Build exported survey object
    const exportedSurvey: ExportedSurvey = {
      id: lender.code,
      title: surveyConfig.name,
      description: surveyConfig.description || "",
      version: surveyConfig.version,
      bank: {
        id: lender.code,
        name: lender.name,
      },
    };

    // // Build exported metadata
    // const exportedMetadata = {
    //   purpose: "",
    //   sections: sections.length,
    //   totalProcesses: allQuestions.length,
    //   totalCodes: codes.length,
    //   generatedDate: new Date().toISOString(),
    //   sourceFiles: [],
    //   notes: "Auto-generated from database",
    //   filesProcessed: 0,
    // };

    // Build exported pages
    const exportedPages: ExportedPage[] = pages.map((p) => ({
      pageNumber: p.orderIndex,
      pageName: p.name,
    }));

    // Build exported sections
    const exportedSections: ExportedSection[] = sections.map((s) => {
      const pageInfo = pageMap.get(s.surveyMasterPageId);
      // Get sectionType from database status field
      // Map enum value back to JSON format (multiple_question -> multiple_questions for consistency)
      const dbStatus = s.status || "single_question";
      const sectionType = dbStatus === "multiple_question" ? "multiple_questions" : dbStatus;

      return {
        pageId: pageInfo?.orderIndex ?? 0,
        sectionNumber: s.orderIndex,
        sectionName: s.name,
        sectionType,
      };
    });

    // Build exported codes
    const exportedCodes: ExportedCode[] = codes.map((c) => ({
      code: c.code,
      description: c.description || "",
    }));

    // Build exported processes (questions)
    const exportedProcesses: ExportedProcess[] = allQuestions.map((q) => {
      const sectionInfo = sectionMap.get(q.sectionId);
      const section = sectionInfo?.section;
      const pageOrderIndex = sectionInfo?.pageOrderIndex ?? 0;
      const pageInfo = pages.find((p) => p.orderIndex === pageOrderIndex);

      // Extract options from validationRules
      const validationRules = q.validationRules || {};
      // Use optionType from validationRules if available, otherwise fall back to question type
      const optionType = validationRules.optionType || q.type || "text";
      const optionsList = extractOptionsList(validationRules);
      const hasOtherOption = validationRules.hasOtherOptionWithDynamicTextInput ?? false;

      const process: ExportedProcess = {
        processId: q.orderIndex.toString(),
        processType: "question",
        page: pageOrderIndex,
        pageTitle: pageInfo?.name || "",
        section: section?.orderIndex ?? 0,
        sectionTitle: section?.name || "",
        conditions: {
          all: extractConditions(q.conditionalDisplay),
        },
        question: q.text,
        options: {
          optionType: optionType,
          hasOtherOptionWithDynamicTextInput: hasOtherOption,
        },
      };

      // Add optionsList if present
      if (optionsList && optionsList.length > 0) {
        process.options.optionsList = optionsList;
      }

      // Add maxLength if present
      if (validationRules.maxLength) {
        process.options.maxLength = validationRules.maxLength;
      }

      // Add values if present
      if (validationRules.values) {
        process.options.values = validationRules.values;
      }

      // Add reporting if present
      if (validationRules.reporting) {
        process.reporting = validationRules.reporting;
      }

      // Add dependents if present
      if (validationRules.dependents) {
        process.dependents = validationRules.dependents;
      }

      return process;
    });

    const exportedJson = {
      survey: exportedSurvey,
      // metadata: exportedMetadata,
      pageMaster: exportedPages,
      sectionMaster: exportedSections,
      codes: exportedCodes,
      processes: exportedProcesses,
    };

    return exportedJson;
  } finally {
    // Don't close the connection if it was already initialized before
    if (dataSource && dataSource !== AppDataSource && dataSource.isInitialized) {
      await dataSource.destroy();
      console.log("📡 Database connection closed");
    }
  }
}

/**
 * Extract options list from validation rules
 */
function extractOptionsList(validationRules: Record<string, any>): ExportedOption[] | undefined {
  if (!validationRules) return undefined;

  // Check if there are options stored in validation rules
  if (validationRules.options && Array.isArray(validationRules.options)) {
    return validationRules.options.map((opt: any, index: number) => ({
      code: opt.code || opt.value || String(index + 1),
      label: opt.label || opt.text || opt.code || "",
      answerId: opt.answerId || String(index + 1),
    }));
  }

  // Check for optionsList format
  if (validationRules.optionsList && Array.isArray(validationRules.optionsList)) {
    return validationRules.optionsList.map((opt: any, index: number) => ({
      code: opt.code || opt.value || String(index + 1),
      label: opt.label || opt.text || opt.code || "",
      answerId: opt.answerId || String(index + 1),
    }));
  }

  return undefined;
}

/**
 * Extract conditions from conditional display object
 */
function extractConditions(conditionalDisplay: Record<string, any> | null): string[] {
  if (!conditionalDisplay) return [];

  if (conditionalDisplay.all && Array.isArray(conditionalDisplay.all)) {
    return conditionalDisplay.all;
  }

  if (conditionalDisplay.conditions && Array.isArray(conditionalDisplay.conditions)) {
    return conditionalDisplay.conditions;
  }

  return [];
}

/**
 * Export survey to JSON file
 * @param outputPath - The path to save the JSON file
 * @param surveyConfigId - The ID of the survey config to export (optional)
 * @param lenderCode - The lender code to filter by (optional)
 */
export async function exportSurveyToJsonFile(outputPath: string, surveyConfigId?: string, lenderCode?: string): Promise<void> {
  const exportedJson = await exportSurveyToJson(surveyConfigId, lenderCode);
  writeFileSync(outputPath, JSON.stringify(exportedJson, null, 2), "utf-8");
  console.log(`✅ Survey exported to: ${outputPath}`);
}

/**
 * Main function for CLI usage
 */
async function main() {
  console.log("🚀 Starting survey export...");

  // Parse CLI arguments
  const args = process.argv.slice(2);
  let outputPath = "./exported-survey.json";
  let surveyConfigId: string | undefined;
  let lenderCode: string | undefined;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--output" || args[i] === "-o") {
      outputPath = args[i + 1];
      i++;
    } else if (args[i] === "--config" || args[i] === "-c") {
      surveyConfigId = args[i + 1];
      i++;
    } else if (args[i] === "--lender" || args[i] === "-l") {
      lenderCode = args[i + 1];
      i++;
    }
  }

  try {
    await exportSurveyToJsonFile(outputPath, surveyConfigId, lenderCode);
    console.log("🎉 Export completed successfully!");
    process.exit(0);
  } catch (error: any) {
    console.error("❌ Export failed:", error?.message || error);
    process.exit(1);
  }
}

// Run main function if this file is executed directly
if (require.main === module) {
  main();
}
