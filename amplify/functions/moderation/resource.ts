import { defineFunction } from "@aws-amplify/backend";

export const moderation = defineFunction({
  name: "moderation",
  entry: "./handler.ts",
  resourceGroupName: "data",
  timeoutSeconds: 60,
  memoryMB: 256,
});