import { ValueTransformer } from "typeorm";

/**
 * Transformer for JSON columns in MSSQL
 * Converts JSON objects to strings when saving and parses them when loading
 */
export class JsonTransformer implements ValueTransformer {
  to(value: any): string | null {
    if (value === null || value === undefined) {
      return null;
    }
    return JSON.stringify(value);
  }

  from(value: string | null): any {
    if (value === null || value === undefined) {
      return null;
    }
    try {
      return JSON.parse(value);
    } catch (error) {
      return null;
    }
  }
}
