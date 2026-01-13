// MUST be first – before testcontainers loads
import { Blob, File } from "buffer";

(globalThis as any).Blob = Blob;
(globalThis as any).File = File;
