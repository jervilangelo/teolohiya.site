import { defineBackend } from "@aws-amplify/backend";
import { Effect, PolicyStatement } from "aws-cdk-lib/aws-iam";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
import { storage } from "./storage/resource";
import { moderation } from "./functions/moderation/resource";

const backend = defineBackend({ auth, data, storage, moderation });

const userPool = backend.auth.resources.userPool;

backend.moderation.addEnvironment("USER_POOL_ID", userPool.userPoolId);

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
    ],
    resources: [userPool.userPoolArn],
  })
);