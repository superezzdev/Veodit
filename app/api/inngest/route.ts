import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { uploadVideoWorkflow } from "@/inngest/functions/upload-video";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [uploadVideoWorkflow],
});
