export type ContactMessageStatus = "read" | "unread";

export interface ContactMessage {
  id: number;
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
}

export type ContactMessagesResult =
  | {
      access: "full";
      messages: ContactMessage[];
    }
  | {
      access: "restricted";
      messages: [];
    };
