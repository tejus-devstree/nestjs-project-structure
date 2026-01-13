import { SURVEY_MASTER_SECTION_TYPE } from "@common/constants/constants";
import { AppDataSource } from "@common/modules/database/datasource";
import { Lender } from "@common/modules/database/entities/lenders.entity";
import { CodeDefinition } from "@common/modules/database/entities/survey-master/survey-master-code-definition.entity";
import { SurveyMasterConfig } from "@common/modules/database/entities/survey-master/survey-master-configs.entity";
import { SurveyMasterPage } from "@common/modules/database/entities/survey-master/survey-master-pages.entity";
import { SurveyMasterQuestion } from "@common/modules/database/entities/survey-master/survey-master-questions.entity";
import { SurveyMasterSection } from "@common/modules/database/entities/survey-master/survey-master-sections.entity";
import { config as loadEnv } from "dotenv";
import { readFileSync } from "fs";
import { DataSource } from "typeorm";

// Load environment variables
loadEnv();

/**
 * Seed script to import question/process definitions from hsbc.json
 * Usage: pnpm run seed:hsbc-questions
 *
 * This script will:
 *  - create lender (if not present)
 *  - create survey config (name/version from hsbc json)
 *  - create pages, sections and questions for the survey config
 * Only processes of type 'question' are processed.
 */

function loadHsbcJson() {
  const raw = readFileSync("./hsbc.json", "utf-8");
  return JSON.parse(raw);
}

async function createOrUpdateLender(dataSource: DataSource, bank: any): Promise<Lender> {
  const lenderRepo = dataSource.getRepository(Lender);

  const code = (bank?.id || bank?.name || "HSBC").toString().slice(0, 50);
  const name = bank?.name || code;

  let lender = await lenderRepo.findOne({ where: { code, isDeleted: false } });

  if (lender) {
    lender.name = name;
    lender.isActive = true;
    await lenderRepo.save(lender);
    console.log(`✅ Lender '${code}' already exists, updated`);
    return lender;
  }

  lender = lenderRepo.create({ name, code, isActive: true });
  await lenderRepo.save(lender);
  console.log(`✅ Created lender '${code}'`);
  return lender;
}

async function createOrUpdateSurveyConfig(dataSource: DataSource, lender: Lender, survey: any): Promise<SurveyMasterConfig> {
  const repo = dataSource.getRepository(SurveyMasterConfig);

  const name = survey?.title || survey?.id || "HSBC Survey";
  const version = survey?.version || "1.0.0";

  let config = await repo.findOne({ where: { lenderId: lender.id, name, version, isDeleted: false } });

  if (config) {
    config.description = survey?.description || config.description;
    await repo.save(config);
    console.log(`✅ Survey config '${name}@${version}' already exists, updated`);
    return config;
  }

  config = repo.create({ lenderId: lender.id, name, version, description: survey?.description });
  await repo.save(config);
  console.log(`✅ Created survey config '${name}@${version}'`);
  return config;
}

async function createOrUpdatePages(dataSource: DataSource, config: SurveyMasterConfig, pageMaster: any[]): Promise<Map<number, SurveyMasterPage>> {
  const repo = dataSource.getRepository(SurveyMasterPage);
  const map = new Map<number, SurveyMasterPage>();

  for (const p of pageMaster || []) {
    const orderIndex = p.pageNumber ?? p.pageId ?? 0;
    let page = await repo.findOne({ where: { surveyMasterConfigId: config.id, orderIndex } });
    if (page) {
      page.name = p.pageName || page.name;
      await repo.save(page);
    } else {
      page = repo.create({ surveyMasterConfigId: config.id, name: p.pageName, orderIndex });
      await repo.save(page);
    }
    map.set(orderIndex, page);
    console.log(`  • Page ${orderIndex}: ${page.name}`);
  }

  return map;
}

/**
 * Maps sectionType from JSON to the SURVEY_MASTER_SECTION_TYPE enum
 */
