import { Blob, File } from "buffer";
import crypto from "crypto";

// Web API polyfills (required by testcontainers)
(globalThis as any).Blob = Blob;
(globalThis as any).File = File;

// Node crypto polyfill (required by TypeORM / MSSQL)
(globalThis as any).crypto = crypto;
