import { GENERAL_TOPIC } from "@/tests/utils/fillDb";

export const buildCreateThreadPayload = () => ({
  title: 'Thread Title',
  topic: GENERAL_TOPIC,
  commentText: 'Some comment text.',
  commentRichText: '<p>Some comment text.</p>',
})