function mapSectionType(sectionType: string): SURVEY_MASTER_SECTION_TYPE {
  if (!sectionType) return SURVEY_MASTER_SECTION_TYPE.SINGLE_QUESTION;
  const normalized = sectionType.toLowerCase().trim();
  // Handle both 'multiple_questions' (from JSON) and 'multiple_question' (enum)
  if (normalized === "multiple_questions" || normalized === "multiple_question") {
    return SURVEY_MASTER_SECTION_TYPE.MULTI_QUESTION;
  }
  return SURVEY_MASTER_SECTION_TYPE.SINGLE_QUESTION;
}

async function createOrUpdateSections(
  dataSource: DataSource,
  config: SurveyMasterConfig,
  pageMap: Map<number, SurveyMasterPage>,
  sectionMaster: any[],
): Promise<{ byKey: Map<string, SurveyMasterSection>; byNumber: Map<number, SurveyMasterSection> }> {
  const repo = dataSource.getRepository(SurveyMasterSection);
  const map = new Map<string, SurveyMasterSection>();
  const byNumber = new Map<number, SurveyMasterSection>();

  for (const s of sectionMaster || []) {
    const pageId = s.pageId;
    const orderIndex = s.sectionNumber ?? 0;
    const page = pageMap.get(pageId);
    if (!page) {
      console.warn(`⚠️  Skipping section '${s.sectionName}' because page ${pageId} not found`);
      continue;
    }

    // Map sectionType from JSON to enum value
    const sectionTypeStatus = mapSectionType(s.sectionType);

    let section = await repo.findOne({ where: { surveyMasterPageId: page.id, surveyMasterConfigId: config.id, orderIndex } });
    if (section) {
      section.name = s.sectionName || section.name;
      section.status = sectionTypeStatus;
      await repo.save(section);
    } else {
      section = repo.create({
        surveyMasterPageId: page.id,
        surveyMasterConfigId: config.id,
        name: s.sectionName,
        orderIndex,
        status: sectionTypeStatus,
      });
      await repo.save(section);
    }

    map.set(`${pageId}:${orderIndex}`, section);
    byNumber.set(orderIndex, section);
    console.log(`  • Section ${orderIndex} (${page.name}): ${section.name} [${sectionTypeStatus}]`);
  }

  return { byKey: map, byNumber };
}

function mapOptionTypeToQuestionType(optionType: string) {
  // Supplier optionType values should map directly to DB enum values.
  // Normalize to lowercase string so the enum/check accepts it.
  if (!optionType) return "text";
  return optionType.toString().toLowerCase();
}

async function createOrUpdateQuestions(
  dataSource: DataSource,
  config: SurveyMasterConfig,
  sectionMap: Map<string, SurveyMasterSection>,
  sectionByNumber: Map<number, SurveyMasterSection>,
  processes: any[],
) {
  const repo = dataSource.getRepository(SurveyMasterQuestion);

  // Group questions by section to maintain ordering
  for (const p of processes || []) {
    if ((p.processType || p.process_type || p.type) !== "question") continue;

    const pageNum = p.page;
    const sectionNum = p.section;
    const key = `${pageNum}:${sectionNum}`;

    // Try to find section by explicit page+section key first. If page is missing
    // in the process data, fall back to lookup by section number only.
    let section = undefined as SurveyMasterSection | undefined;
    if (pageNum !== undefined && pageNum !== null) {
      section = sectionMap.get(key);
    }
    if (!section) {
      section = sectionByNumber.get(sectionNum);
    }

    if (!section) {
      console.warn(
        `⚠️  Skipping question '${p.question?.slice(0, 30)}...' because section ${sectionNum} on page ${pageNum} not found (process may be missing page information)`,
      );
      continue;
    }

    const text = p.question || p.label || "";
    const optionType = p.options?.optionType || p.optionType || "text";
    const type = mapOptionTypeToQuestionType(optionType);
    const orderIndex = parseInt(p.processId, 10) || 0;

    // Prepare validationRules & conditionalDisplay
    const validationRules: Record<string, any> = {};
    if (p.options?.optionType) validationRules.optionType = p.options.optionType;
    if (p.options?.optionsList) validationRules.optionsList = p.options.optionsList;
    if (p.options?.maxLength) validationRules.maxLength = p.options.maxLength;
    if (p.options?.values) validationRules.values = p.options.values;
    if (p.options?.hasOtherOptionWithDynamicTextInput !== undefined) {
      validationRules.hasOtherOptionWithDynamicTextInput = p.options.hasOtherOptionWithDynamicTextInput;
    }
    if (p.reporting) validationRules.reporting = p.reporting;
    if (p.dependents) validationRules.dependents = p.dependents;

    const conditionalDisplay = p.conditions || p.conditional || null;

    // upsert by section + text
    const existingQuestion = await repo.findOne({ where: { sectionId: section.id, text } });
    let savedQuestion = existingQuestion as any;
    if (existingQuestion) {
      existingQuestion.type = type as any;
      existingQuestion.orderIndex = orderIndex || existingQuestion.orderIndex;
      existingQuestion.validationRules = Object.keys(validationRules).length ? validationRules : existingQuestion.validationRules;
      existingQuestion.conditionalDisplay = conditionalDisplay || existingQuestion.conditionalDisplay;
      existingQuestion.processId = p.processId || existingQuestion.processId;
      await repo.save(existingQuestion);
      savedQuestion = existingQuestion;
      console.log(`  • Updated question '${text.slice(0, 50)}'`);
    } else {
      const toCreate: any = { sectionId: section.id, text, type: type as any, orderIndex: orderIndex || 0, processId: p.processId || "" };
      if (Object.keys(validationRules).length) toCreate.validationRules = validationRules;
      if (conditionalDisplay) toCreate.conditionalDisplay = conditionalDisplay;
      if (p.helpText || p.alert) toCreate.helpText = p.helpText || p.alert;
      if (p.placeholder) toCreate.placeholder = p.placeholder;

      const newQuestion = repo.create(toCreate);
      await repo.save(newQuestion);
      savedQuestion = newQuestion;
      console.log(`  • Created question '${text.slice(0, 50)}'`);
    }
  }
}

