import askKai from "@/features/kai/ask-kai";

export function POST(request: Request) {
  return askKai(request);
}
