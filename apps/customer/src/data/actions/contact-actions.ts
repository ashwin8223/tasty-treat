"use server";

import { supabase } from "../supabase";

// Types
type ContactMessageData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

// Contact message validation
function validateContactMessage(data: ContactMessageData) {
  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "")
    .trim()
    .toLowerCase();
  const subject = String(data.subject ?? "").trim();
  const message = String(data.message ?? "").trim();

  if (name.length < 2 || name.length > 100) {
    throw new Error("Please enter a valid name.");
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }

  if (subject.length > 120) {
    throw new Error("Subject cannot exceed 120 characters.");
  }

  if (message.length < 10 || message.length > 5000) {
    throw new Error("Message must be between 10 and 5000 characters.");
  }

  return {
    name,
    email,
    subject: subject || "General enquiry",
    message,
  };
}

// Contact message submission
export async function submitContactMessage(data: ContactMessageData) {
  const contactMessage = validateContactMessage(data);

  const { data: createdMessage, error: contactError } = await supabase
    .from("contactMessages")
    .insert({
      name: contactMessage.name,
      email: contactMessage.email,
      subject: contactMessage.subject,
      message: contactMessage.message,
    })
    .select("id")
    .single();

  if (contactError || !createdMessage) {
    console.error("Contact message submission failed:", contactError);

    throw new Error("Your message could not be sent. Please try again.");
  }

  return {
    success: true,
    messageId: createdMessage.id,
  };
}
