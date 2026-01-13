import * as fs from "node:fs";
import * as path from "node:path";

// import { COMPANY_ADDRESS, COMPANY_LOGO_URL, COMPANY_NAME } from "@common/constants/constants";
import * as ejs from "ejs";

function renderTemplate(templateName: string, data: any): string {
  const filePath = path.resolve(process.cwd(), "src", "common", "utils", "emails", "templates", `${templateName}.ejs`);

  const template = fs.readFileSync(filePath, "utf-8");
  return ejs.render(template, data);
}

/**
 * Example template function to create OTP email body
 */
export function createOtpEmailBody(data: { otp: string; appName: string }): string {
  return renderTemplate("otp-email", {
    otp: data.otp,
    appName: data.appName,
    // companyName: COMPANY_NAME,
    // companyLogoUrl: COMPANY_LOGO_URL,
    // companyAddress: COMPANY_ADDRESS,
  });
}
