import { BlobSASPermissions, BlobSASSignatureValues, BlobServiceClient, generateBlobSASQueryParameters, StorageSharedKeyCredential } from "@azure/storage-blob";
import { DateTime } from "luxon";
import { v4 as uuidv4 } from "uuid";

export class AzureStorageService {
  private blobServiceClient: BlobServiceClient;
  private sharedKeyCredential: StorageSharedKeyCredential;
  private containerName: string;

  constructor() {
    const account = process.env.AZURE_STORAGE_ACCOUNT!;
    const accountKey = process.env.AZURE_STORAGE_ACCESS_KEY!;
    this.containerName = process.env.AZURE_STORAGE_CONTAINER_NAME!;

    if (!account || !accountKey || !this.containerName) {
      throw new Error("Azure Storage configuration is missing.");
    }

    this.sharedKeyCredential = new StorageSharedKeyCredential(account, accountKey);
    this.blobServiceClient = new BlobServiceClient(`https://${account}.blob.core.windows.net`, this.sharedKeyCredential);
  }

  /**
   * @description Uploads a file to Azure Blob Storage and returns the blob name.
   * @param blobName - Name of the Blob
   * @param content - Content of the Blob
   * @param contentType - MIME type of the Blob
   * @returns Promise<{ blobName: string }>
   */
  async uploadFile(blobName: string, content: Buffer, contentType: string) {
    const name = `${uuidv4()}-${blobName}`;
    const containerClient = this.blobServiceClient.getContainerClient(this.containerName);
    await containerClient.createIfNotExists();
    const blockBlobClient = containerClient.getBlockBlobClient(name);

    await blockBlobClient.upload(content, content.length, { blobHTTPHeaders: { blobContentType: contentType } });

    return { blobName: name };
  }

  /**
   * @description Generate a SAS URL to access a blob for a limited time.
   * @param blobName - Name of the blob
   * @param expiresInMinutes - Expiration time in minutes (default: 30)
   * @returns string - SAS URL
   */
  getSignedUrl(blobName: string, expiresInMinutes: number = 30) {
    const account = process.env.AZURE_STORAGE_ACCOUNT!;
    const now = DateTime.now();
    const expiresOn = now.plus({ minutes: expiresInMinutes });

    const sasOptions: BlobSASSignatureValues = {
      blobName,
      containerName: this.containerName,
      startsOn: now.toJSDate(),
      expiresOn: expiresOn.toJSDate(),
      permissions: BlobSASPermissions.parse("r"),
    };

    const sasToken = generateBlobSASQueryParameters(sasOptions, this.sharedKeyCredential).toString();
    const sasUrl = `https://${account}.blob.core.windows.net/${this.containerName}/${blobName}?${sasToken}`;
    return sasUrl;
  }
}
