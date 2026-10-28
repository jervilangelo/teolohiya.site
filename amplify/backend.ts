import { defineBackend } from "@aws-amplify/backend";
import { Effect, PolicyStatement } from "aws-cdk-lib/aws-iam";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";
import { moderation } from "./functions/moderation/resource";

const backend = defineBackend({ auth, data, storage, moderation });

const userPool = backend.auth.resources.userPool;
const bucket = backend.storage.resources.bucket;

backend.moderation.addEnvironment("USER_POOL_ID", userPool.userPoolId);
backend.moderation.addEnvironment("BUCKET_NAME", bucket.bucketName);

backend.moderation.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: [
      "cognito-idp:ListUsers",
      "cognito-idp:ListUsersInGroup",
      "cognito-idp:AdminListGroupsForUser",
      "cognito-idp:AdminAddUserToGroup",
      "cognito-idp:AdminRemoveUserFromGroup",
      "cognito-idp:AdminUserGlobalSignOut",
      "cognito-idp:AdminGetUser",
    ],
    resources: [userPool.userPoolArn],
  })
);

backend.moderation.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ["s3:GetObject", "s3:PutObject", "s3:DeleteObject"],
    resources: [
      bucket.arnForObjects("pending/*"),
      bucket.arnForObjects("approved/*"),
      bucket.arnForObjects("photos/*"),
    ],
  })
);