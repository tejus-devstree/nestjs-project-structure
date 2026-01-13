import { Inject, Injectable, Logger } from "@nestjs/common";
import * as admin from "firebase-admin";

import { createBookingPushBody, createReminderPushBody } from "./push-notification.body-builder";

@Injectable()
export class PushNotificationService {
  private readonly logger = new Logger(PushNotificationService.name);

  constructor(@Inject("FIREBASE_ADMIN") private readonly firebaseApp: admin.app.App) {}

  async sendBookingNotification(data: { deviceToken: string; date: string; time: string }) {
    const notification = createBookingPushBody(data);

    const message: admin.messaging.Message = {
      token: data.deviceToken,
      notification: {
        title: notification.title,
        body: notification.body,
      },
      data: {
        type: "BOOKING",
        date: data.date,
        time: data.time,
      },
    };

    try {
      await this.firebaseApp.messaging().send(message);
      this.logger.log(`BOOKING push sent to ${data.deviceToken}`);
    } catch (error) {
      this.logger.error(`Failed to send BOOKING push: ${error.message}`);
    }
  }

  async sendReminderNotification(data: { deviceToken: string; date: string; time: string }) {
    const notification = createReminderPushBody(data);

    const message: admin.messaging.Message = {
      token: data.deviceToken,
      notification: {
        title: notification.title,
        body: notification.body,
      },
      data: {
        type: "REMINDER",
        date: data.date,
        time: data.time,
      },
    };

    try {
      await this.firebaseApp.messaging().send(message);
      this.logger.log(`REMINDER push sent to ${data.deviceToken}`);
    } catch (error) {
      this.logger.error(`Failed to send REMINDER push: ${error.message}`);
    }
  }
}