async function seed() {
  console.log("🌱 Starting HSBC question seeding...");

  let dataSource: DataSource | undefined;

  try {
    dataSource = await AppDataSource.initialize();
    console.log("✅ Database connected");

    const hsbc = loadHsbcJson();

    // Create lender
    const lender = await createOrUpdateLender(dataSource, hsbc.survey?.bank || hsbc.survey?.bank || { id: "HSBC" });

    // Create survey config
    const config = await createOrUpdateSurveyConfig(dataSource, lender, hsbc.survey || {});

    // Build map of description -> numeric code for lookups (used when option
    // entries use textual labels instead of numeric codes)
    const codeDescMap = new Map<string, string>();
    if (Array.isArray(hsbc.codes) && hsbc.codes.length) {
      const codeRepo = dataSource.getRepository(CodeDefinition);
      for (const cd of hsbc.codes) {
        if (!cd?.code) continue;
        const codeKey = cd.code.toString().trim().slice(0, 100);
        const desc = (cd.description || "").toString();
        const existing = await codeRepo.findOne({ where: { surveyMasterConfigId: config.id, code: codeKey } });
        if (existing) {
          existing.description = existing.description || desc;
          await codeRepo.save(existing);
        } else {
          const newCd = codeRepo.create({ surveyMasterConfigId: config.id, code: codeKey, description: desc });
          await codeRepo.save(newCd);
        }

        if (desc) {
          codeDescMap.set(desc.toLowerCase().trim(), codeKey);
        }
      }
      console.log(`  • Seeded ${hsbc.codes.length} code definitions`);
    }

    // Pages
    const pageMap = await createOrUpdatePages(dataSource, config, hsbc.pageMaster || []);

    // Sections
    const { byKey: sectionMap, byNumber: sectionByNumber } = await createOrUpdateSections(dataSource, config, pageMap, hsbc.sectionMaster || []);

    // Questions - processes
    await createOrUpdateQuestions(dataSource, config, sectionMap, sectionByNumber, hsbc.processes || []);

    console.log("🎉 HSBC questions seeding completed successfully!");
  } catch (error) {
    console.error("❌ Seeding failed:", error?.message || error);
    process.exit(1);
  } finally {
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
      console.log("📡 Database connection closed");
    }
  }
}

if (require.main === module) {
  seed()
    .then(() => {
      console.log("✨ Done!");
      process.exit(0);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

export { seed };
