// import { createDeveloperAllocationEmailBody, createForgotPasswordEmailBody, createOtpEmailBody } from "@common/utils/emails/email-body.util";
// import { EMAIL_SUBJECTS } from "@common/utils/emails/email-subjects.constant";
import { Injectable, Logger } from "@nestjs/common";
import { Span, SpanStatusCode, trace } from "@opentelemetry/api";
import * as nodemailer from "nodemailer";

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly tracer = trace.getTracer("email-service");
  private readonly transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  private addMappedSpanAttributes(span: Span, prefix: string, data: Record<string, any>, type: string) {
    const mapped: Record<string, any> = {};
    Object.entries(data).forEach(([key, value]) => {
      mapped[`${prefix}.${key}`] = value;
    });
    if (type) mapped[`${prefix}.type`] = type;
    span.setAttributes(mapped);
  }

  private isEmailValid(email: string): boolean {
    if (!email || typeof email !== "string") return false;

    // 1) Quick length checks (mandatory to avoid very large attacks)
    if (email.length > 320) return false;

    // 2) Split exactly once
    const parts = email.split("@");
    if (parts.length !== 2) return false;

    const [local, domain] = parts;

    // 3) Local-part: allow common safe characters
    // Safe: no nested quantifiers, flat character class
    const LOCAL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}$/;
    if (!LOCAL_RE.test(local)) return false;

    // 4) Domain: no spaces, only letters, digits, hyphens, dots
    // Again: flat character class, linear-time
    const DOMAIN_RE = /^[A-Za-z0-9.-]{1,255}$/;
    if (!DOMAIN_RE.test(domain)) return false;

    // No consecutive dots, no starting/ending dot
    if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
      return false;
    }

    // 5) Ensure each domain label valid
    const labels = domain.split(".");
    const LABEL_RE = /^[A-Za-z0-9-]{1,63}$/;

    for (const label of labels) {
      if (!LABEL_RE.test(label)) return false;
      if (label.startsWith("-") || label.endsWith("-")) return false;
    }

    return true;
  }

  private isBodyValid(html: string): boolean {
    return !!html && html.length > 5;
  }

  private async shouldSendEmail(to: string): Promise<boolean> {
    if (process.env.ALLOW_EMAILS === "true") {
      return true; // force allow
    }
    return !["development", "staging"].includes(process.env.NODE_ENV || "");
  }

  async sendMail(to: string, subject: string, html: string, mailId: string = Date.now().toString()): Promise<boolean> {
    return this.tracer.startActiveSpan("email.sendMail", async (span) => {
      try {
        // Add span attributes
        span.setAttributes({
          "email.to": to,
          "email.subject": subject,
          "email.mailId": mailId,
          "email.bodyLength": html.length,
        });

        const canSend = await this.shouldSendEmail(to);
        const emailValid = this.isEmailValid(to);
        const bodyValid = this.isBodyValid(html);

        span.setAttributes({
          "email.canSend": canSend,
          "email.valid": emailValid,
          "email.bodyValid": bodyValid,
        });

        this.logger.log(`[EMAIL]:sendMail:${mailId}:to=${to}`);
        this.logger.log(`[EMAIL]:subject=${subject}`);
        this.logger.log(`[EMAIL]:sendingEnabled=${canSend}`);
        this.logger.log(`[EMAIL]:emailValid=${emailValid}`);
        this.logger.log(`[EMAIL]:bodyValid=${bodyValid}`);

        if (!canSend) {
          span.addEvent("email.skipped", { reason: "environment_not_allowed" });
          span.end();
          return true; // skip in dev/staging
        }
        if (!emailValid) {
          span.setStatus({ code: SpanStatusCode.ERROR, message: "Invalid email address" });
          span.end();
          throw new Error("Invalid email address");
        }
        if (!bodyValid) {
          span.setStatus({ code: SpanStatusCode.ERROR, message: "Invalid email body" });
          span.end();
          throw new Error("Invalid email body");
        }

        const info = await this.transporter.sendMail({
          from: process.env.SMTP_FROM || process.env.SMTP_USER,
          to,
          subject,
          html,
        });

        span.setAttributes({
          "email.messageId": info.messageId,
          "email.response": info.response,
        });
        span.addEvent("email.sent", { messageId: info.messageId });

        this.logger.log(`[EMAIL]:sent:${JSON.stringify(info)}`);
        span.setStatus({ code: SpanStatusCode.OK });
        span.end();
        return true;
      } catch (error) {
        span.setStatus({
          code: SpanStatusCode.ERROR,
          message: error.message,
        });
        span.recordException(error);
        span.end();
        this.logger.error(`[EMAIL]:error=${error.message}`);
        return false;
      }
    });
  }

  async sendOtpEmail(data: { to: string; otp: string; appName: string }) {
    return this.tracer.startActiveSpan("email.sendOtpEmail", async (span) => {
      try {
        this.addMappedSpanAttributes(span, "email", data, "otp");

        span.setStatus({ code: SpanStatusCode.OK });
        span.end();
      } catch (error) {
        span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
        span.recordException(error);
        span.end();
        throw error;
      }
    });
  }
}
