export interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  website?: string;
  startupStage: string;
  industry: string;
  whatBuilding: string;
  helpNeeded: string[];
  budgetRange: string;
  timeline: string;
  hp?: string; // Honeypot anti-spam field
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  leadId?: string;
  submittedAt?: string;
  name?: string;
  email?: string;
}

export async function submitContactForm(
  data: ContactSubmission
): Promise<ContactSubmissionResponse> {
  const response = await fetch("/api/v1/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const resData: ContactSubmissionResponse = await response.json();

  if (!response.ok || !resData.success) {
    throw new Error(resData.message || "Failed to submit project brief.");
  }

  return resData;
}
