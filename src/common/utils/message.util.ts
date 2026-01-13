import { MESSAGE_CODE } from "../constants/message-codes";
import { messages, SupportedLang } from "../constants/messages";

export function getMessage(code: MESSAGE_CODE, lang: SupportedLang = "en"): string {
  return messages[code]?.[lang] || messages[MESSAGE_CODE.INTERNAL_ERROR][lang];
}

export function isSupportedLang(lang: string): lang is SupportedLang {
  return ["en"].includes(lang);
}
