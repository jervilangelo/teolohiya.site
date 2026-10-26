import { defineStorage } from "@aws-amplify/backend";

export const storage = defineStorage({
  name: "teolohiyaPhotos",
  access: (allow) => ({
    "photos/{entity_id}/*": [
      allow.guest.to(["read"]),
      allow.authenticated.to(["read"]),
      allow.entity("identity").to(["read", "write", "delete"]),
      allow.groups(["admin"]).to(["read", "write", "delete"]),
    ],
  }),
});