import { defineFunction } from "@aws-amplify/backend";

export const moderation = defineFunction({
  name: "moderation",
  entry: "./handler.ts",
  resourceGroupName: "data",
  timeoutSeconds: 30,
  memoryMB: 256,
});