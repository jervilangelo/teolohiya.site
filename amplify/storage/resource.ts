import { defineStorage } from "@aws-amplify/backend";

export const storage = defineStorage({
  name: "teolohiyaPhotos",
  access: (allow) => ({
    "photos/{entity_id}/*": [
      allow.guest.to(["read"]),
      allow.authenticated.to(["read"]),
      allow.entity("identity").to(["read", "write", "delete"]),
      allow.groups(["admin", "moderator"]).to(["read", "write", "delete"]),
    ],
    "pending/{entity_id}/*": [
      allow.entity("identity").to(["read", "write", "delete"]),
      allow.groups(["admin", "moderator"]).to(["read", "write", "delete"]),
    ],
    "approved/*": [
      allow.guest.to(["read"]),
      allow.authenticated.to(["read"]),
      allow.groups(["admin", "moderator"]).to(["read"]),
    ],
  }),
});