import transcribeKai from "@/features/kai/transcribe-kai";

export function POST(request: Request) {
  return transcribeKai(request);
}
